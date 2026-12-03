# WCAG Violations Report for Statens lånekasse for utdanning

**Timestamp:** 2026-12-03T00:30:58.921Z
**URL:** [https://lanekassen.no/#samtykke-banner](https://lanekassen.no/#samtykke-banner)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.c-flis--forside-lilac.c-flis.c-flis--klikkbar:nth-child(1)`
  - **HTML:** `<a class="c-flis c-flis--klikkbar c-flis--forside c-flis--forside-lilac" href="/nb-NO/hjelp-og-kontakt/behandlingstid2/" aria-label="Sjekk hva som er behandlingstiden hvis du søker nå. ">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.MuiCardContent-root > div:nth-child(1)`
  - **HTML:** `<div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.MuiCardContent-root > div:nth-child(3)`
  - **HTML:** `<div><p class="MuiTypography-root MuiTypography-body-s css-1vnlz3b"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineAlways lk-link css-lcifyj" title="Les mer om informasjonskapsler" href="https://lanekassen…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

