/**
 * k8s-sink.js — post scanner results to the UUstreak platform API.
 *
 * Replaces the old "commit JSON to git" flow when the scan engine runs as a
 * Kubernetes CronJob (see turbolego/uustreak-platform):
 *
 *   env:
 *     API_BASE_URL  — platform API (e.g. http://uustream-api:8080 in-cluster,
 *                     or https://api.uustreak.no from outside the cluster)
 *     INGEST_TOKEN  — optional bearer token (M2: shared-secret auth on /api/ingest)
 *     SINK_DIR      — dir with scan report files (default: accessibility-reports)
 *
 * The sink is idempotent: the API upserts by (site, scanned_at), so re-running
 * a Job is safe. Exit code 0 = all posts delivered; non-zero = retry the Job.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const API_BASE_URL = process.env.API_BASE_URL;
const INGEST_TOKEN = process.env.INGEST_TOKEN;

function loadProjects() {
    return JSON.parse(
        fs.readFileSync(path.resolve('projects.json'), 'utf8')
    );
}

// Testable surface (js/k8s-sink.test.js) — also used directly by the CLI below.
function matchProject(url, projects = loadProjects()) {
    const norm = (u) => (u || '').toLowerCase().replace(/[#/]+$/g, '');
    for (const p of projects) {
        if (norm(p.baseURL) === norm(url)) return p;
    }
    for (const p of projects) {
        if (norm(p.baseURL).replace(/^https?:\/\//, '') === norm(url).replace(/^https?:\/\//, '')) return p;
    }
    return null;
}

function loadReports() {
    const sinkDir = process.env.SINK_DIR || 'accessibility-reports';
    const baseDir = path.resolve(sinkDir);
    if (!fs.existsSync(baseDir)) {
        console.warn(`[k8s-sink] ${sinkDir} does not exist — nothing to post`);
        return [];
    }
    // Collect today's report files: violations-<project>-<ts>.json at the top
    // level and inside the archives/ layout, skipping summaries & manifests.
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
    return found;
}

async function post(report, projects) {
    const project = matchProject(report.url, projects);
    const payload = {
        site_id: project ? project.baseURL : report.url,
        project: report.project,
        url: report.url,
        scanned_at: report.timestamp,
        axe_violations: Math.max(0, report.total_violations || 0),
        wcag_pass: report.total_violations === 0,
        browser_mode: report.browser_used,
        fallback_used: report.fallback_used,
        raw: {
            violations: report.violations || [],
            error: report.error || undefined,
        },
    };

    // Retries: transient network errors on a 2GB-VRAM-free ARM box are common.
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const resp = await fetch(
                `${API_BASE_URL}/api/ingest`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        ...(INGEST_TOKEN ? { Authorization: `Bearer ${INGEST_TOKEN}` } : {}),
                    },
                    body: JSON.stringify(payload),
                }
            );
            if (resp.ok) {
                console.log(`[k8s-sink] posted ${report.project}: ${resp.status}`);
                return true;
            }
            const body = await resp.text().catch(() => '');
            if (resp.status >= 500) throw new Error(`server error ${resp.status}: ${body.slice(0, 200)}`);
            // 4xx = our fault (bad payload); don't retry.
            console.error(`[k8s-sink] ${resp.status} for ${report.project}: ${body.slice(0, 300)}`);
            return false;
        } catch (err) {
            if (attempt === 3) {
                console.error(`[k8s-sink] giving up on ${report.project}: ${err.message}`);
                return false;
            }
            await new Promise((r) => setTimeout(r, 5000 * attempt));
        }
    }
    return false;
}

// Only run the CLI when invoked directly (not when required by tests).
if (require.main === module) {
    (async () => {
        if (!API_BASE_URL) {
            console.error('[k8s-sink] API_BASE_URL is not set — refusing to run');
            process.exit(2);
        }
        const projects = loadProjects();
        const files = loadReports();
        if (files.length === 0) {
            console.warn('[k8s-sink] no violation-*.json reports found — nothing to post');
            process.exit(0);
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
            if (!(await post(report, projects))) failures++;
        }
        console.log(`[k8s-sink] done: ${files.length} reports, ${failures} failures`);
        process.exit(failures > 0 ? 1 : 0);
    })();
}

module.exports = { matchProject, loadReports, loadProjects, post };

