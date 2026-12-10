# WCAG Violations Report for Kristiansand kommune

**Timestamp:** 2026-12-10T13:36:47.331Z
**URL:** [https://www.kristiansand.kommune.no/](https://www.kristiansand.kommune.no/)
**Total Violations:** 3

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `#main-menu-trigger-btn`
  - **HTML:** `<button class="site-header__button site-header__button--burger" id="main-menu-trigger-btn" type="button" data-js="mainNavToggle" aria-label="Hovedmeny">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html class="no-js hydrated" lang="no" version="2025">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `.cookie-content > h3`
  - **HTML:** `<h3>Vi bruker informasjonskapsler</h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.cookie-content > p`
  - **HTML:** `<p>Vi bruker nødvendige informasjonskapsler for at nettstedet skal fungere optimalt. Med ditt samtykke bruker vi også informasjonskapsler for analyse og for å forbedre brukeropplevelsen.</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.cookie-options`
  - **HTML:** `<div class="cookie-options">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.learn-more`
  - **HTML:** `<a href="https://www.kristiansand.kommune.no/personvern" target="_blank" class="learn-more">Les mer</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

