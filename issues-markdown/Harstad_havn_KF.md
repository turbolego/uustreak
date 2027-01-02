# WCAG Violations Report for Harstad havn KF

**Timestamp:** 2027-01-02T05:21:16.429Z
**URL:** [https://harstadhavn.no/](https://harstadhavn.no/)
**Total Violations:** 3

## Violation Details

### Certain ARIA roles must contain particular children

- **Impact:** critical
- **Description:** Ensure elements with an ARIA role that require child roles contain them
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-required-children?application=playwright
- **Tags:** cat.aria, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 2

#### Affected Elements:

- `.elementor-element-a6439e5 > .elementor-widget-container > .elementor-loop-container.elementor-grid[role="list"]`
- `.elementor-element-f81a728 > .elementor-widget-container > .elementor-loop-container.elementor-grid[role="list"]`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 4

#### Affected Elements:

- `a[href$="harstadhavn.no"]`
- `.elementor-icon-wrapper > .elementor-icon`
- `.e-loop-item-118 > .elementor-element-c26795d.e-transform[data-id="c26795d"] > .e-con-inner > .elementor-element-cc0f4f5[data-id="cc0f4f5"][data-widget_type="image.default"] > a`
- `.e-loop-item-131 > .elementor-element-c26795d.e-transform[data-id="c26795d"] > .e-con-inner > .elementor-element-cc0f4f5[data-id="cc0f4f5"][data-widget_type="image.default"] > a`

### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `html`
