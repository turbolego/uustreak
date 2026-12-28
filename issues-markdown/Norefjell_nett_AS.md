# WCAG Violations Report for Norefjell nett AS

**Timestamp:** 2026-12-28T07:51:38.065Z
**URL:** [https://norefjell-nett.no/](https://norefjell-nett.no/)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 6

#### Affected Elements:

- **Target:** `.header-btn:nth-child(4)`
  - **HTML:** `<a aria-label="https://esmart24web.no/Krodsherad/Touch/Login?ReturnURL=Home%2FIndex&enterpriseType=DI" href="https://esmart24web.no/Krodsherad/Touch/Login?ReturnURL=Home%2FIndex&enterpriseType=DI" class="header-btn ">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.bot-cta > a`
  - **HTML:** `<a aria-label="Gå til https://norefjell-nett.no/norgespris" href="https://norefjell-nett.no/norgespris"> Les mer </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(1) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://norefjell-nett.no/artikkel/norgespris-i-2027-du-ma-bestille-pa-nytt" href="https://norefjell-nett.no/artikkel/norgespris-i-2027-du-ma-bestille-pa-nytt" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(2) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://norefjell-nett.no/artikkel/egenberedskapsuka-2026-er-du-forberedt-pa-a-klare-deg-i-en-uke" href="https://norefjell-nett.no/artikkel/egenberedskapsuka-2026-er-du-forberedt-pa-a-klare-deg-i-en-uke" class="articl…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(3) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://norefjell-nett.no/artikkel/norgespris" href="https://norefjell-nett.no/artikkel/norgespris" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `._xl4.ql:nth-child(1) > a[target="_blank"]`
  - **HTML:** `<a aria-label="Gå til https://esmart24web.no/Krodsherad/Touch/Login?ReturnURL=Home%2FIndex&enterpriseType=DI" href="https://esmart24web.no/Krodsherad/Touch/Login?ReturnURL=Home%2FIndex&enterpriseType=DI" target="_blank">`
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

