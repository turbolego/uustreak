# WCAG Violations Report for Medietilsynet

**Timestamp:** 2027-01-02T05:29:53.735Z
**URL:** [https://www.medietilsynet.no/](https://www.medietilsynet.no/)
**Total Violations:** 6

## Violation Details

### Elements must only use permitted ARIA attributes

- **Impact:** serious
- **Description:** Ensure ARIA attributes are not prohibited for an element's role
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 8

#### Affected Elements:

- **Target:** `.coi-consent-banner__category-container:nth-child(1) > .coi-consent-banner__name-container > label > .ci-arrow[aria-label="navigation arrow"]`
  - **HTML:** `<div aria-label="navigation arrow" class="ci-arrow"></div>`
  - **Failure summary:** Fix all of the following: aria-label attribute cannot be used on "div" elements with no valid role attribute.

- **Target:** `.coi-consent-banner__category-container:nth-child(2) > .coi-consent-banner__name-container > label > .ci-arrow[aria-label="navigation arrow"]`
  - **HTML:** `<div aria-label="navigation arrow" class="ci-arrow"></div>`
  - **Failure summary:** Fix all of the following: aria-label attribute cannot be used on "div" elements with no valid role attribute.

- **Target:** `div[aria-label="toggle-for-Funksjonelle"]`
  - **HTML:** `<div aria-label="toggle-for-Funksjonelle" class="checkbox-toggle"></div>`
  - **Failure summary:** Fix all of the following: aria-label attribute cannot be used on "div" elements with no valid role attribute.

- **Target:** `.coi-consent-banner__category-container:nth-child(3) > .coi-consent-banner__name-container > label > .ci-arrow[aria-label="navigation arrow"]`
  - **HTML:** `<div aria-label="navigation arrow" class="ci-arrow"></div>`
  - **Failure summary:** Fix all of the following: aria-label attribute cannot be used on "div" elements with no valid role attribute.

- **Target:** `div[aria-label="toggle-for-Statistiske"]`
  - **HTML:** `<div aria-label="toggle-for-Statistiske" class="checkbox-toggle"></div>`
  - **Failure summary:** Fix all of the following: aria-label attribute cannot be used on "div" elements with no valid role attribute.

- **Target:** `.coi-consent-banner__category-container:nth-child(4) > .coi-consent-banner__name-container > label > .ci-arrow[aria-label="navigation arrow"]`
  - **HTML:** `<div aria-label="navigation arrow" class="ci-arrow"></div>`
  - **Failure summary:** Fix all of the following: aria-label attribute cannot be used on "div" elements with no valid role attribute.

- **Target:** `div[aria-label="toggle-for-Markedsføring"]`
  - **HTML:** `<div aria-label="toggle-for-Markedsføring" class="checkbox-toggle"></div>`
  - **Failure summary:** Fix all of the following: aria-label attribute cannot be used on "div" elements with no valid role attribute.

- **Target:** `.coi-consent-banner__category-container:nth-child(5) > .coi-consent-banner__name-container > label > .ci-arrow[aria-label="navigation arrow"]`
  - **HTML:** `<div aria-label="navigation arrow" class="ci-arrow"></div>`
  - **Failure summary:** Fix all of the following: aria-label attribute cannot be used on "div" elements with no valid role attribute.


### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Source:** Embedded code from stats.userneeds.com
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#userneeds-unc`
  - **HTML:** `<iframe id="userneeds-unc" src="https://stats.userneeds.com/c?v=eyJza2lwX3JlZyI6dHJ1ZX0=" style="width: 1px; height: 0px; position: absolute; border: 0px; top: 0px; left: -9999em;"></iframe>`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.countdown-card`
  - **HTML:** `<a class="countdown-card" href="https://www.medietilsynet.no/fakta/rapporter/barn-og-medier/2026/roblox-under-radaren/" aria-label="Les heile undersøkinga her">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#CI-consent-popup`
  - **HTML:** `<div id="CI-consent-popup" role="banner" aria-describedby="coiBannerHeadline" aria-labelledby="coi-banner-wrapper_label" lang="nb" dir="ltr" aria-hidden="false" style="display: block; left: 0px;">`
  - **Failure summary:** Fix any of the following: Document has more than one banner landmark


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `a[href=""]`
  - **HTML:** `<a target="_blank" href=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="no" class="noScroll">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `#userneeds-unc, html`
  - **HTML:** `<html dir="ltr" lang="nb" subframe="">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

