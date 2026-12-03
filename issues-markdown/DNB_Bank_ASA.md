# WCAG Violations Report for DNB Bank ASA

**Timestamp:** 2026-12-03T00:21:24.388Z
**URL:** [https://www.dnb.no/](https://www.dnb.no/)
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

- **Target:** `#menu-button`
  - **HTML:** `<button class="dnb-button dnb-button--tertiary dnb-button--icon-position-top dnb-button--icon-size-medium dnb-button--has-text dnb-button--has-icon" id="menu-button" type="button" aria-label="Åpne menyen" aria-controls="navigation" aria-ex…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#skip-link`
  - **HTML:** `<a class="dnb-skip-link" id="skip-link" href="#main-content">Hopp til hovedinnhold</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

