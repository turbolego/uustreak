# WCAG Violations Report for S-nett AS

**Timestamp:** 2026-12-28T12:23:17.938Z
**URL:** [https://snett.no/](https://snett.no/)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 9

#### Affected Elements:

- **Target:** `.bot-cta > a[target="_blank"]`
  - **HTML:** `<a aria-label="Gå til https://snett.no/strombruddskart" href="https://snett.no/strombruddskart" target="_blank"> Les mer </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.header-btn:nth-child(4)`
  - **HTML:** `<a aria-label="https://esmart24web.no/snett/ISTouch/Login?ReturnURL=Home%2FIndex&queryString=" href="https://esmart24web.no/snett/ISTouch/Login?ReturnURL=Home%2FIndex&queryString=" class="header-btn ">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.bot-cta.home-entry > a[href$="norgespris"]`
  - **HTML:** `<a aria-label="Gå til https://snett.no/norgespris" href="https://snett.no/norgespris"> Les mer </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#module-2 > .wrapper > ._w > ._m5.mid > .bot-cta.home-entry > a`
  - **HTML:** `<a aria-label="Gå til https://snett.no/nye-nettleiepriser-fra-1-januar-2027" href="https://snett.no/nye-nettleiepriser-fra-1-januar-2027"> Les om de nye prisene </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#module-3 > .wrapper > ._w > ._m5.mid > .bot-cta.home-entry > a`
  - **HTML:** `<a aria-label="Gå til https://snett.no/foresporsel-om-tilknytning" href="https://snett.no/foresporsel-om-tilknytning"> Les mer om tilknytning </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.arrow-link-external.bot-cta.home-entry > a`
  - **HTML:** `<a aria-label="Gå til https://esmart24web.no/snett/ISTouch/Login?ReturnURL=Home%2FIndex&queryString=" href="https://esmart24web.no/snett/ISTouch/Login?ReturnURL=Home%2FIndex&queryString=">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(1) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://snett.no/artikkel/norgespris-i-2027-du-ma-bestille-pa-nytt" href="https://snett.no/artikkel/norgespris-i-2027-du-ma-bestille-pa-nytt" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(2) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://snett.no/artikkel/egenberedskapsuka-2026-er-du-forberedt-pa-a-klare-deg-i-en-uke" href="https://snett.no/artikkel/egenberedskapsuka-2026-er-du-forberedt-pa-a-klare-deg-i-en-uke" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(3) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://snett.no/artikkel/norgespris" href="https://snett.no/artikkel/norgespris" class="article-card-in">`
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

