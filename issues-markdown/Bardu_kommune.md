# WCAG Violations Report for Bardu kommune

**Timestamp:** 2026-12-22T08:36:07.691Z
**URL:** [https://www.bardu.kommune.no/](https://www.bardu.kommune.no/)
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

- **Target:** `img[alt="Bardu kommune"]`
  - **HTML:** `<img alt="Bardu kommune" src="/handlers/bv.ashx/i9aba2132-48f4-4c11-b90f-b0c0498a7389/bardu-kommune-logo.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

