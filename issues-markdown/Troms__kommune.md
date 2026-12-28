# WCAG Violations Report for Tromsø kommune

**Timestamp:** 2026-12-28T09:10:13.726Z
**URL:** [https://www.tromso.kommune.no/](https://www.tromso.kommune.no/)
**Total Violations:** 2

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
  - **HTML:** `<li class="splide__slide is-active is-visible" id="splide01-slide01" role="tabpanel" aria-roledescription="slide" aria-label="1 of 10" style="width: calc(33.3333%);">`
  - **Failure summary:** Fix any of the following: ARIA role tabpanel is not allowed for given element

- **Target:** `#splide01-slide02`
  - **HTML:** `<li class="splide__slide is-visible is-next" id="splide01-slide02" role="tabpanel" aria-roledescription="slide" aria-label="2 of 10" style="width: calc(33.3333%);">`
  - **Failure summary:** Fix any of the following: ARIA role tabpanel is not allowed for given element

- **Target:** `#splide01-slide03`
  - **HTML:** `<li class="splide__slide is-visible" id="splide01-slide03" role="tabpanel" aria-roledescription="slide" aria-label="3 of 10" style="width: calc(33.3333%);">`
  - **Failure summary:** Fix any of the following: ARIA role tabpanel is not allowed for given element


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.icon > img`
  - **HTML:** `<img src="/themes/custom/tinden/images/icons/src/yellow-warning-icon.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

