# WCAG Violations Report for Atea Norge

**Timestamp:** 2026-12-28T07:51:20.973Z
**URL:** [https://www.atea.no/](https://www.atea.no/)
**Total Violations:** 4

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#menuTarget, input`
  - **HTML:** `<input _ngcontent-ng-c4183246691="" role="search" type="search" autocomplete="off" class="nav__search--input" name="q" placeholder="Søk">`
  - **Failure summary:** Fix any of the following: ARIA role search is not allowed for given element


### ARIA commands must have an accessible name

- **Impact:** serious
- **Description:** Ensure every ARIA button, link and menuitem has an accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-command-name?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#menuTarget, .nav__primary--icon`
  - **HTML:** `<span _ngcontent-ng-c4232304864="" role="button" tabindex="0" class="nav__primary--icon online ng-star-inserted">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Elements must only use permitted ARIA attributes

- **Impact:** serious
- **Description:** Ensure ARIA attributes are not prohibited for an element's role
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#widget2, #movie_player`
  - **HTML:** `<div class="html5-video-player y..." tabindex="" id="movie_player" data-version="/s/player/e03ac44d/p..." aria-label="YouTube-videospiller">`
  - **Failure summary:** Fix all of the following: aria-label attribute cannot be used on "div" elements with no valid role attribute.


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#menuTarget, .ad__skip`
  - **HTML:** `<nav class="ad__skip ng-tns-c1965232523-0 ng-star-inserted"><a class="ng-tns-c1965232523-0 ng-star-inserted" href="#skiptocontent">Hopp til innhold</a><!----><!----><!----></nav>`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

