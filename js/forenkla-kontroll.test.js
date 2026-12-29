const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { join } = require('node:path');
const { test } = require('node:test');
const projects = require('../projects.json');
const report = require('../forenkla_kontroll_2025.json');
const report2026 = require('../forenkla_kontroll_2026.json');

const browser = vm.createContext({ URL });
vm.runInContext(fs.readFileSync(join(__dirname, 'forenkla-kontroll.js'), 'utf8'), browser);
const {
    forenklaKontrollUrlKey: key,
    indexForenklaKontrollScores: indexScores,
    forenklaKontrollScore,
} = browser;
const urls2026 = vm.runInContext('forenklaKontrollUrls2026', browser);

// Every 2026 label that needs an override, with the project URL it must resolve
// to. `winning` marks the row that survives when several løysings share a URL
// and org (the last row, i.e. the front page). This pins every override so a
// wrong target that does not collide cannot slip through.
const expected2026Overrides = {
    31: { url: 'oas-iks.no', score: 97, org: '924961821', winning: true },
    278: { url: 'digdir.no', score: 99, org: '991825827', winning: true },
    285: { url: 'stolav.no', score: 99, org: '883974832', winning: true },
    287: { url: 'helsedirektoratet.no', score: 98, org: '983544622', winning: true },
    295: { url: 'fhi.no', score: 98, org: '983744516', winning: true },
    299: { url: 'sykehuspartner.no', score: 97, org: '914637651', winning: true },
    312: { url: 'helseklage.no', score: 99, org: '984936966', winning: true },
    321: { url: 'hnt.no', score: 93, org: '983974791', winning: true },
    327: { url: 'sjukehusapoteka-vest.no', score: 94, org: '983974716', winning: true },
    334: { url: 'sykehuset-innlandet.no', score: 95, org: '983971709', winning: true },
    374: { url: 'sykehusapotekene.no', score: 99, org: '992281618', winning: true },
    377: { url: 'pasientreiser.no', score: 99, org: '918695079', winning: true },
    384: { url: 'krisesentervest.no', score: 94, org: '996361802', winning: true },
    385: { url: 'krisesenteretmolde.no', score: 91, org: '992209410', winning: true },
    675: { url: 'lillestrom.kommune.no', score: 92, org: '820710592', winning: true },
    676: { url: 'kristiansand.kommune.no', score: null, org: null, winning: false },
    681: { url: 'lorenskog.kommune.no', score: 96, org: '842566142', winning: true },
    683: { url: 'aal.kommune.no', score: 88, org: '864952992', winning: true },
    684: { url: 'grimstad.kommune.no', score: 90, org: '864964702', winning: true },
    685: { url: 'fjaler.kommune.no', score: 93, org: '864968422', winning: true },
    687: { url: 'tydal.kommune.no', score: 89, org: '864983472', winning: true },
    688: { url: 'sodir.no', score: 84, org: '870917732', winning: true },
    691: { url: 'enhkf.no', score: 92, org: '875265172', winning: true },
    698: { url: 'holmestrand.kommune.no', score: 98, org: '917151229', winning: true },
    707: { url: 'artsdatabanken.no', score: 94, org: '919666102', winning: true },
    712: { url: 'moss.kommune.no', score: 96, org: '920817521', winning: true },
    715: { url: 'senja.kommune.no', score: 82, org: '921369417', winning: true },
    723: { url: 'vtrevisjon.no', score: 90, org: '923822410', winning: true },
    727: { url: 'geoparksunnhordland.no', score: 88, org: '928137864', winning: true },
    733: { url: 'folldal.kommune.no', score: 90, org: '939885684', winning: true },
    735: { url: 'porsgrunn.kommune.no', score: 87, org: '939991034', winning: true },
    744: { url: 'sor-fron.kommune.no', score: 89, org: '941827195', winning: true },
    745: { url: 'kongsberg.kommune.no', score: 92, org: '942402465', winning: true },
    749: { url: 'indrefosen.kommune.no', score: 91, org: '944305483', winning: true },
    751: { url: 'alta.kommune.no', score: 97, org: '944588132', winning: true },
    753: { url: 'smola.kommune.no', score: 93, org: '945012986', winning: true },
    755: { url: 'lodingen.kommune.no', score: 86, org: '945468661', winning: true },
    756: { url: 'andoy.kommune.no', score: 100, org: '945624809', winning: true },
    759: { url: 'finnress.no', score: 91, org: '947346423', winning: true },
    761: { url: 'ralingen.kommune.no', score: 90, org: '952540556', winning: true },
    767: { url: 'vaksdal.kommune.no', score: 97, org: '961821967', winning: true },
    768: { url: 'steigen.kommune.no', score: 97, org: '962299385', winning: true },
    769: { url: 'frogn.kommune.no', score: 91, org: '963999089', winning: true },
    770: { url: 'farsund.kommune.no', score: 91, org: '964083266', winning: true },
    773: { url: 'sigdal.kommune.no', score: 98, org: '964962766', winning: true },
    775: { url: 'nissedal.kommune.no', score: 99, org: '964964343', winning: true },
    776: { url: 'stavanger.kommune.no', score: null, org: null, winning: false },
    777: { url: 'flekkefjord.kommune.no', score: 99, org: '964967369', winning: true },
    780: { url: 'gloppen.kommune.no', score: 91, org: '964969124', winning: true },
    782: { url: 'ha.kommune.no', score: 89, org: '964969590', winning: true },
    787: { url: 'bronnoy.kommune.no', score: 98, org: '964983291', winning: true },
    789: { url: 'sulavekst.no', score: 99, org: '966406135', winning: true },
    790: { url: 'statsforvalteren.no', score: 93, org: '967311014', winning: true },
    792: { url: 'bjerkreim.kommune.no', score: 89, org: '970490361', winning: true },
    796: { url: 'malvik.kommune.no', score: 97, org: '971035560', winning: true },
    799: { url: 'uio.no', score: null, org: null, winning: false },
    807: { url: 'kvafjord.kommune.no', score: 91, org: '972417998', winning: true },
    822: { url: 'nord-gudbrandsdal.no', score: 95, org: '976634845', winning: true },
    825: { url: 'energidepartementet.no', score: 98, org: '977161630', winning: true },
    840: { url: 'helse-bergen.no', score: 87, org: '983974724', winning: true },
    841: { url: 'siv.no', score: 94, org: '983975259', winning: true },
    842: { url: 'trvgruppen.no', score: 96, org: '984024924', winning: true },
    846: { url: 'vossparkering.no', score: 98, org: '985616337', winning: true },
    851: { url: 'salten-revisjon.no', score: 89, org: '986655271', winning: true },
    859: { url: 'givas.no', score: 98, org: '989016245', winning: true },
    861: { url: 'nofima.no', score: 98, org: '989278835', winning: true },
    864: { url: 'rdm.no', score: 99, org: '989999192', winning: true },
    869: { url: 'hammerfestparkering.no', score: 99, org: '992041765', winning: true },
    876: { url: 'smola.kommune.no/organisasjon/smola-narings-og-kultursenter-kf', score: 96, org: '997825705', winning: true },
    879: { url: 'miljodirektoratet.no', score: 87, org: '999601391', winning: true },
    880: { url: 'ukm.no', score: 98, org: '981656172', winning: true },
    883: { url: 'trondelagfylke.no', score: 92, org: '817920632', winning: true },
    885: { url: 'kristiansand.kommune.no', score: 96, org: '820852982', winning: true },
    888: { url: 'ffk.no', score: 88, org: '830090282', winning: true },
    906: { url: 'fredrikstad.kommune.no', score: 81, org: '940039541', winning: true },
    912: { url: 'bergen.kommune.no', score: 93, org: '964338531', winning: true },
    914: { url: 'nve.no', score: 81, org: '970205039', winning: true },
    921: { url: 'nb.no', score: 87, org: '976029100', winning: true },
    932: { url: 'nasjonalmuseet.no', score: 95, org: '985686092', winning: true },
};

test('all 2025 scores match project URLs, including labels that require correction', () => {
    const scores = indexScores(report);
    const projectUrls = new Set(projects.map(project => key(project.baseURL)));
    assert.equal(scores.byUrlOrg.size, report.length);
    for (const url of scores.byUrl.keys()) assert.ok(projectUrls.has(url), url);

    const amot = forenklaKontrollScore(scores, 'https://www.amot.kommune.no/');
    assert.equal(amot.score, 84);
    assert.equal(amot.reportUrl, 'https://kontroll.uutilsynet.no/base/resultat/rapport/fc39bbee4e58d76a/organisasjon/940152496');
    assert.equal(forenklaKontrollScore(scores, 'http://www.abakus.as/').score, 100);
    assert.equal(forenklaKontrollScore(scores, 'http://www.abakus.as/').reportUrl,
        'https://kontroll.uutilsynet.no/base/resultat/rapport/fc39bbee4e58d76a/organisasjon/983335543');
    assert.equal(forenklaKontrollScore(scores, 'https://www.sporveien.no/').score, 99);
    assert.equal(forenklaKontrollScore(scores, 'https://bremanger.kommune.no/').score, 82);
    assert.equal(forenklaKontrollScore(scores, 'https://bygland.kommune.no/').score, 91);
    assert.equal(forenklaKontrollScore(scores, 'https://www.politiet.no/'), undefined);
});

test('keeps pages on the same host separate and preserves a real zero score', () => {
    const scores = indexScores([
        { loeysingNamn: 'example.com', score: 0 },
        { loeysingNamn: 'www.example.com/avdeling', score: 0.856 },
    ].map(row => ({ ...row, rapportId: 'fc39bbee4e58d76a', organisasjonsnummer: '940152496' })));
    assert.equal(forenklaKontrollScore(scores, 'https://www.example.com/').score, 0);
    assert.equal(forenklaKontrollScore(scores, 'http://example.com/avdeling/').score, 85);
    assert.equal(forenklaKontrollScore(scores, 'https://example.com/annet/'), undefined);
});

test('all 2026 scores match project URLs, including labels that require correction', () => {
    const scores = indexScores(report2026, urls2026);
    const projectUrls = new Set(projects.map(project => key(project.baseURL)));
    // Three orgs have two løysings on the same domain and org (Kristiansand
    // 676/885, Stavanger 776/913, UiO 799/916), so the last row wins for those
    // three keys. Statsforvalteren has two orgs on one domain (790/898); both
    // are kept by the url|organisasjonsnummer key. That leaves 302 keys from
    // 305 rows, while 300 domains are unambiguous without an org number.
    assert.equal(scores.byUrlOrg.size, report2026.length - 3);
    assert.equal(scores.byUrl.size, 300);
    for (const url of scores.byUrl.keys()) assert.ok(projectUrls.has(url), url);

    assert.equal(forenklaKontrollScore(scores, 'https://www.alta.kommune.no/').score, 97);
    assert.equal(forenklaKontrollScore(scores, 'https://www.bergen.kommune.no/').score, 93);
    assert.equal(forenklaKontrollScore(scores, 'https://www.kvafjord.kommune.no/').score, 91);
    assert.equal(forenklaKontrollScore(scores, 'https://kristiansand.kommune.no/').score, 96);
    assert.equal(forenklaKontrollScore(scores, 'https://www.stavanger.kommune.no/').score, 87);
    assert.equal(forenklaKontrollScore(scores, 'https://www.uio.no/').score, 98);
});

test('2025 and 2026 scores stay separate for projects present in both years', () => {
    const scores2025 = indexScores(report);
    const scores2026 = indexScores(report2026, urls2026);
    // Both years contain these organisations; building the 2026 index must not
    // overwrite the 2025 score (or vice versa), since the table keeps both.
    const bothYears = [
        { url: 'https://agderfk.no/', score2025: 85, score2026: 91 },
        { url: 'https://akt.no/', score2025: 81, score2026: 90 },
        { url: 'https://www.dsb.no/', score2025: 97, score2026: 99 },
        { url: 'https://oslo.kommune.no/', score2025: 89, score2026: 80 },
    ];
    for (const { url, score2025, score2026 } of bothYears) {
        assert.equal(forenklaKontrollScore(scores2025, url).score, score2025, `2025 score for ${url}`);
        assert.equal(forenklaKontrollScore(scores2026, url).score, score2026, `2026 score for ${url}`);
    }
});

test('2026 keeps shared-domain løysings separate and pins the winning row', () => {
    const scores = indexScores(report2026, urls2026);
    const shared = [
        { url: 'kristiansand.kommune.no', org: '820852982', score: 96 },
        { url: 'statsforvalteren.no', org: '967311014', score: 93 },
        { url: 'statsforvalteren.no', org: '921627009', score: 100 },
        { url: 'stavanger.kommune.no', org: '964965226', score: 87 },
        { url: 'uio.no', org: '971035854', score: 98 },
    ];
    for (const { url, org, score } of shared) {
        const entry = forenklaKontrollScore(scores, url, org);
        assert.ok(entry, `${url} (${org}) missing`);
        assert.equal(entry.score, score);
        assert.ok(entry.reportUrl.endsWith(`/organisasjon/${org}`), entry.reportUrl);
    }
    // The Statsforvalteren domain has two orgs, so a URL-only lookup must not
    // silently pick either report.
    assert.equal(forenklaKontrollScore(scores, 'https://statsforvalteren.no/'), undefined);
});

test('a supplied org must match exactly and does not fall back to URL-only', () => {
    const scores = indexScores(report2026, urls2026);
    const troms = projects.find(p => p.name === 'Statsforvalteren i Troms og Finnmark');
    assert.ok(troms, 'Troms project missing');
    assert.equal(forenklaKontrollScore(scores, troms.baseURL, '999999999'), undefined);
    assert.equal(forenklaKontrollScore(scores, troms.baseURL, troms.organisasjonsnummer).score, 93);
});

test('statsforvalteren projects carry their org numbers and resolve to 93/100', () => {
    const troms = projects.find(p => p.name === 'Statsforvalteren i Troms og Finnmark');
    const fellest = projects.find(p => p.name === 'Statsforvalterens fellestjeneste hovedside');
    assert.ok(troms, 'Troms project missing');
    assert.ok(fellest, 'fellestjeneste project missing');
    assert.equal(troms.organisasjonsnummer, '967311014');
    assert.equal(fellest.organisasjonsnummer, '921627009');
    const scores = indexScores(report2026, urls2026);
    assert.equal(forenklaKontrollScore(scores, troms.baseURL, troms.organisasjonsnummer).score, 93);
    assert.equal(forenklaKontrollScore(scores, fellest.baseURL, fellest.organisasjonsnummer).score, 100);
});

test('every 2026 override points at the expected project and score', () => {
    const scores = indexScores(report2026, urls2026);
    assert.deepEqual(
        Object.keys(expected2026Overrides).map(Number),
        Object.keys(urls2026).map(Number)
    );
    for (const [id, expected] of Object.entries(expected2026Overrides)) {
        const override = urls2026[Number(id)];
        assert.equal(key(override), expected.url, `override ${id} should resolve to ${expected.url}`);
        if (!expected.winning) continue;
        const entry = forenklaKontrollScore(scores, expected.url, expected.org);
        assert.ok(entry, `override ${id} missing a score`);
        assert.equal(entry.score, expected.score, `override ${id} score`);
        assert.equal(entry.reportUrl,
            `https://kontroll.uutilsynet.no/base/resultat/rapport/79dc6e2a133fda78/organisasjon/${expected.org}`,
            `override ${id} reportUrl`);
    }
});