# WCAG Violations Report for Gausdal kommune

**Timestamp:** 2026-12-28T08:09:09.060Z
**URL:** [https://gausdal.kommune.no/](https://gausdal.kommune.no/)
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

- **Target:** `img[alt="Gausdal kommune"]`
  - **HTML:** `<img alt="Gausdal kommune" src="/handlers/bv.ashx/id43b184b-09c8-49ba-bc44-56d8565c166d/f4005logo-black.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

