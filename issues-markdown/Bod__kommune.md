# WCAG Violations Report for Bodø kommune

**Timestamp:** 2027-01-02T05:13:09.356Z
**URL:** [https://bodo.kommune.no/](https://bodo.kommune.no/)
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

- **Target:** `img[alt="Bodø kommune"]`
  - **HTML:** `<img alt="Bodø kommune" src="/handlers/bv.ashx/i85d35ad7-7c6a-464e-9886-3a4cde4abdde/8851casset-1.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

