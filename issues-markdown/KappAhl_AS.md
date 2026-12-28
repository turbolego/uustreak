# WCAG Violations Report for KappAhl AS

**Timestamp:** 2026-12-28T09:55:01.687Z
**URL:** [https://www.kappahl.com/no-NO/](https://www.kappahl.com/no-NO/)
**Total Violations:** 1

## Violation Details

### ARIA attributes must conform to valid values

- **Impact:** critical
- **Description:** Ensure all ARIA attributes have valid values
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr-value?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#flyout-menu-item-about-us-button`
  - **HTML:** `<button role="tab" id="flyout-menu-item-about-us-button" aria-controls="flyout-menu-item-about-us" aria-selected="true" tabindex="0" type="button" class="a3 a4 a5 a6 a7 a8 bg gd bc bd be bf p ge t bi u bk gf ai dj bn bo dk dl br bs ab bt b…`
  - **Failure summary:** Fix all of the following: Invalid ARIA attribute value: aria-controls="flyout-menu-item-about-us"

