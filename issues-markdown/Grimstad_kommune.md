# WCAG Violations Report for Grimstad kommune

**Timestamp:** 2026-12-28T08:10:36.196Z
**URL:** [https://www.grimstad.kommune.no/](https://www.grimstad.kommune.no/)
**Total Violations:** 1

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `img[alt="Grimstad kommune"]`
  - **HTML:** `<img alt="Grimstad kommune" src="/handlers/bv.ashx/ia2b5ca87-5e1e-483b-b914-566d7e19d238/b39f3grimstad_kommunelogo-1.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

