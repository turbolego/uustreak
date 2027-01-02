# WCAG Violations Report for Farsund kommune

**Timestamp:** 2027-01-02T05:18:16.718Z
**URL:** [https://www.farsund.kommune.no/](https://www.farsund.kommune.no/)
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

- **Target:** `img[alt="Farsund kommune"]`
  - **HTML:** `<img alt="Farsund kommune" src="/handlers/bv.ashx/i4fa85c78-68bf-408a-9d41-da65cd5da78d/farsund-kommune_byvaepen.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

