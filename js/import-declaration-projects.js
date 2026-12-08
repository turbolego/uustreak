const fs = require('node:fs/promises');
const path = require('node:path');
const { parseArgs } = require('node:util');
const { forenklaKontrollUrlKey: urlKey } = require('./forenkla-kontroll');

function websiteURL(value) {
    if (typeof value !== 'string' || !URL.canParse(value)) return null;
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || !urlKey(value)) return null;
    url.hash = '';
    return url.href.replaceAll("'", '%27');
}

function projectName(value) {
    let name = String(value).normalize('NFC').replace(/[<>:"/\\|?*\u0000-\u001f]/g, ' - ').replace(/\s+/g, ' ').trim();
    while (Buffer.byteLength(name, 'utf8') > 180) name = [...name].slice(0, -1).join('');
    return name || 'Nettsted';
}

const filenameKey = name => name.replaceAll(' ', '_').normalize('NFD').toLocaleLowerCase('nb-NO');

function hostnameKey(value) {
    return new URL(value).hostname.toLowerCase().replace(/^www\./, '').replace(/\.$/, '');
}

function pathSegments(value) {
    return new URL(value).pathname.split('/').filter(Boolean).map(segment => {
        try { return decodeURIComponent(segment).toLowerCase(); } catch { return segment.toLowerCase(); }
    });
}

// Shared external tools and platforms: these URLs are vendor, service or
// product pages used by an organisation, not the front page of the
// organisation itself (for example a Skolon login page declared by a
// kommune). Importing them would list the same external page as a project
// for every organisation that uses the tool.
const sharedPlatformSuffixes = [
    '360online.com', 'acossky.no', 'arcgis.com', 'arealplaner.no', 'axiell.com',
    'bibsyst.no', 'bookcreator.com', 'campusinkrement.no',
    'cappelendammundervisning.no', 'cicero-suite.com', 'clarify.no', 'digitaltmuseum.no',
    'digiforms.no', 'documaster.no', 'dokflyt.no', 'dragonbox.com', 'dragonbox.no',
    'e-torg.no', 'easycruit.com', 'ebillett.no', 'eierinfo.no',
    'elementscloud.no', 'elevkanalen.no', 'enkifag.no', 'foreningsportal.no',
    'framsikt.net', 'friskus.com', 'geocortex.com', 'giantleap.no', 'gyldendal.no',
    'imageshop.no', 'inkrement.no', 'instructure.com', 'ist-asp.com', 'ist.com',
    'itslearning.com', 'kommunetv.no', 'kslaring.no', 'kskunnskap.no', 'ksx.no',
    'learnlab.net', 'mikromarc.no', 'minkirkeside.no', 'moava.org', 'muniolms.com',
    'norlijunior.no', 'office.com', 'office365.com', 'onacos.no', 'panopto.eu',
    'pickatale.com', 'powel.net', 'qmplus.app', 'sharepoint.com', 'skjema.no',
    'skolon.com', 'speedadmin.dk', 'talentech.com', 'timeedit.net',
    'transponder.no', 'tryggtrafikk.no', 'usecompose.com', 'vigilo-oas.no',
    'vigilo.no', 'visma.com', 'visma.no', 'webcruiter.com', 'webcruiter.no',
    'weblager.no',
];
const sharedPlatformHosts = new Set([
    'apppublishframsikt-staging.azurewebsites.net',
    'apppublishframsikt-stagingpilot.azurewebsites.net',
    'bekymringsmelding.fiks.ks.no', 'developers.fiks.ks.no', 'dev.zpirit.no',
    'forvaltning.fiks.ks.no', 'idporten.difi.no', 'info.altinn.no',
    'innsyn.feide.no', 'kalender.innbyggerisor.no', 'ksdigi.apps.altinn.no',
    'kunde.feide.no', 'meldingsvalidator.nhn.no', 'min.fiks.dev.ks.no',
    'min.kommune.no', 'multiform.kf.no', 'opengov.cloudapp.net',
    'portal.fiks.ks.no', 'sites.google.com', 'svarut.fiks.ks.no', 'svarut.ks.no',
    'uustatus.no', 'www.feide.no', 'www.microsoft.com',
]);

function isSharedPlatform(value) {
    const host = hostnameKey(value);
    const rawHost = new URL(value).hostname.toLowerCase();
    return sharedPlatformHosts.has(host) || sharedPlatformHosts.has(rawHost)
        || sharedPlatformSuffixes.some(suffix => host === suffix || host.endsWith(`.${suffix}`));
}

function isLoginURL(value) {
    const url = new URL(value);
    if (['auth', 'login'].includes(url.hostname.split('.')[0].toLowerCase())) return true;
    return pathSegments(value)
        .some(segment => segment === 'auth' || segment === 'admin'
            || /login|logg-?inn|sign[_-]?in|saml/i.test(segment));
}

function isToolPath(value) {
    // Catalogue CGI start pages and individual course-catalogue items are
    // tool pages, not the front page of the organisation or library.
    return pathSegments(value)
        .some(segment => segment === 'cgi-bin' || segment === 'kursoversikt');
}

// Umbrella hosts where a path identifies the sub-organisation's own front
// page (for example a fellesråd under kirken.no or a department under
// regjeringen.no), so deep paths are not automatically subpages there.
const umbrellaPathSuffixes = [
    'kirken.no', 'kyrkja.no', 'regjeringen.no', 'statsforvalteren.no',
    'norgesnasjonalparker.no',
];

function isUmbrellaPathHost(value) {
    const host = hostnameKey(value);
    return umbrellaPathSuffixes.some(suffix => host === suffix || host.endsWith(`.${suffix}`));
}

function planImport(projects, declarations) {
    const knownURLs = new Set(projects.map(project => urlKey(project.baseURL)));
    const filenames = new Set(projects.map(project => filenameKey(project.name)));
    // Hosts that already have a front page (path depth 0) in projects.json.
    // A deeper page on such a host is a subpage of that front page, not a
    // front page in its own right.
    const frontPageHosts = new Set(projects.flatMap(project => {
        try {
            return pathSegments(project.baseURL).length === 0 ? [hostnameKey(project.baseURL)] : [];
        } catch {
            return [];
        }
    }));
    // A hostname declared by several organisations is a shared page or
    // platform, even when the paths differ (for example one tenant page
    // per organisation). Such pages need manual review instead of being
    // imported once per declaring organisation.
    const organizationsByHostname = new Map();
    for (const declaration of declarations) {
        const baseURL = websiteURL(declaration.baseURL);
        const organization = String(declaration.orgNumber ?? '').replace(/\s/g, '');
        if (!baseURL || !/^\d{9}$/.test(organization)) continue;
        const host = hostnameKey(baseURL);
        if (!organizationsByHostname.has(host)) organizationsByHostname.set(host, new Set());
        organizationsByHostname.get(host).add(organization);
    }
    const grouped = new Map();
    const skipped = [];
    for (const declaration of declarations) {
        const baseURL = websiteURL(declaration.baseURL);
        const organization = String(declaration.orgNumber ?? '').replace(/\s/g, '');
        if (!baseURL || !/^\d{9}$/.test(organization) || !declaration.orgName?.trim()) {
            skipped.push({ declaration, reason: declaration.lookupError || 'Missing valid website URL or organization metadata' });
            continue;
        }
        const key = urlKey(baseURL);
        if (knownURLs.has(key)) {
            skipped.push({ declaration, reason: 'Website already in projects.json' });
            continue;
        }
        if (isSharedPlatform(baseURL)) {
            skipped.push({ declaration, reason: 'External tool or shared platform page, not the organisation front page' });
            continue;
        }
        if (isLoginURL(baseURL)) {
            skipped.push({ declaration, reason: 'Login or admin page, not a front page' });
            continue;
        }
        if (isToolPath(baseURL)) {
            skipped.push({ declaration, reason: 'Catalogue or course item page, not a front page' });
            continue;
        }
        if (new URL(baseURL).search) {
            skipped.push({ declaration, reason: 'URL with query string is a search, campaign or tool page, not a front page' });
            continue;
        }
        if (!isUmbrellaPathHost(baseURL)) {
            const depth = pathSegments(baseURL).length;
            if (depth >= 3) {
                skipped.push({ declaration, reason: 'Deep subpage, not a front page' });
                continue;
            }
            if (depth >= 2 && frontPageHosts.has(hostnameKey(baseURL))) {
                skipped.push({ declaration, reason: 'Subpage of an existing front page' });
                continue;
            }
        }
        if (organizationsByHostname.get(hostnameKey(baseURL))?.size > 1) {
            skipped.push({ declaration, reason: 'Same hostname declared by multiple organizations; manual review required' });
            continue;
        }
        if (!grouped.has(key)) grouped.set(key, []);
        grouped.get(key).push({ declaration, baseURL, organization });
    }
    const added = [];
    const sources = [];
    for (const group of grouped.values()) {
        if (new Set(group.map(item => item.organization)).size !== 1) {
            skipped.push(...group.map(({ declaration }) => ({
                declaration, reason: 'Same website declared by multiple organizations; manual review required',
            })));
            continue;
        }
        group.sort((a, b) => String(b.declaration.lastUpdated ?? '').localeCompare(String(a.declaration.lastUpdated ?? '')));
        const [{ declaration, baseURL, organization }] = group;
        const label = projectName(declaration.siteName || new URL(baseURL).hostname);
        let name = label;
        if (filenames.has(filenameKey(name))) name = `${label} (${organization})`;
        for (let suffix = 2; filenames.has(filenameKey(name)); suffix++) {
            name = `${label} (${organization}-${suffix})`;
        }
        filenames.add(filenameKey(name));
        added.push({
            name,
            Samfunnsområde: 'Offentleg sektor',
            baseURL,
            achievements: [],
            organisasjonsnamn: declaration.orgName.trim(),
            organisasjonsnummer: organization,
        });
        sources.push({ name, baseURL, declarationURL: declaration.url, source: declaration.baseURLSource });
        skipped.push(...group.slice(1).map(({ declaration }) => ({ declaration, reason: 'Duplicate website for the same organization' })));
    }
    return { added, sources, skipped };
}

async function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true, options: { apply: { type: 'boolean', default: false } },
    });
    if (positionals.length !== 2) throw new Error('Usage: node js/import-declaration-projects.js <resolved.json> <report.json> [--apply]');
    const [input, output] = positionals;
    const projectFile = path.join(__dirname, '../projects.json');
    if ([input, projectFile].some(file => path.resolve(file) === path.resolve(output))) {
        throw new Error('Report output must not overwrite an input file');
    }
    const original = await fs.readFile(projectFile, 'utf8');
    const projects = JSON.parse(original);
    const declarations = JSON.parse(await fs.readFile(input, 'utf8'));
    const plan = planImport(projects, declarations);
    const summary = { input: declarations.length, existingProjects: projects.length, added: plan.added.length, skipped: plan.skipped.length };
    if (values.apply) {
        if (await fs.readFile(projectFile, 'utf8') !== original) throw new Error('Project file changed during import');
        await fs.writeFile(projectFile, `${JSON.stringify([...projects, ...plan.added], null, 2)}\n`);
    }
    await fs.writeFile(output, `${JSON.stringify({ applied: values.apply, summary, ...plan }, null, 2)}\n`);
    console.log(summary);
}

if (require.main === module) {
    main().catch(error => {
        console.error(error.message);
        process.exitCode = 1;
    });
}

module.exports = { planImport, isSharedPlatform, isLoginURL, isToolPath };
