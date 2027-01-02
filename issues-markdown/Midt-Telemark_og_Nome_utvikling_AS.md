# WCAG Violations Report for Midt-Telemark og Nome utvikling AS

**Timestamp:** 2027-01-02T05:32:19.767Z
**URL:** [https://mtnu.no/](https://mtnu.no/)
**Total Violations:** 4

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- `#sm-1798867932069204-5`

### Certain ARIA roles must contain particular children

- **Impact:** critical
- **Description:** Ensure elements with an ARIA role that require child roles contain them
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-required-children?application=playwright
- **Tags:** cat.aria, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 3

#### Affected Elements:

- `.elementor-element-685e6bb > .elementor-widget-container > .elementor-loop-container.elementor-grid[role="list"]`
- `.elementor-element-cc764e4 > .elementor-widget-container > .elementor-loop-container.elementor-grid[role="list"]`
- `.elementor-element-15d0fc6 > .elementor-widget-container > .elementor-loop-container.elementor-grid[role="list"]`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 6

#### Affected Elements:

- `a[href$="kontakt"]`
- `.e-loop-item-3935 > .elementor-element-5be5ab7.elementor-top-section[data-id="5be5ab7"] > .elementor-column-gap-default.elementor-container > .elementor-element-8dd02c9.elementor-col-100[data-id="8dd02c9"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-ac3fd2c.elementor-align-right[data-id="ac3fd2c"] > .elementor-size-sm.elementor-button[aria-label="Les videre om denne artikkelen"]`
- `.e-loop-item-5421 > .elementor-element-5be5ab7.elementor-top-section[data-id="5be5ab7"] > .elementor-column-gap-default.elementor-container > .elementor-element-8dd02c9.elementor-col-100[data-id="8dd02c9"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-ac3fd2c.elementor-align-right[data-id="ac3fd2c"] > .elementor-size-sm.elementor-button[aria-label="Les videre om denne artikkelen"]`
- `.e-loop-item-5436 > .elementor-element-5be5ab7.elementor-top-section[data-id="5be5ab7"] > .elementor-column-gap-default.elementor-container > .elementor-element-8dd02c9.elementor-col-100[data-id="8dd02c9"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-ac3fd2c.elementor-align-right[data-id="ac3fd2c"] > .elementor-size-sm.elementor-button[aria-label="Les videre om denne artikkelen"]`
- `.e-loop-item-5395 > .elementor-element-5be5ab7.elementor-top-section[data-id="5be5ab7"] > .elementor-column-gap-default.elementor-container > .elementor-element-8dd02c9.elementor-col-100[data-id="8dd02c9"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-ac3fd2c.elementor-align-right[data-id="ac3fd2c"] > .elementor-size-sm.elementor-button[aria-label="Les videre om denne artikkelen"]`
- `.elementor-size-md.elementor-button[target="_blank"]`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 8

#### Affected Elements:

- `.elementor-element-a8a97c5 > .elementor-icon-wrapper > .elementor-icon[href$="starte-bedrift/"]`
- `.elementor-element-3e2fdcf > .elementor-icon-wrapper > .elementor-icon[href$="starte-bedrift/"]`
- `.elementor-element-3f11a94 > .elementor-icon-wrapper > .elementor-icon`
- `.elementor-element-f3319f3 > .elementor-icon-wrapper > .elementor-icon`
- `.elementor-element-32cff63 > .elementor-icon-wrapper > .elementor-icon[href$="prosjekter"]`
- `.elementor-element-c09ddd1 > .elementor-icon-wrapper > .elementor-icon[href$="prosjekter"]`
- `.elementor-element-7605926 > .elementor-icon-wrapper > .elementor-icon[href$="nettverk"]`
- `.elementor-element-1f9a336 > .elementor-icon-wrapper > .elementor-icon[href$="nettverk"]`
