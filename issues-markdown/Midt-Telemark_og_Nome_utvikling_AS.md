# WCAG Violations Report for Midt-Telemark og Nome utvikling AS

**Timestamp:** 2026-12-28T07:49:19.084Z
**URL:** [https://mtnu.no/](https://mtnu.no/)
**Total Violations:** 4

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#sm-17984441552494497-5`
  - **HTML:** `<a class="elementor-item has-submenu" id="sm-17984441552494497-5" aria-haspopup="true" aria-controls="sm-17984441552494497-6" aria-expanded="false">`
  - **Failure summary:** Fix all of the following: ARIA attribute is not allowed: aria-expanded="false"


### Certain ARIA roles must contain particular children

- **Impact:** critical
- **Description:** Ensure elements with an ARIA role that require child roles contain them
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-required-children?application=playwright
- **Tags:** cat.aria, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.elementor-element-685e6bb > .elementor-widget-container > .elementor-loop-container.elementor-grid[role="list"]`
  - **HTML:** `<div class="elementor-loop-container elementor-grid" role="list">`
  - **Failure summary:** Fix any of the following: Element has children which are not allowed: div[tabindex]

- **Target:** `.elementor-element-cc764e4 > .elementor-widget-container > .elementor-loop-container.elementor-grid[role="list"]`
  - **HTML:** `<div class="elementor-loop-container elementor-grid" role="list">`
  - **Failure summary:** Fix any of the following: Element has children which are not allowed: div[tabindex]

- **Target:** `.elementor-element-15d0fc6 > .elementor-widget-container > .elementor-loop-container.elementor-grid[role="list"]`
  - **HTML:** `<div class="elementor-loop-container elementor-grid" role="list">`
  - **Failure summary:** Fix any of the following: Element has children which are not allowed: div[tabindex]


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 6

#### Affected Elements:

- **Target:** `a[href$="kontakt"]`
  - **HTML:** `<a class="elementor-button elementor-button-link elementor-size-md" href="/kontakt" aria-label="Gå til side med kontaktinformasjon"> <span class="elementor-button-content-wrapper"> <span class="elementor-button-text">Kontakt oss</span> </s…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.e-loop-item-3935 > .elementor-element-5be5ab7.elementor-top-section[data-id="5be5ab7"] > .elementor-column-gap-default.elementor-container > .elementor-element-8dd02c9.elementor-col-100[data-id="8dd02c9"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-ac3fd2c.elementor-align-right[data-id="ac3fd2c"] > .elementor-size-sm.elementor-button[aria-label="Les videre om denne artikkelen"]`
  - **HTML:** `<a class="elementor-button elementor-button-link elementor-size-sm" href="https://mtnu.no/tilskudd-til-investeringer-i-enok-tiltak-for-bedrifter-i-nome/" aria-label="Les videre om denne artikkelen">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.e-loop-item-5421 > .elementor-element-5be5ab7.elementor-top-section[data-id="5be5ab7"] > .elementor-column-gap-default.elementor-container > .elementor-element-8dd02c9.elementor-col-100[data-id="8dd02c9"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-ac3fd2c.elementor-align-right[data-id="ac3fd2c"] > .elementor-size-sm.elementor-button[aria-label="Les videre om denne artikkelen"]`
  - **HTML:** `<a class="elementor-button elementor-button-link elementor-size-sm" href="https://mtnu.no/tilskudd-til-sirkulaer-utvikling-i-telemark/" aria-label="Les videre om denne artikkelen">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.e-loop-item-5436 > .elementor-element-5be5ab7.elementor-top-section[data-id="5be5ab7"] > .elementor-column-gap-default.elementor-container > .elementor-element-8dd02c9.elementor-col-100[data-id="8dd02c9"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-ac3fd2c.elementor-align-right[data-id="ac3fd2c"] > .elementor-size-sm.elementor-button[aria-label="Les videre om denne artikkelen"]`
  - **HTML:** `<a class="elementor-button elementor-button-link elementor-size-sm" href="https://mtnu.no/ungdomsloftet-og-tilskuddordninger-for-a-inkludere-i-arbeidslivet/" aria-label="Les videre om denne artikkelen">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.e-loop-item-5395 > .elementor-element-5be5ab7.elementor-top-section[data-id="5be5ab7"] > .elementor-column-gap-default.elementor-container > .elementor-element-8dd02c9.elementor-col-100[data-id="8dd02c9"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-ac3fd2c.elementor-align-right[data-id="ac3fd2c"] > .elementor-size-sm.elementor-button[aria-label="Les videre om denne artikkelen"]`
  - **HTML:** `<a class="elementor-button elementor-button-link elementor-size-sm" href="https://mtnu.no/mtnu-styrker-arbeidet-med-sentrumsutvikling/" aria-label="Les videre om denne artikkelen">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.elementor-size-md.elementor-button[target="_blank"]`
  - **HTML:** `<a class="elementor-button elementor-button-link elementor-size-md" href="https://outlook.office365.com/book/VeiledninghosMidtTelemarkogNomeUtviklingASMTNU@mtnu.onmicrosoft.com/" target="_blank" aria-label="Gå videre til side med kontaktin…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 8

#### Affected Elements:

- **Target:** `.elementor-element-a8a97c5 > .elementor-icon-wrapper > .elementor-icon[href$="starte-bedrift/"]`
  - **HTML:** `<a class="elementor-icon" href="/tjenester/starte-bedrift/"> <i aria-hidden="true" class="material-icons-outlined md-supervisor_account" data-md-icon="supervisor_account"></i> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.elementor-element-3e2fdcf > .elementor-icon-wrapper > .elementor-icon[href$="starte-bedrift/"]`
  - **HTML:** `<a class="elementor-icon" href="/tjenester/starte-bedrift/"> <i aria-hidden="true" class="material-icons-outlined md-arrow_forward" data-md-icon="arrow_forward"></i> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.elementor-element-3f11a94 > .elementor-icon-wrapper > .elementor-icon`
  - **HTML:** `<a class="elementor-icon" href="https://mtnu.no/tjenester/drive-og-utvikle-bedrift/"> <i aria-hidden="true" class="material-icons-outlined md-business_center" data-md-icon="business_center"></i> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.elementor-element-f3319f3 > .elementor-icon-wrapper > .elementor-icon`
  - **HTML:** `<a class="elementor-icon" href="https://mtnu.no/tjenester/drive-og-utvikle-bedrift/"> <i aria-hidden="true" class="material-icons-outlined md-arrow_forward" data-md-icon="arrow_forward"></i> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.elementor-element-32cff63 > .elementor-icon-wrapper > .elementor-icon[href$="prosjekter"]`
  - **HTML:** `<a class="elementor-icon" href="/prosjekter"> <i aria-hidden="true" class="material-icons-outlined md-co_present" data-md-icon="co_present"></i> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.elementor-element-c09ddd1 > .elementor-icon-wrapper > .elementor-icon[href$="prosjekter"]`
  - **HTML:** `<a class="elementor-icon" href="/prosjekter"> <i aria-hidden="true" class="material-icons-outlined md-arrow_forward" data-md-icon="arrow_forward"></i> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.elementor-element-7605926 > .elementor-icon-wrapper > .elementor-icon[href$="nettverk"]`
  - **HTML:** `<a class="elementor-icon" href="/tjenester/nettverk"> <i aria-hidden="true" class="material-icons-outlined md-emoji_people" data-md-icon="emoji_people"></i> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.elementor-element-1f9a336 > .elementor-icon-wrapper > .elementor-icon[href$="nettverk"]`
  - **HTML:** `<a class="elementor-icon" href="/tjenester/nettverk"> <i aria-hidden="true" class="material-icons-outlined md-arrow_forward" data-md-icon="arrow_forward"></i> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

