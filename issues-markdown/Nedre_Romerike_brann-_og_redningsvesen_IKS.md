# WCAG Violations Report for Nedre Romerike brann- og redningsvesen IKS

**Timestamp:** 2027-01-02T09:03:41.200Z
**URL:** [https://nrbr.no/](https://nrbr.no/)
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

- **Target:** `.main-nav--main`
  - **HTML:** `<nav class="main-nav main-nav--main">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.pre-top__list--right`
  - **HTML:** `<ul class="pre-top__list pre-top__list--right">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

