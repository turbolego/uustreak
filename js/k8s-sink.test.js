/**
 * Tests for js/k8s-sink.js — run: node --test js/k8s-sink.test.js
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const { matchProject, loadReports } = require('./k8s-sink.js');

const PROJECTS = [
    { name: 'Politiet', baseURL: 'https://www.politiet.no/', achievements: [] },
    { name: 'Krokstad skole', baseURL: 'https://www.drammen.kommune.no/tjenester/skole/skolene-i-drammen/krokstad-skole/', achievements: [] },
];

test('matchProject: exact baseURL match', () => {
    const p = matchProject('https://www.politiet.no/', PROJECTS);
    assert.equal(p.name, 'Politiet');
});

test('matchProject: normalization of scheme, hash, trailing slash and case', () => {
    assert.equal(matchProject('https://www.politiet.no', PROJECTS).name, 'Politiet');
    assert.equal(matchProject('https://www.politiet.no/#', PROJECTS).name, 'Politiet');
    assert.equal(matchProject('HTTP://WWW.POLITIET.NO/', PROJECTS).name, 'Politiet');
});

test('matchProject: unknown URL returns null', () => {
    assert.equal(matchProject('https://example.org/', PROJECTS), null);
});

test('loadReports: finds violations-*.json, skips summaries and non-matching names', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sink-'));
    fs.mkdirSync(path.join(dir, 'summaries'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'violations-politiet-2026.json'), '{}');
    fs.writeFileSync(path.join(dir, 'violations-politiet-2026.json.gz'), 'x'); // wrong ext
    fs.writeFileSync(path.join(dir, 'other.json'), '{}');
    fs.writeFileSync(path.join(dir, 'summaries', 'daily_summary.json'), '{}');
    try {
        const prev = process.env.SINK_DIR;
        process.env.SINK_DIR = dir;
        const found = loadReports();
        assert.deepEqual(
            found.map((f) => path.basename(f)),
            ['violations-politiet-2026.json']
        );
        if (prev === undefined) delete process.env.SINK_DIR; else process.env.SINK_DIR = prev;
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});
