# WCAG Violations Report for Randaberg kommune

**Timestamp:** 2026-12-22T08:41:17.158Z
**URL:** [https://randaberg.kommune.no/](https://randaberg.kommune.no/)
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

- **Target:** `.campaign__item[target="_blank"]`
  - **HTML:** `<a class="campaign__item" href="https://randaberg.friskus.com/events/3b4c129a-5d75-4aa6-a813-8d467dc6eb47" aria-label="Ordførerens nyttårsmottakelse (Åpner i nytt vindu)" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

