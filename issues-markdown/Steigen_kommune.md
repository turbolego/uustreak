# WCAG Violations Report for Steigen kommune

**Timestamp:** 2027-01-02T08:51:15.960Z
**URL:** [https://www.steigen.kommune.no/](https://www.steigen.kommune.no/)
**Total Violations:** 2

## Violation Details

### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Source:** Embedded code from steigen.foreningsportal.no
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.client-content-widget > iframe`
  - **HTML:** `<iframe src="https://steigen.foreningsportal.no/kalender/iframe?Top=8" style="width:100%; height:950px; border:none; overflow:hidden;"></iframe>`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `img[alt="Steigen kommune"]`
  - **HTML:** `<img alt="Steigen kommune" src="/handlers/bv.ashx/ib3023fb1-61fa-41dc-a53b-fecc78be652b/steigenlogo1.png">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

