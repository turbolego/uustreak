# WCAG Violations Report for Museene Arven AS

**Timestamp:** 2026-12-28T12:29:45.464Z
**URL:** [https://stiklestad.no/](https://stiklestad.no/)
**Total Violations:** 7

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#declineButton`
  - **HTML:** `<button tabindex="0" onclick="CookieInformation.declineAllCategories()" aria-label="Avvis alle" id="declineButton" class="coi-banner__decline" role="alert" aria-atomic="true" style="display: flex;">Avvis alle</button>`
  - **Failure summary:** Fix any of the following: ARIA role alert is not allowed for given element


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.coi-banner__policy`
  - **HTML:** `<a href="javascript:TogglePage(this, 'coiPage-3');" class="coi-banner__policy">Les mer om informasjonskapsler</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.41 (foreground color: #e28d1a, background color: #f6f6f6, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.coi-banner__google-privacy-policy`
  - **HTML:** `<a class="coi-banner__google-privacy-policy" aria-label="" href="https://business.safety.google/privacy/" target="_blank" rel="noopener noreferrer">Googles retningslinjer for personvern</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.41 (foreground color: #e28d1a, background color: #f6f6f6, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#coiPage-1 > .coi-banner__footer > .coi-banner__branding > .coi-external-link[href$="cookieinformation.com/"][target="_blank"]`
  - **HTML:** `<a class="coi-external-link" href="https://cookieinformation.com/" target="_blank">Cookie Information</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.41 (foreground color: #e28d1a, background color: #f6f6f6, font size: 7.1pt (9.45px), font weight: normal). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.fl-node-i2qak3cu9v4t > h5`
  - **HTML:** `<h5>Vi bygger</h5>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `#chattrick-container, button[aria-label="Open Chat"]`
  - **HTML:** `<button aria-label="Open Chat" aria-hidden="false" tabindex="0" style="background-color: va...">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#coiOverlay`
  - **HTML:** `<div id="coiOverlay" role="banner" aria-hidden="false" style="display: flex;">`
  - **Failure summary:** Fix any of the following: Document has more than one banner landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#coiOverlay`
  - **HTML:** `<div id="coiOverlay" role="banner" aria-hidden="false" style="display: flex;">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `a[aria-label="Hopp til navigasjon"]`
  - **HTML:** `<a aria-label="Hopp til navigasjon" class="fl-screen-reader-text" href="#alpha-header-content-anchor">Hopp til navigasjon</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[aria-label="Hopp til innhold"]`
  - **HTML:** `<a aria-label="Hopp til innhold" class="fl-screen-reader-text" href="#fl-main-content">Hopp til innhold</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[aria-label="Hopp til bunnområde"]`
  - **HTML:** `<a aria-label="Hopp til bunnområde" class="fl-screen-reader-text" href="#alpha-footer-anchor">Hopp til bunnområde</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

