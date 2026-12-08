const assert = require('node:assert/strict');
const { test } = require('node:test');
const { planImport } = require('./import-declaration-projects');

const declaration = (overrides = {}) => ({
    siteName: 'Nytt nettsted', baseURL: 'https://example.no/',
    orgName: 'EXAMPLE KOMMUNE', orgNumber: '123 456 789',
    url: 'https://uustatus.no/nn/erklaringer/publisert/example',
    ...overrides,
});

test('imports Unicode URLs, deduplicates URL aliases, and preserves distinct pages', () => {
    const plan = planImport([{ name: 'Existing', baseURL: 'https://www.existing.no/' }], [
        declaration({ baseURL: 'http://existing.no' }),
        declaration({ baseURL: 'https://godtjenestestøtte.no', siteName: 'godtjenestestøtte.no' }),
        declaration({ baseURL: 'https://www.godtjenestestøtte.no/' }),
        declaration({ baseURL: 'https://godtjenestestøtte.no/service' }),
    ]);
    assert.equal(plan.added.length, 2);
    assert.equal(plan.skipped.length, 2);
    assert.equal(new URL(plan.added[0].baseURL).hostname, new URL('https://godtjenestestøtte.no').hostname);
    assert.equal(plan.added[0].organisasjonsnummer, '123456789');
    assert.deepEqual(plan.added[0].achievements, []);
});

test('does not assign shared websites to an arbitrary organization or import unresolved entries', () => {
    const plan = planImport([], [
        declaration(),
        declaration({ orgNumber: '987654321' }),
        declaration({ baseURL: null, lookupError: 'No website link' }),
        declaration({ baseURL: 'javascript:alert(1)' }),
    ]);
    assert.equal(plan.added.length, 0);
    assert.equal(plan.skipped.length, 4);
});

test('avoids unsafe or case-insensitively colliding generated filenames', () => {
    const plan = planImport([{ name: 'SERVICE', baseURL: 'https://old.no' }], [
        declaration({ siteName: 'service', baseURL: "https://example.no/page'one" }),
        declaration({ siteName: 'a/b:c', baseURL: 'https://example.no/two' }),
    ]);
    assert.equal(plan.added[0].name, 'service (123456789)');
    assert.ok(!plan.added[1].name.match(/[/:]/));
    assert.ok(plan.added[0].baseURL.includes('%27'));
});

test('does not import shared external tool pages or login pages', () => {
    const plan = planImport([], [
        // Skolon is an external solution used by the organisations, not
        // their own front pages, whichever hostname it is declared under.
        declaration({ baseURL: 'https://skolon.com/nb/hjem/', orgNumber: '111111111', siteName: 'Skolon' }),
        declaration({ baseURL: 'https://app.skolon.com/login?callbackUrl=https%3A%2F%2Fapp.skolon.com%2F', orgNumber: '222222222', siteName: 'Skolon' }),
        declaration({ baseURL: 'https://pub.framsikt.net/plan/example/plan-1/', orgNumber: '111111111' }),
        declaration({ baseURL: 'https://tenant.sharepoint.com/sites/example', orgNumber: '222222222' }),
        declaration({ baseURL: 'https://sites.google.com/example.no/school', orgNumber: '333333333' }),
        declaration({ baseURL: 'https://uustatus.no/nb/erklaringer/publisert/example', orgNumber: '333333333' }),
        declaration({ baseURL: 'https://example.no/login', orgNumber: '444444444' }),
        declaration({ baseURL: 'https://login.example.no/', orgNumber: '555555555' }),
    ]);
    assert.equal(plan.added.length, 0);
    assert.equal(plan.skipped.length, 8);
    assert.ok(plan.skipped.every(({ declaration }) => declaration.baseURL));
});

test('does not assign a hostname declared by multiple organizations under different paths', () => {
    const plan = planImport([], [
        declaration({ baseURL: 'https://tools.example.no/kommune-a' }),
        declaration({ baseURL: 'https://www.tools.example.no/kommune-b', orgNumber: '987654321' }),
        declaration({ baseURL: 'https://own.example.no/', orgNumber: '987654321' }),
    ]);
    assert.equal(plan.added.length, 1);
    assert.equal(plan.added[0].baseURL, 'https://own.example.no/');
    assert.equal(plan.skipped.length, 2);
    assert.ok(plan.skipped.every(({ reason }) => reason === 'Same hostname declared by multiple organizations; manual review required'));
});

test('does not import subpages of an existing front page or deep subpages', () => {
    const plan = planImport([{ name: 'Existing', baseURL: 'https://example.no/' }], [
        declaration({ baseURL: 'https://example.no/tjenester/skjema' }),
        declaration({ baseURL: 'https://example.no/tjeneste' }),
        declaration({ baseURL: 'https://other.example.no/a/b/c', orgNumber: '987654321' }),
        declaration({ baseURL: 'https://www.kirken.no/nb-NO/fellesrad/Test', orgNumber: '987654321' }),
    ]);
    assert.deepEqual(plan.added.map(({ baseURL }) => baseURL), [
        'https://example.no/tjeneste',
        'https://www.kirken.no/nb-NO/fellesrad/Test',
    ]);
    assert.equal(plan.skipped.length, 2);
});

test('does not import catalogue, course item, query-string or SSO pages', () => {
    const plan = planImport([], [
        declaration({ baseURL: 'https://lib.example.no/cgi-bin/m2' }),
        declaration({ baseURL: 'https://laeringsplattformen.dfo.no/kursoversikt/et-kurs' }),
        declaration({ baseURL: 'https://example.no/?q=search' }),
        declaration({ baseURL: 'https://account.example.no/users/sign_in' }),
        declaration({ baseURL: 'https://app.example.no/saml/feide' }),
        declaration({ baseURL: 'https://example.no/admin/' }),
        declaration({ baseURL: 'https://x.example.no/module/auth/' }),
        // Trailing dot in the hostname must not evade the platform check.
        declaration({ baseURL: 'https://kskunnskap.no./', orgNumber: '987654321' }),
    ]);
    assert.equal(plan.added.length, 0);
    assert.equal(plan.skipped.length, 8);
});
