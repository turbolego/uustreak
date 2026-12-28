# WCAG Violations Report for Norges teknisk-naturvitenskapelige universitet (NTNU)

**Timestamp:** 2026-12-28T07:52:02.994Z
**URL:** [https://www.ntnu.no/](https://www.ntnu.no/)
**Total Violations:** 5

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 2

#### Affected Elements:

- **Target:** `#navigationCollapse`
  - **HTML:** `<div aria-expanded="false" class="collapse navbar-collapse" id="navigationCollapse">`
  - **Failure summary:** Fix all of the following: ARIA attribute is not allowed: aria-expanded="false"

- **Target:** `#searchCollapse`
  - **HTML:** `<div aria-expanded="false" class="collapse navbar-collapse justify-content-end" id="searchCollapse">`
  - **Failure summary:** Fix all of the following: ARIA attribute is not allowed: aria-expanded="false"


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#header_logo`
  - **HTML:** `<img id="header_logo" alt="NTNU Hjemmeside" width="120px" src="https://www.ntnu.no/o/ntnu-theme/images/ntnu-logo-web-v1.svg" height="23px">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `#brlv_quickAccessNav`
  - **HTML:** `<nav class="quick-access-nav" id="brlv_quickAccessNav"> <h1 class="hide-accessible">Navigasjon</h1> <ul> <li><a href="#main-content">Hopp til innhold</a></li> </ul> </nav>`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

- **Target:** `.navbar-form.my-2.my-md-0:nth-child(1)`
  - **HTML:** `<div class="justify-content-end navbar-form my-2 my-md-0" role="search"> </div>`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.horizontal-list`
  - **HTML:** `<ul class="horizontal-list">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#content > h1`
  - **HTML:** `<h1 class="sr-only">NTNU: Norges teknisk-naturvitenskapelige universitet</h1>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

