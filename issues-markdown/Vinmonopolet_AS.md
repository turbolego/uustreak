# WCAG Violations Report for Vinmonopolet AS

**Timestamp:** 2026-12-06T05:49:46.748Z
**URL:** [https://www.vinmonopolet.no/](https://www.vinmonopolet.no/)
**Total Violations:** 1

## Violation Details

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `img[sizes="auto"]`
  - **HTML:** `<img srcset="https://cdn.sanity.i..." sizes="auto" loading="lazy">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

