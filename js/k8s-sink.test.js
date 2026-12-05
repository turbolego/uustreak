/**
 * Tests for js/k8s-sink.js — run: node --test js/k8s-sink.test.js
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const { matchProject, classify, buildPayload, loadReports, runCli } = require('./k8s-sink.js');

const PROJECTS = [
    { name: 'Politiet', baseURL: 'https://www.politiet.no/', achievements: [] },
    { name: 'Krokstad skole', baseURL: 'https://www.drammen.kommune.no/tjenester/skole/skolene-i-drammen/krokstad-skole/', achievements: [] },
];

test('matchProject: stable name match (exact + case-insensitive)', () => {
    assert.equal(matchProject('Politiet', 'https://irrelevant.example/', PROJECTS).name, 'Politiet');
    assert.equal(matchProject('politiet', 'https://irrelevant.example/', PROJECTS).name, 'Politiet');
});

test('matchProject: redirect URL falls back to configured-baseURL match', () => {
    // Final URL is a redirect target — the stable name still resolves it.
    assert.equal(
        matchProject('Politiet', 'https://redirect.away.example/login', PROJECTS).name,
        'Politiet'
    );
    // No name at all: match against the configured baseURL (scheme/trailing-slash blind).
    assert.equal(matchProject(null, 'https://www.politiet.no', PROJECTS).name, 'Politiet');
});

test('matchProject: unknown report resolves to null', () => {
    assert.equal(matchProject('Someone else', 'https://example.org/', PROJECTS), null);
});

test('classify: completed scan with violations', () => {
    const c = classify({ total_violations: 3, violations: [1, 2, 3] });
    assert.deepEqual(
        { status: c.status, scored: c.scored, axe_violations: c.axe_violations, wcag_pass: c.wcag_pass },
        { status: 'ok', scored: true, axe_violations: 3, wcag_pass: false }
    );
});

test('classify: completed scan with zero violations is a pass', () => {
    const c = classify({ total_violations: 0, violations: [] });
    assert.equal(c.status, 'ok');
    assert.equal(c.wcag_pass, true);
});

test('classify: skipped outage keeps unscored + null counts + skip reason', () => {
    const c = classify({
        total_violations: null,
        skipped: true,
        skip_scoring: true,
        skip_streak: true,
        skip_reason: 'HTTP status 503',
        http_status: 503,
    });
    assert.equal(c.status, 'skipped');
    assert.equal(c.scored, false);
    assert.equal(c.axe_violations, null);
    assert.equal(c.wcag_pass, null);
    assert.equal(c.skip_reason, 'HTTP status 503');
    assert.equal(c.http_status, 503);
});

test('classify: failed navigation (-1) is unscored, not "0 violations"', () => {
    const c = classify({
        total_violations: -1,
        navigation_failure: true,
        blocked_by_bot_protection: true,
    });
    assert.equal(c.status, 'failed');
    assert.equal(c.scored, false);
    assert.equal(c.axe_violations, null);
    assert.equal(c.wcag_pass, null);
    assert.equal(c.blocked_by_bot_protection, true);
});

test('buildPayload: redirect URL keeps the configured site_id (history is not split)', () => {
    const payload = buildPayload(
        {
            project: 'Politiet',
            url: 'https://irrelevant.example/login?ref=home',
            timestamp: '2026-12-04T02:00:00.000Z',
            total_violations: 0,
            browser_used: 'chromium',
            fallback_used: false,
        },
        PROJECTS
    );
    assert.equal(payload.site_id, 'https://www.politiet.no/');
    assert.equal(payload.status, 'ok');
    assert.equal(payload.scored, true);
});

test('buildPayload: unscored report carries null counts, never zero', () => {
    const payload = buildPayload(
        {
            project: 'Krokstad skole',
            url: 'https://www.drammen.kommune.no/',
            timestamp: '2026-12-04T02:00:00.000Z',
            total_violations: null,
            skipped: true,
            skip_reason: 'Detected outage/error page marker in content',
        },
        PROJECTS
    );
    assert.equal(payload.scored, false);
    assert.equal(payload.axe_violations, null);
    assert.equal(payload.wcag_pass, null);
    assert.equal(payload.status, 'skipped');
});

test('loadReports: finds violations-*.json (incl. SKIPPED/FAILED), skips summaries', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sink-'));
    fs.mkdirSync(path.join(dir, 'summaries'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'violations-politiet-2026.json'), '{}');
    fs.writeFileSync(path.join(dir, 'violations-x-2026-SKIPPED.json'), '{}');
    fs.writeFileSync(path.join(dir, 'violations-x-2026-FAILED.json'), '{}');
    fs.writeFileSync(path.join(dir, 'violations-poliet-2026.json.gz'), 'x');
    fs.writeFileSync(path.join(dir, 'other.json'), '{}');
    fs.writeFileSync(path.join(dir, 'summaries', 'daily_summary.json'), '{}');
    const prevDir = process.env.SINK_DIR;
    process.env.SINK_DIR = dir;
    try {
        const found = loadReports().map((f) => path.basename(f));
        assert.deepEqual(found, [
            'violations-politiet-2026.json',
            'violations-x-2026-FAILED.json',
            'violations-x-2026-SKIPPED.json',
        ]);
    } finally {
        if (prevDir === undefined) delete process.env.SINK_DIR;
        else process.env.SINK_DIR = prevDir;
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('runCli: no API_BASE_URL exits 2', async () => {
    const prev = process.env.API_BASE_URL;
    delete process.env.API_BASE_URL;
    try {
        assert.equal(await runCli(), 2);
    } finally {
        if (prev !== undefined) process.env.API_BASE_URL = prev;
    }
});

test('runCli: empty sink dir fails the Job (exit 1) so K8s retries it', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sink-empty-'));
    const prevUrl = process.env.API_BASE_URL;
    const prevDir = process.env.SINK_DIR;
    process.env.API_BASE_URL = 'http://localhost:1';
    process.env.SINK_DIR = dir;
    try {
        assert.equal(await runCli(), 1);
    } finally {
        if (prevUrl !== undefined) process.env.API_BASE_URL = prevUrl;
        else delete process.env.API_BASE_URL;
        if (prevDir !== undefined) process.env.SINK_DIR = prevDir;
        else delete process.env.SINK_DIR;
        fs.rmSync(dir, { recursive: true, force: true });
    }
});
