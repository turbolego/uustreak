# WCAG Violations Report for Nettselskapet AS

**Timestamp:** 2026-12-28T12:30:28.268Z
**URL:** [https://nettselskapet.as/](https://nettselskapet.as/)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 7

#### Affected Elements:

- **Target:** `.header-btn:nth-child(4)`
  - **HTML:** `<a aria-label="https://nettselskapet.as/driftsmeldinger" href="https://nettselskapet.as/driftsmeldinger" class="header-btn ">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#module-1 > .wrapper > ._w > ._m5.mid > .bot-cta.home-entry > a`
  - **HTML:** `<a aria-label="Gå til https://nettselskapet.as/nettselskapet-as-soker-energimontor-2" href="https://nettselskapet.as/nettselskapet-as-soker-energimontor-2">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#module-3 > .wrapper > ._w > ._m5.mid > .bot-cta.home-entry > a`
  - **HTML:** `<a aria-label="Gå til https://nettselskapet.as/norgespris" href="https://nettselskapet.as/norgespris"> Les mer </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.arrow-link-external.bot-cta.home-entry > a`
  - **HTML:** `<a aria-label="Gå til https://nettselskapet.atlassian.net/servicedesk/customer/user/login?destination=portals" href="https://nettselskapet.atlassian.net/servicedesk/customer/user/login?destination=portals">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(1) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://nettselskapet.as/ams-nettselskapet-bytter-ut-en-rekke-malere" href="https://nettselskapet.as/ams-nettselskapet-bytter-ut-en-rekke-malere" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(2) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://nettselskapet.as/nettleie-2024" href="https://nettselskapet.as/nettleie-2024" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(3) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://nettselskapet.as/ikke-skru-av-hovedsikringen-pa-hytta" href="https://nettselskapet.as/ikke-skru-av-hovedsikringen-pa-hytta" class="article-card-in">`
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

