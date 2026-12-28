import { test, firefox } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import * as fs from 'fs';
import * as path from 'path';
import { execFileSync } from 'child_process';
import { generateTagSummary } from '../js/tag-summary';

type Target = { project: string; url: string };

const targetsPath = process.env.JINA_TARGETS
    ? path.resolve(process.env.JINA_TARGETS)
    : path.resolve(__dirname, 'jina-93-targets.json');

const targets: Target[] = JSON.parse(fs.readFileSync(targetsPath, 'utf8'));
const outDir = path.resolve(process.cwd(), 'accessibility-reports/jina');
fs.mkdirSync(outDir, { recursive: true });

const CONTEXT = {
    locale: 'nb-NO',
    timezoneId: 'Europe/Oslo',
    geolocation: { latitude: 59.9139, longitude: 10.7522 },
    permissions: ['geolocation']
};
const FIREFOX_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0';

const timestamp = () => new Date().toISOString()
    .replace(/:/g, '-')
    .replace(/\./g, '_');

const sanitize = (value: string) => value
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);

const MARKERS = /just a moment|attention required|access denied|confirm you are human|cf-chl|captcha/i;

function jinaHtml(url: string): string {
    // Jina Reader's HTML return format gives us the rendered DOM; curl is
    // used because the Jina edge challenges some non-browser HTTP clients.
    return execFileSync('curl', [
        '-sS', '-L', '-m', '60', '-f',
        '-H', 'X-Return-Format: html',
        'https://r.jina.ai/' + url
    ], {
        encoding: 'utf8',
        maxBuffer: 100 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'pipe']
    });
}

function looksLikeChallenge(html: string): boolean {
    return MARKERS.test(html.slice(0, 3000));
}

async function pageIsChallenge(page: any): Promise<boolean> {
    const title = await page.title().catch(() => '');
    const body = (await page.textContent('body').catch(() => '')) || '';
    return MARKERS.test(`${title} ${body.slice(0, 3000)}`);
}

function mapViolations(results: any) {
    return results.violations.map((violation: any) => ({
        id: violation.id,
        impact: violation.impact,
        description: violation.description,
        help: violation.help,
        helpUrl: violation.helpUrl,
        tags: violation.tags || [],
        violation_count: violation.nodes.length,
        nodes: violation.nodes.map((node: any) => ({
            html: node.html,
            target: node.target,
            failureSummary: node.failureSummary
        }))
    }));
}

test.describe('Jina Reader axe scans', () => {
    for (const target of targets) {
        test(`Jina axe: ${target.project}`, async ({ page, browser }) => {
            test.setTimeout(600000);
            const ts = timestamp();
            let html = '';
            let jinaStatus = 0;
            let usedJina = false;
            let lastError = '';

            // Primary path: Jina Reader HTML. Jina's free tier rate-limits and
            // occasionally challenges, so retry briefly before falling back.
            for (let attempt = 0; attempt < 3; attempt++) {
                try {
                    html = jinaHtml(target.url);
                    jinaStatus = 200;
                    if (html.length > 500 && !looksLikeChallenge(html)) {
                        usedJina = true;
                        break;
                    }
                    lastError = 'Jina returned a challenge/empty response';
                } catch (e: any) {
                    lastError = e?.message?.slice(0, 300) || String(e);
                }
                if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 3000));
            }

            let scannedPage = page;
            let browserUsed = usedJina ? 'chromium+jina' : 'chromium+direct';
            let fallbackUsed = false;
            let finalUrl = target.url;
            let httpStatus: number | null = usedJina ? 200 : null;
            let extraBrowser: any = null;

            try {
                if (!usedJina) {
                    fallbackUsed = true;
                    // Direct Chromium fallback, then Firefox if Chromium only
                    // gets a WAF challenge (the same engine-specific behaviour
                    // the normal scanner relies on).
                    try {
                    let response: any = null;
                    let navError = '';
                    // Retry a null/timeout navigation once; a null response is
                    // treated as unusable and handed to Firefox below.
                    for (let attempt = 0; attempt < 2; attempt++) {
                        try {
                            response = await page.goto(target.url, {
                                waitUntil: 'domcontentloaded',
                                timeout: 90000
                            });
                            if (response) break;
                        } catch (e: any) {
                            navError = e?.message?.slice(0, 300) || String(e);
                        }
                        if (attempt < 1) await new Promise(resolve => setTimeout(resolve, 2000));
                    }

                    const directUsable = response && response.status() !== 403;
                    if (directUsable && !(await pageIsChallenge(page))) {
                        httpStatus = response.status();
                        finalUrl = page.url();
                        await page.waitForTimeout(1500);
                        scannedPage = page;
                        browserUsed = 'chromium+direct';
                    } else {
                        // Chromium challenge/no response: Firefox is the
                        // engine-specific fallback.
                        await page.close().catch(() => {});
                        extraBrowser = await firefox.launch();
                        const firefoxContext = await extraBrowser.newContext({
                            userAgent: FIREFOX_UA,
                            ...CONTEXT
                        });
                        const firefoxPage = await firefoxContext.newPage();
                        let firefoxResponse: any = null;
                        for (let attempt = 0; attempt < 2 && !firefoxResponse; attempt++) {
                            try {
                                firefoxResponse = await firefoxPage.goto(target.url, {
                                    waitUntil: 'domcontentloaded',
                                    timeout: 90000
                                });
                                if (firefoxResponse) break;
                            } catch (e: any) {
                                navError = e?.message?.slice(0, 300) || String(e);
                            }
                            if (attempt < 1) await new Promise(resolve => setTimeout(resolve, 2000));
                        }
                        if (firefoxResponse && firefoxResponse.status() !== 403 && !(await pageIsChallenge(firefoxPage))) {
                            httpStatus = firefoxResponse.status();
                            finalUrl = firefoxPage.url();
                            await firefoxPage.waitForTimeout(1500);
                            scannedPage = firefoxPage;
                            browserUsed = 'firefox+direct';
                        } else {
                            throw new Error(`Chromium/Firefox could not load a usable document${navError ? `: ${navError}` : ''}`);
                        }
                    }
                } catch (e: any) {
                    lastError = e?.message?.slice(0, 300) || String(e);
                }
                }

                if (usedJina) {
                    await page.setContent(html, { waitUntil: 'domcontentloaded', timeout: 120000 });
                    await page.waitForTimeout(1000);
                }

                if (usedJina || httpStatus !== null) {
                    const results = await new AxeBuilder({ page: scannedPage })
                        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
                        .options({
                            resultTypes: ['violations'],
                            frameWaitTime: 5000
                        })
                        .analyze();

                    const report = {
                        project: target.project,
                        timestamp: new Date().toISOString(),
                        url: target.url,
                        final_url: finalUrl,
                        total_violations: results.violations.length,
                        browser_used: browserUsed,
                        fallback_used: fallbackUsed,
                        fetch_method: usedJina ? 'jina-reader' : 'direct-browser',
                        jina_status: jinaStatus,
                        http_status: httpStatus,
                        source: 'jina',
                        violations: mapViolations(results)
                    };

                    const reportPath = path.join(
                        outDir,
                        `jina-violations-${sanitize(target.project)}-${ts}-count-${results.violations.length}.json`
                    );
                    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
                    generateTagSummary(reportPath);
                    console.log(`✅ Jina axe ${target.project}: ${results.violations.length} violations (${browserUsed})`);
                    return;
                }

                throw new Error(lastError || 'No content available from Jina or the direct browser');
            } catch (e: any) {
                const failed = {
                    project: target.project,
                    timestamp: new Date().toISOString(),
                    url: target.url,
                    total_violations: -1,
                    violations: [],
                    browser_used: usedJina ? 'chromium+jina' : 'none',
                    fallback_used: fallbackUsed,
                    fetch_method: usedJina ? 'jina-reader' : 'direct-browser',
                    jina_status: jinaStatus,
                    http_status: httpStatus,
                    source: 'jina',
                    error: {
                        message: e?.message?.slice(0, 500) || String(e),
                        last_error: lastError
                    }
                };
                const failedPath = path.join(
                    outDir,
                    `jina-violations-${sanitize(target.project)}-${ts}-FAILED.json`
                );
                fs.writeFileSync(failedPath, JSON.stringify(failed, null, 2));
                console.log(`⚠️ Jina axe FAILED for ${target.project}: ${failed.error.message}`);
                throw new Error(`Jina axe failed for ${target.project}: ${failed.error.message}`);
            } finally {
                if (extraBrowser) await extraBrowser.close().catch(() => {});
            }
        });
    }
});