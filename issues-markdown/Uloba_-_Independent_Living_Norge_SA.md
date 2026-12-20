# WCAG Violations Report for Uloba - Independent Living Norge SA

**Timestamp:** 2026-12-20T04:56:25.620Z
**URL:** [https://www.uloba.no/](https://www.uloba.no/)
**Total Violations:** 3

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 3

#### Affected Elements:

- **Target:** `#splide01-slide01`
  - **HTML:** `<li class="splide__slide is-active is-visible" id="splide01-slide01" role="group" aria-roledescription="slide" aria-label="1 of 7" style="margin-right: var(--spacing-md);">`
  - **Failure summary:** Fix any of the following: ARIA role group is not allowed for given element

- **Target:** `#splide01-slide02`
  - **HTML:** `<li class="splide__slide is-visible is-next" id="splide01-slide02" role="group" aria-roledescription="slide" aria-label="2 of 7" style="margin-right: var(--spacing-md);">`
  - **Failure summary:** Fix any of the following: ARIA role group is not allowed for given element

- **Target:** `#splide01-slide03`
  - **HTML:** `<li class="splide__slide is-visible" id="splide01-slide03" role="group" aria-roledescription="slide" aria-label="3 of 7" style="margin-right: var(--spacing-md);">`
  - **Failure summary:** Fix any of the following: ARIA role group is not allowed for given element


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#site-header-nav`
  - **HTML:** `<nav id="site-header-nav" class="site-header-nav" aria-label="Toppmeny"> <ul id="menu-header" class="site-header-nav-menu"><li id="menu-item-12933" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-12933"><a href="h…`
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
  - **HTML:** `<html lang="nb-NO">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

