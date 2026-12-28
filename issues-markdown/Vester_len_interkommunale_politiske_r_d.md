# WCAG Violations Report for Vesterålen interkommunale politiske råd

**Timestamp:** 2026-12-28T12:31:27.217Z
**URL:** [https://vestreg.no/](https://vestreg.no/)
**Total Violations:** 1

## Violation Details

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.back-to-top-button`
  - **HTML:** `<button class="back-to-top-button js-back-to-top-button js-new-back-to-top-button" href="#header"> <span>Til toppen</span> </button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

