# WCAG Violations Report for Statens Sivilrettsforvaltning

**Timestamp:** 2027-01-02T05:42:51.030Z
**URL:** [https://www.sivilrett.no/](https://www.sivilrett.no/)
**Total Violations:** 1

## Violation Details

### <svg> elements with an img or image role must have alternative text

- **Impact:** serious
- **Description:** Ensure <svg> elements with an img, image, graphics-document or graphics-symbol role have accessible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `#footer-logo > svg[role="img"][viewBox="0 0 1018 202"][classes=""]`
  - **HTML:** `<svg classes="" role="img" width="100%" height="100%" viewBox="0 0 1018 202" fill="none" xmlns="http://www.w3.org/2000/svg">`
  - **Failure summary:** Fix any of the following: Element has no child that is a title aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element ha…

