# WCAG Violations Report for Setesdal interkommunalt politisk råd

**Timestamp:** 2027-01-02T08:48:44.342Z
**URL:** [https://www.setesdal.no/](https://www.setesdal.no/)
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

- **Target:** `#navigation`
  - **HTML:** `<nav id="navigation" class="main-navigation hover-underline-menu show-for-large" data-menu-underline-from-center="">`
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
  - **HTML:** `<html lang="no" xml:lang="no" data-whatinput="initial" data-whatintent="initial" class=" whatinput-types-initial">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `.text-left`
  - **HTML:** `<div class="cell text-left">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#footer > .grid-container:nth-child(1)`
  - **HTML:** `<div class="grid-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.grid-container:nth-child(2)`
  - **HTML:** `<div class="grid-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.cookietext`
  - **HTML:** `<div class="cookietext" style="font-size: 90%;margin-top: 5px;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

