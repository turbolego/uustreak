# WCAG Violations Report for Harstad havn KF

**Timestamp:** 2026-12-28T08:12:41.524Z
**URL:** [https://harstadhavn.no/](https://harstadhavn.no/)
**Total Violations:** 3

## Violation Details

### Certain ARIA roles must contain particular children

- **Impact:** critical
- **Description:** Ensure elements with an ARIA role that require child roles contain them
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-required-children?application=playwright
- **Tags:** cat.aria, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.elementor-element-a6439e5 > .elementor-widget-container > .elementor-loop-container.elementor-grid[role="list"]`
  - **HTML:** `<div class="elementor-loop-container elementor-grid" role="list">`
  - **Failure summary:** Fix any of the following: Element has children which are not allowed: a, h2

- **Target:** `.elementor-element-f81a728 > .elementor-widget-container > .elementor-loop-container.elementor-grid[role="list"]`
  - **HTML:** `<div class="elementor-loop-container elementor-grid" role="list">`
  - **Failure summary:** Fix any of the following: Element has children which are not allowed: a


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `a[href$="harstadhavn.no"]`
  - **HTML:** `<a href="https://harstadhavn.no">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.elementor-icon-wrapper > .elementor-icon`
  - **HTML:** `<a class="elementor-icon" href="#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjU2NSIsInRvZ2dsZSI6ZmFsc2V9">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.e-loop-item-118 > .elementor-element-c26795d.e-transform[data-id="c26795d"] > .e-con-inner > .elementor-element-cc0f4f5[data-id="cc0f4f5"][data-widget_type="image.default"] > a`
  - **HTML:** `<a href="https://harstadhavn.no/aktuelt/ny-profil-gir-ny-retning/">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.e-loop-item-131 > .elementor-element-c26795d.e-transform[data-id="c26795d"] > .e-con-inner > .elementor-element-cc0f4f5[data-id="cc0f4f5"][data-widget_type="image.default"] > a`
  - **HTML:** `<a href="https://harstadhavn.no/aktuelt/harstad-havn-styrker-kontrollen/">`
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
  - **HTML:** `<html lang="nb-NO" class="">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

