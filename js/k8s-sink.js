/**
 * k8s-sink.js — post scanner results to the UUstreak platform API.
 *
 * Replaces the old "commit JSON to git" flow when the scan engine runs as a
 * Kubernetes CronJob (see turbolego/uustreak-platform):
 *
 *   env:
 *     API_BASE_URL  — platform API (e.g. http://uustreak-api:8080 in-cluster,
 *                     or https://api.uustreak.no from outside the cluster)
 *     INGEST_TOKEN  — optional bearer token (M2: shared-secret auth on /api/ingest)
 *     SINK_DIR      — dir with scan report files (default: accessibility-reports)
 *
 * Report shapes written by the generated specs (generate_specs.py):
 *   - completed scan      total_violations: <n>=0, violations: [...]
 *   - skipped outage      total_violations: null, skipped/skip_scoring/skip_streak: true
 *   - failed navigation  total_violations: -1, navigation_failure/blocked_by_bot_protection: true
 *
 * The sink is idempotent: the API upserts by (site, scanned_at), so re-running
 * a Job is safe. Exit code 0 = all posts delivered; non-zero = retry the Job.
 * A run that produced ZERO reports (e.g. a suppressed Playwright collection
 * error) must fail so Kubernetes retries it — see runCli().
 */
'use strict';

const fs = require('fs');
const path = require('path');

// Read at call time (not module load) so tests and container entrypoints can
// set/unset env vars after requiring this module.
const apiBaseUrl = () => process.env.API_BASE_URL;
const ingestToken = () => process.env.INGEST_TOKEN;

function loadProjects() {
    return JSON.parse(
        fs.readFileSync(path.resolve('projects.json'), 'utf8')
    );
}

/**
 * Resolve a report to its stable project entry.
 *
 * Primary: the stable `report.project` NAME — the report's `url` is the FINAL
 * navigated URL (after redirects), which can differ from the configured
 * baseURL and would split a site's scan history or fail ingestion.
 * Fallback: URL matching against the configured baseURL.
 */
function matchProject(name, url, projects = loadProjects()) {
    if (name) {
        const lower = String(name).toLowerCase();
        let hit = projects.find((p) => p.name === name);
        if (!hit) hit = projects.find((p) => p.name.toLowerCase() === lower);
        if (hit) return hit;
    }
    if (url) {
        const norm = (u) => (u || '').toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/[#/]+$/g, '');
        for (const p of projects) {
            if (norm(p.baseURL) === norm(url)) return p;
        }
    }
    return null;
}

/**
 * Classify a report into the API's scoring vocabulary.
 * Unscored runs (skipped outage / failed navigation) keep a NULL violation
 * count and scored=false — never 0: that would turn "we couldn't scan it"
 * into "the site is fully accessible".
 */
function classify(report) {
    const total = report.total_violations;
    if (report.skipped || report.skip_scoring || total === null || total === undefined) {
        return {
            status: 'skipped',
            scored: false,
            axe_violations: null,
            wcag_pass: null,
            skip_reason: report.skip_reason,
            http_status: report.http_status,
        };
    }
    if (total < 0 || report.navigation_failure) {
        return {
            status: 'failed',
            scored: false,
            axe_violations: null,
            wcag_pass: null,
            navigation_failure: true,
            blocked_by_bot_protection: report.blocked_by_bot_protection,
        };
    }
    return {
        status: 'ok',
        scored: true,
        axe_violations: total,
        wcag_pass: total === 0,
    };
}

function loadReports() {
    const sinkDir = process.env.SINK_DIR || 'accessibility-reports';
    const baseDir = path.resolve(sinkDir);
    if (!fs.existsSync(baseDir)) {
        console.warn(`[k8s-sink] ${sinkDir} does not exist`);
        return [];
    }
    // Collect report files: violations-<project>-<ts>.json (including the
    // -SKIPPED / -FAILED variants), skipping summaries and manifests.
    const found = [];
    const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const p = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                if (entry.name === 'summaries' || entry.name === 'manifests') continue;
                walk(p);
            } else if (/^violations-.*\.json$/.test(entry.name)) {
                found.push(p);
            }
        }
    };
    walk(baseDir);
    found.sort();
    return found;
}

function buildPayload(report, projects) {
    const c = classify(report);
    // Resolve the stable site from the project name first, URL as fallback.
    const project = matchProject(report.project, report.url, projects);
    return {
        site_id: project ? project.baseURL : report.url,
        project: report.project,
        url: report.url,
        scanned_at: report.timestamp,
        status: c.status,
        scored: c.scored,
        axe_violations: c.axe_violations,
        wcag_pass: c.wcag_pass,
        browser_mode: report.browser_used,
        fallback_used: report.fallback_used,
        ...(c.skip_reason !== undefined ? { skip_reason: c.skip_reason } : {}),
        ...(c.http_status !== undefined ? { http_status: c.http_status } : {}),
        raw: {
            violations: report.violations || [],
            error: report.error,
            attempted_strategies: report.attempted_strategies,
        },
    };
}

async function post(payload) {
    // Retries: transient network errors are common on a small free tier;
    // 4xx means the payload is wrong and will not fix itself.
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const resp = await fetch(
                `${apiBaseUrl()}/api/ingest`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        ...(ingestToken() ? { Authorization: `Bearer ${ingestToken()}` } : {}),
                    },
                    body: JSON.stringify(payload),
                }
            );
            if (resp.ok) {
                console.log(`[k8s-sink] posted ${payload.project} (${payload.status}): ${resp.status}`);
                return true;
            }
            const body = await resp.text().catch(() => '');
            if (resp.status >= 500) throw new Error(`server error ${resp.status}: ${body.slice(0, 200)}`);
            console.error(`[k8s-sink] ${resp.status} for ${payload.project}: ${body.slice(0, 300)}`);
            return false;
        } catch (err) {
            if (attempt === 3) {
                console.error(`[k8s-sink] giving up on ${payload.project}: ${err.message}`);
                return false;
            }
            await new Promise((r) => setTimeout(r, 5000 * attempt));
        }
    }
    return false;
}

/**
 * CLI entrypoint. Returns the process exit code instead of calling
 * process.exit() so tests can drive it directly.
 *
 * Zero reports == failure: every spec writes at least one report (completed,
 * skipped or failed), so an empty sink means the scan itself broke (e.g. a
 * suppressed collection error) and the Job must be retried, not passed.
 */
async function runCli() {
    if (!apiBaseUrl()) {
        console.error('[k8s-sink] API_BASE_URL is not set — refusing to run');
        return 2;
    }
    const projects = loadProjects();
    const files = loadReports();
    if (files.length === 0) {
        console.error('[k8s-sink] NO scan reports found — scan pipeline broke or produced nothing; failing the Job');
        return 1;
    }
    let failures = 0;
    for (const file of files) {
        let report;
        try {
            report = JSON.parse(fs.readFileSync(file, 'utf8'));
        } catch (err) {
            console.error(`[k8s-sink] skipping unparseable ${path.basename(file)}: ${err.message}`);
            failures++;
            continue;
        }
        if (!(await post(buildPayload(report, projects)))) failures++;
    }
    console.log(`[k8s-sink] done: ${files.length} reports, ${failures} failures`);
    return failures > 0 ? 1 : 0;
}

if (require.main === module) {
    runCli().then((code) => process.exit(code));
}

module.exports = {
    matchProject,
    classify,
    buildPayload,
    loadReports,
    loadProjects,
    post,
    runCli,
};
