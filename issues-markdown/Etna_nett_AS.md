# WCAG Violations Report for Etna nett AS

**Timestamp:** 2026-12-28T08:03:55.184Z
**URL:** [https://etna.no/](https://etna.no/)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 10

#### Affected Elements:

- **Target:** `.bot-cta > a[target="_blank"]`
  - **HTML:** `<a aria-label="Gå til https://quantinsight.net/outage/index.html#/7080005046404" href="https://quantinsight.net/outage/index.html#/7080005046404" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.header-btn:nth-child(4)`
  - **HTML:** `<a aria-label="https://esmart24web.no/Vokks/Touch/Login?ReturnURL=Home%2FIndex&enterpriseType=DI" href="https://esmart24web.no/Vokks/Touch/Login?ReturnURL=Home%2FIndex&enterpriseType=DI" class="header-btn ">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.arrow-link-external.home-entry.bot-cta > a`
  - **HTML:** `<a aria-label="Gå til https://etnanett.atlassian.net/servicedesk/customer/portal" href="https://etnanett.atlassian.net/servicedesk/customer/portal"> Logg inn på kundeportal </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.home-entry.bot-cta > a[href$="min-side"]`
  - **HTML:** `<a aria-label="Gå til https://etna.no/min-side" href="https://etna.no/min-side"> Logg inn på Min side </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.home-entry.bot-cta > a[href$="norgespris"]`
  - **HTML:** `<a aria-label="Gå til https://etna.no/norgespris" href="https://etna.no/norgespris"> Les mer </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(1) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://etna.no/artikkel/norgespris-i-2027-du-ma-bestille-pa-nytt" href="https://etna.no/artikkel/norgespris-i-2027-du-ma-bestille-pa-nytt" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(2) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://etna.no/artikkel/egenberedskapsuka-2026-er-du-forberedt-pa-a-klare-deg-i-en-uke" href="https://etna.no/artikkel/egenberedskapsuka-2026-er-du-forberedt-pa-a-klare-deg-i-en-uke" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(3) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://etna.no/artikkel/norgespris" href="https://etna.no/artikkel/norgespris" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `._xl4.ql:nth-child(1) > a[target="_blank"]`
  - **HTML:** `<a aria-label="Gå til https://www.facebook.com/Etna-Nett-100234918570512" href="https://www.facebook.com/Etna-Nett-100234918570512" target="_blank"> Facebook Etna Nett AS </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `._xl4.ql:nth-child(2) > a[target="_blank"]`
  - **HTML:** `<a aria-label="Gå til https://esmart24web.no/Vokks/Touch/Login?ReturnURL=Home%2FIndex&enterpriseType=DI" href="https://esmart24web.no/Vokks/Touch/Login?ReturnURL=Home%2FIndex&enterpriseType=DI" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `div[data-cm-view="default"] > .cm__content:nth-child(1)`
  - **HTML:** `<div class="cm__content "> <h3>Denne nettsiden benytter seg av tredjeparts cookies</h3> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-cm-view="default"] > .cm__content:nth-child(2)`
  - **HTML:** `<div class="cm__content " style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

