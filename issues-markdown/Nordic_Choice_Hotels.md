# WCAG Violations Report for Nordic Choice Hotels

**Timestamp:** 2026-12-09T14:19:04.959Z
**URL:** [https://www.strawberry.no/](https://www.strawberry.no/)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 2

#### Affected Elements:

- **Target:** `button[aria-label="Velg datoer"]`
  - **HTML:** `<button aria-label="Velg datoer" aria-haspopup="dialog" aria-expanded="false" aria-controls="dialog-popup-Pstby:4..." type="button" class="d_flex ai_center gap...">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `button[aria-controls="dialog-popup-Pstby:4-4"]`
  - **HTML:** `<button aria-label="Åpen for et valgt an..." aria-haspopup="dialog" aria-expanded="false" aria-controls="dialog-popup-Pstby:4..." type="button" class="d_flex ai_center gap...">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#skip-to-main-content`
  - **HTML:** `<ul id="skip-to-main-content"><li><a aria-label="Åpne søkeruten" href="#home-search" tabindex="0" class="css-h6ga9v">Åpne søkeruten</a></li><li><a aria-label="Åpne hovedmenyen" href="#primary-logo" tabindex="0" class="css-1ahte1t">Åpne hov…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

