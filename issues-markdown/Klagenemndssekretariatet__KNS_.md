# WCAG Violations Report for Klagenemndssekretariatet (KNS)

**Timestamp:** 2027-01-02T08:52:16.858Z
**URL:** [https://www.klagenemndssekretariatet.no/](https://www.klagenemndssekretariatet.no/)
**Total Violations:** 3

## Violation Details

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.main-nav`
  - **HTML:** `<nav class="main-nav navbar navbar-expand-md">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-NO" class=" js_active vc_desktop vc_transform vc_transform ">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.copyright`
  - **HTML:** `<div class="col-md-12 copyright"> <p>Alt innhold copyright Klagenemndssekretariatet. Utviklet av: <a href="https://mintmedia.no/" title="Utviklet av Mint Media AS" target="_blank">Mint Media AS</a></p> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

