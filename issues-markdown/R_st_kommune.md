# WCAG Violations Report for Røst kommune

**Timestamp:** 2026-12-28T07:43:43.847Z
**URL:** [https://rost.kommune.no/](https://rost.kommune.no/)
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

- **Target:** `img[alt="Røst kommune"]`
  - **HTML:** `<img alt="Røst kommune" src="/handlers/bv.ashx/ic85e8b16-4429-48ce-8c8f-1fd61ff5854f/kommunevapen3.png">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

