// Report labels that are not the project URL (names, aliases, and report errors).
const forenklaKontrollUrls2025 = {
    25: 'www.sykehuset-ostfold.no',
    27: 'www.avinor.no',
    31: 'oas-iks.no',
    47: 'www.vea-fs.no',
    57: 'nasjonalparken.no',
    64: 'www.hyretromso.no',
    142: 'www.elvia.no',
    161: 'www.nhullensvang.no',
    205: 'www.landbruksdirektoratet.no/nb',
    219: 'www.sporveien.no',
    220: 'trondheimhavn.no',
    257: 'www.luftfartsmuseum.no',
    258: 'kirkemusikkfredrikstad.no',
    264: 'aabv.no',
    271: 'bremanger.kommune.no',
};

// 2026 report labels that are not the project URL (names, aliases, and report errors).
const forenklaKontrollUrls2026 = {
    31: 'oas-iks.no',
    278: 'www.digdir.no',
    285: 'www.stolav.no',
    287: 'www.helsedirektoratet.no',
    295: 'www.fhi.no',
    299: 'www.sykehuspartner.no',
    312: 'www.helseklage.no',
    321: 'www.hnt.no',
    327: 'www.sjukehusapoteka-vest.no',
    334: 'www.sykehuset-innlandet.no',
    374: 'www.sykehusapotekene.no',
    377: 'www.pasientreiser.no',
    384: 'krisesentervest.no',
    385: 'www.krisesenteretmolde.no',
    675: 'www.lillestrom.kommune.no',
    676: 'kristiansand.kommune.no',
    681: 'www.lorenskog.kommune.no',
    683: 'www.aal.kommune.no',
    684: 'www.grimstad.kommune.no',
    685: 'www.fjaler.kommune.no',
    687: 'www.tydal.kommune.no',
    688: 'www.sodir.no',
    691: 'enhkf.no',
    698: 'www.holmestrand.kommune.no',
    707: 'artsdatabanken.no',
    712: 'www.moss.kommune.no',
    715: 'www.senja.kommune.no',
    723: 'vtrevisjon.no',
    727: 'www.geoparksunnhordland.no',
    733: 'www.folldal.kommune.no',
    735: 'www.porsgrunn.kommune.no',
    744: 'www.sor-fron.kommune.no',
    745: 'www.kongsberg.kommune.no',
    749: 'www.indrefosen.kommune.no',
    751: 'www.alta.kommune.no',
    753: 'www.smola.kommune.no',
    755: 'www.lodingen.kommune.no',
    756: 'www.andoy.kommune.no',
    759: 'www.finnress.no',
    761: 'www.ralingen.kommune.no',
    767: 'www.vaksdal.kommune.no',
    768: 'www.steigen.kommune.no',
    769: 'www.frogn.kommune.no',
    770: 'www.farsund.kommune.no',
    773: 'www.sigdal.kommune.no',
    775: 'www.nissedal.kommune.no',
    776: 'www.stavanger.kommune.no',
    777: 'www.flekkefjord.kommune.no',
    780: 'www.gloppen.kommune.no',
    782: 'www.ha.kommune.no',
    787: 'www.bronnoy.kommune.no',
    789: 'www.sulavekst.no',
    790: 'www.statsforvalteren.no',
    792: 'www.bjerkreim.kommune.no',
    796: 'www.malvik.kommune.no',
    799: 'www.uio.no',
    807: 'www.kvafjord.kommune.no',
    822: 'www.nord-gudbrandsdal.no',
    825: 'www.energidepartementet.no',
    840: 'www.helse-bergen.no',
    841: 'www.siv.no',
    842: 'trvgruppen.no',
    846: 'www.vossparkering.no',
    851: 'salten-revisjon.no',
    859: 'www.givas.no',
    861: 'www.nofima.no',
    864: 'www.rdm.no',
    869: 'hammerfestparkering.no',
    876: 'www.smola.kommune.no/organisasjon/smola-narings-og-kultursenter-kf',
    879: 'www.miljodirektoratet.no',
    880: 'ukm.no',
    883: 'www.trondelagfylke.no',
    885: 'kristiansand.kommune.no',
    888: 'www.ffk.no',
    906: 'www.fredrikstad.kommune.no',
    912: 'www.bergen.kommune.no',
    914: 'www.nve.no',
    921: 'www.nb.no',
    932: 'www.nasjonalmuseet.no',
};

function forenklaKontrollUrlKey(value) {
    if (typeof value !== 'string' || !value.trim()) return null;
    const label = value.trim();
    const address = /^https?:\/\//i.test(label) ? label : `https://${label}`;
    if (!URL.canParse(address)) return null;
    const url = new URL(address);
    if (!url.hostname.includes('.') || url.username || url.password) return null;
    return `${url.host.replace(/^www\./, '')}${url.pathname.replace(/\/+$/, '')}${url.search}`;
}

function forenklaKontrollScoreKey(url, organisasjonsnummer) {
    return `${url}|${organisasjonsnummer}`;
}

function indexForenklaKontrollScores(rows, urlOverrides = forenklaKontrollUrls2025) {
    // Two lookups: by URL for projects without an organisation number, and by
    // URL|org for reports where several løysings share a domain (Statsforvalteren
    // has two organisations on statsforvalteren.no). An exact URL|org match wins;
    // the URL lookup is only a fallback for unambiguous domains.
    const byUrl = new Map();
    const byUrlOrg = new Map();
    const orgsByUrl = new Map();

    for (const { rapportId, loeysingId, loeysingNamn, organisasjonsnummer, score } of rows) {
        const url = forenklaKontrollUrlKey(urlOverrides[loeysingId] ?? loeysingNamn);
        if (!url || !Number.isFinite(score) || score < 0 || score > 1 ||
            !/^[a-f0-9]{16}$/.test(rapportId) || !/^\d{9}$/.test(organisasjonsnummer)) {
            throw new Error(`Ugyldige data for løsning ${loeysingId}`);
        }

        // The report can contain several løysings for the same URL and org
        // (a front page and a sub-page). The last row wins: the source lists
        // the front page last, and the tests pin that choice.
        const entry = {
            score: Math.floor(score * 100),
            reportUrl: `https://kontroll.uutilsynet.no/base/resultat/rapport/${rapportId}/organisasjon/${organisasjonsnummer}`,
        };
        byUrlOrg.set(forenklaKontrollScoreKey(url, organisasjonsnummer), entry);

        const orgs = orgsByUrl.get(url) ?? new Set();
        orgs.add(organisasjonsnummer);
        orgsByUrl.set(url, orgs);
        if (orgs.size === 1) byUrl.set(url, entry);
        else byUrl.delete(url); // Ambiguous without an org number; no URL fallback.
    }

    return { byUrl, byUrlOrg };
}

function forenklaKontrollScore(index, url, organisasjonsnummer) {
    const key = forenklaKontrollUrlKey(url);
    if (!key) return undefined;
    if (organisasjonsnummer) {
        // An org number must match exactly: falling back to the URL-only entry
        // would let a stale/wrong org show another organisation's score and link.
        return index.byUrlOrg.get(forenklaKontrollScoreKey(key, organisasjonsnummer));
    }
    return index.byUrl.get(key);
}

function emptyForenklaKontrollScores() {
    return { byUrl: new Map(), byUrlOrg: new Map() };
}

const forenklaKontrollLoaders = new Map();

function loadForenklaKontrollScores(file, overrides, label) {
    if (!forenklaKontrollLoaders.has(label)) {
        forenklaKontrollLoaders.set(
            label,
            fetch(file)
                .then(response => {
                    if (!response.ok) throw new Error(`HTTP ${response.status} for ${file}`);
                    return response.json();
                })
                .then(rows => indexForenklaKontrollScores(rows, overrides))
                .catch(error => {
                    console.error(`Kunne ikke laste score for forenkla kontroll ${label}:`, error);
                    // Let a retry pick the file up again instead of caching a failure.
                    forenklaKontrollLoaders.delete(label);
                    throw error;
                })
        );
    }
    return forenklaKontrollLoaders.get(label);
}

function loadForenklaKontrollScores2025() {
    return loadForenklaKontrollScores('forenkla_kontroll_2025.json', forenklaKontrollUrls2025, '2025');
}

function loadForenklaKontrollScores2026() {
    return loadForenklaKontrollScores('forenkla_kontroll_2026.json', forenklaKontrollUrls2026, '2026');
}
