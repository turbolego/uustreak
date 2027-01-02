# WCAG Violations Report for Stiftelsen museum Nord

**Timestamp:** 2027-01-02T08:51:41.414Z
**URL:** [https://www.museumnord.no/](https://www.museumnord.no/)
**Total Violations:** 5

## Violation Details

### ARIA attributes must conform to valid names

- **Impact:** critical
- **Description:** Ensure attributes that begin with aria- are valid ARIA attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 4

#### Affected Elements:

- **Target:** `a[title="Den norrøne pil og bue"]`
  - **HTML:** `<a href="https://www.museumnord.no/historier/den-norrone-pil-og-bue/" title="Den norrøne pil og bue" class="wp-block-button__link has-blue-primary-background-color" aria-link="Les mer om Den norrøne pil og bue">Les mer</a>`
  - **Failure summary:** Fix any of the following: Invalid ARIA attribute name: aria-link

- **Target:** `a[title="Fiske og sjøfangst i vikingtid"]`
  - **HTML:** `<a href="https://www.museumnord.no/historier/fiske-og-sjofangst/" title="Fiske og sjøfangst i vikingtid" class="wp-block-button__link has-blue-primary-background-color" aria-link="Les mer om Fiske og sjøfangst i vikingtid">Les mer</a>`
  - **Failure summary:** Fix any of the following: Invalid ARIA attribute name: aria-link

- **Target:** `a[title="Høvdinghuset"]`
  - **HTML:** `<a href="https://www.museumnord.no/utstilling/handverkere/" title="Høvdinghuset" class="wp-block-button__link has-blue-primary-background-color" aria-link="Les mer om Høvdinghuset">Les mer</a>`
  - **Failure summary:** Fix any of the following: Invalid ARIA attribute name: aria-link

- **Target:** `a[title="Måltider på vikingers vis"]`
  - **HTML:** `<a href="https://www.museumnord.no/utstilling/maltider-pa-vikingers-vis/" title="Måltider på vikingers vis" class="wp-block-button__link has-blue-primary-background-color" aria-link="Les mer om Måltider på vikingers vis">Les mer</a>`
  - **Failure summary:** Fix any of the following: Invalid ARIA attribute name: aria-link


### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#header-menu-toggle`
  - **HTML:** `<button class="menu-toggle" id="header-menu-toggle" aria-controls="primary-menu" aria-expanded="false"> <span class="hamburger"></span> </button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.white > .d-flex.align-items-center.w-75 > h5`
  - **HTML:** `<h5 class="mb-0">Utvalgte historier</h5>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.skip-link`
  - **HTML:** `<a class="skip-link screen-reader-text" href="#primary">Skip to content</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks


### [role="img"] and [role="image"] elements must have alternative text

- **Impact:** serious
- **Description:** Ensure [role="img"] and [role="image"] elements have alternative text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/role-img-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `div[aria-label=""]`
  - **HTML:** `<div class="block-16x9 card-img-top" style="background: url('https://www.museumnord.no/wp-content/uploads/2021/05/Meals-450x157.jpg') no-repeat center center; background-size: cover;" aria-label="" role="img"><div class="content"></div></d…`
  - **Failure summary:** Fix any of the following: aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element has no title attribute

