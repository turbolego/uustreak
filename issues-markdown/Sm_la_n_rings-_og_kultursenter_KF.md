# WCAG Violations Report for Smøla nærings- og kultursenter KF

**Timestamp:** 2027-01-02T08:49:54.328Z
**URL:** [https://www.smola.kommune.no/organisasjon/smola-narings-og-kultursenter-kf/](https://www.smola.kommune.no/organisasjon/smola-narings-og-kultursenter-kf/)
**Total Violations:** 2

## Violation Details

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.breadcrumbs`
  - **HTML:** `<nav class="breadcrumbs">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.fantDuLabel`
  - **HTML:** `<span role="heading" aria-level="2" class="fantDuLabel il-feedback-form-heading">Fant du det du lette etter?</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

