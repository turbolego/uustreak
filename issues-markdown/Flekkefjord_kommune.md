# WCAG Violations Report for Flekkefjord kommune

**Timestamp:** 2027-01-02T05:18:30.252Z
**URL:** [https://www.flekkefjord.kommune.no/](https://www.flekkefjord.kommune.no/)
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

- **Target:** `img[alt="Flekkefjord kommune"]`
  - **HTML:** `<img alt="Flekkefjord kommune" src="/handlers/bv.ashx/i5cc73ea1-c64b-4c59-bb55-99490569df3e/flekkefjord_logo_sort-1.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

