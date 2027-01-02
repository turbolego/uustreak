# WCAG Violations Report for Glåmdal brannvesen IKS

**Timestamp:** 2027-01-02T08:58:30.228Z
**URL:** [https://gbi.no/](https://gbi.no/)
**Total Violations:** 2

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.elementor-element-ec1b1dd > h4`
  - **HTML:** `<h4 class="elementor-heading-title elementor-size-default"><a href="tel:41796110">417 96 110</a></h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.elementor-element-b344e08 > a[href$="gbi.no"]`
  - **HTML:** `<a href="https://gbi.no"> <img fetchpriority="high" alt="" class="attachment-large size-large wp-image-1510" height="181" src="https://gbi.no/wp-content/uploads/2026/01/imgi_1_logo.webp" width="150"> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#searchBtn > .elementor-button.elementor-button-link[href="#"]`
  - **HTML:** `<a class="elementor-button elementor-button-link elementor-size-sm" href="#">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.elementor-icon[href="tel:41796110"][target="_blank"]`
  - **HTML:** `<a class="elementor-icon" href="tel:41796110" target="_blank">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

