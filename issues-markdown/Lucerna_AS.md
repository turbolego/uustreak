# WCAG Violations Report for Lucerna AS

**Timestamp:** 2026-12-28T07:48:21.875Z
**URL:** [https://www.lucerna.no/](https://www.lucerna.no/)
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

- **Target:** `.home-entry.bot-cta > a[href$="priser"]`
  - **HTML:** `<a aria-label="Gå til https://www.lucerna.no/priser" href="https://www.lucerna.no/priser"> Les mer her </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#module-2 > .wrapper > ._w > ._m5.mid > .arrow-link-external.home-entry.bot-cta > a`
  - **HTML:** `<a aria-label="Gå til https://esmart24web.no/Lucerna/Touch" href="https://esmart24web.no/Lucerna/Touch"> Logg inn på Min Side </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href$="lucerna.minstrøm.com/"]`
  - **HTML:** `<a aria-label="Gå til https://lucerna.minstrøm.com/" href="https://lucerna.minstrøm.com/"> Åpne Min Strøm </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#module-5 > .wrapper > ._w > ._m5.mid > .home-entry.bot-cta > a`
  - **HTML:** `<a aria-label="Gå til https://www.lucerna.no/stromstotte" href="https://www.lucerna.no/stromstotte"> Regjeringens kompensasjonsordning for høye strømpriser </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(1) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://www.lucerna.no/nye-nettleiepriser-fra-1-januar-2027" href="https://www.lucerna.no/nye-nettleiepriser-fra-1-januar-2027" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(2) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://www.lucerna.no/elbilladere-i-fokus-hos-det-lokale-eltilsyn-dle" href="https://www.lucerna.no/elbilladere-i-fokus-hos-det-lokale-eltilsyn-dle" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(3) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://www.lucerna.no/elsikkerhet-i-desember" href="https://www.lucerna.no/elsikkerhet-i-desember" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `._xl4.ql:nth-child(2) > a`
  - **HTML:** `<a aria-label="Gå til https://www.lucerna.no/noytralitet" href="https://www.lucerna.no/noytralitet"> Nøytralitet </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `._xl4.ql:nth-child(3) > a`
  - **HTML:** `<a aria-label="Gå til https://www.lucerna.no/personvernerklaering" href="https://www.lucerna.no/personvernerklaering"> Personvernerklæring </a>`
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

