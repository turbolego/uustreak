# WCAG Violations Report for Kvam Herad

**Timestamp:** 2026-12-28T12:26:33.887Z
**URL:** [https://transponder.no/](https://transponder.no/)
**Total Violations:** 1

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.tj-calendar`
  - **HTML:** `<button class="tj-calendar" type="button" aria-label="Åpne julegaven fra Transponder" aria-expanded="false" aria-controls="tj-surprise">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

