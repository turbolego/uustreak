# WCAG Violations Report for Vågar Produkter AS

**Timestamp:** 2026-12-28T12:30:46.747Z
**URL:** [https://www.vagar-produkter.no/](https://www.vagar-produkter.no/)
**Total Violations:** 5

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 6

#### Affected Elements:

- **Target:** `#sm-17984610429063035-1`
  - **HTML:** `<a href="#" aria-label="åpne/lukke meny" class="elementor-item elementor-item-anchor has-submenu" role="link" id="sm-17984610429063035-1" aria-haspopup="true" aria-controls="sm-17984610429063035-2" aria-expanded="false">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#sm-17984610429063035-3`
  - **HTML:** `<a href="#" aria-label="åpne/lukke meny" class="elementor-item elementor-item-anchor has-submenu" role="link" id="sm-17984610429063035-3" aria-haspopup="true" aria-controls="sm-17984610429063035-4" aria-expanded="false">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#sm-17984610429063035-5`
  - **HTML:** `<a href="#" aria-label="åpne/lukke meny" class="elementor-item elementor-item-anchor has-submenu" role="link" id="sm-17984610429063035-5" aria-haspopup="true" aria-controls="sm-17984610429063035-6" aria-expanded="false">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#sm-17984610429063035-7`
  - **HTML:** `<a href="#" aria-label="åpne/lukke meny" class="elementor-item elementor-item-anchor has-submenu" role="link" id="sm-17984610429063035-7" aria-haspopup="true" aria-controls="sm-17984610429063035-8" aria-expanded="false">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#sm-17984610429063035-9`
  - **HTML:** `<a href="#" aria-label="åpne/lukke meny" class="elementor-item elementor-item-anchor has-submenu" role="link" id="sm-17984610429063035-9" aria-haspopup="true" aria-controls="sm-17984610429063035-10" aria-expanded="false">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href$="auroraborealis.no/"]`
  - **HTML:** `<a href="https://www.auroraborealis.no/" target="_blank" rel="noopener" aria-label="new tab" role="link">AuroraBorealis.no</a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Links must be distinguishable without relying on color

- **Impact:** serious
- **Description:** Ensure links are distinguished from surrounding text in a way that does not rely on color
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright
- **Tags:** cat.color, wcag2a, wcag141, TTv5, TT13.a, EN-301-549, EN-9.1.4.1, RGAAv4, RGAA-10.6.1
- **Count:** 1

#### Affected Elements:

- **Target:** `a[href$="auroraborealis.no/"]`
  - **HTML:** `<a href="https://www.auroraborealis.no/" target="_blank" rel="noopener" aria-label="new tab" role="link">AuroraBorealis.no</a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 2.33:1 with the surrounding text. (Minimum contrast is 3:1, link text: #0064de, surrounding text: #333333) The link has no styling (such as underline) to distinguish it …


### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.elementor-sticky--active > .elementor-container.elementor-column-gap-default > .elementor-col-66.elementor-element-01100aa[data-id="01100aa"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-ecc65fd.ecs-toggle-align-right.elementor-nav-menu--stretch`
  - **HTML:** `<div class="elementor-element el..." data-id="ecc65fd" data-element_type="widget" data-e-type="widget" data-settings="{"full_width":"stret..." role="button" data-widget_type="nav-menu.default">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.skip-link`
  - **HTML:** `<a class="skip-link screen-reader-text" href="#content" role="link">Skip to content</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks


### Elements should not have tabindex greater than zero

- **Impact:** serious
- **Description:** Ensure tabindex attribute values are not greater than 0
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/tabindex?application=playwright
- **Tags:** cat.keyboard, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#pojo-a11y-skip-content`
  - **HTML:** `<a id="pojo-a11y-skip-content" class="pojo-skip-link pojo-skip-content" tabindex="1" accesskey="s" href="#content" role="link">Hopp rett ned til innholdet</a>`
  - **Failure summary:** Fix any of the following: Element has a tabindex greater than 0

