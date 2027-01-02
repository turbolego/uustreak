# WCAG Violations Report for Deichman

**Timestamp:** 2027-01-02T08:52:38.496Z
**URL:** [https://deichman.no/](https://deichman.no/)
**Total Violations:** 4

## Violation Details

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.header__nav`
  - **HTML:** `<nav class="header__nav" data-cy="header-nav-items">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.block--top-6.block > .container--no-gutters.container > .container__inner > .billboard-mini > .grid > .large--two-thirds.grid__item > a[target=""][rel=""]`
  - **HTML:** `<a href="https://deichman.no/aktuelt/mest-lest-p%C3%A5-deichman-i-2026_6LqBI6k2Xr" target="" rel=""><div class="col-ok-3 billboard-mini__image" style="background-image:url('/api/images/resize/1440/tjenestekatalog/1797850521690794698a842103…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.block--bottom-8.block--top-8.block--responsive > .container--no-gutters.container > .container__inner > .billboard-mini > .grid > .large--two-thirds.grid__item > a[target=""][rel=""]`
  - **HTML:** `<a href="https://deichman.no/vi-tilbyr/press%20reader_49583625-0e3a-4510-9a3d-3e161adfa313" target="" rel=""><div class="col-ok-1 billboard-mini__image" style="background-image:url('/api/images/resize/1440/tjenestekatalog/17720317443544904…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.search__input`
  - **HTML:** `<input type="text" class="search__input" placeholder="Hva leter du etter?" aria-label="Hva leter du etter?" data-cy="header-search-input" value="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

