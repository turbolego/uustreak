# WCAG Violations Report for Indre østfold kommune

**Timestamp:** 2026-12-10T13:36:31.708Z
**URL:** [https://www.io.kommune.no/](https://www.io.kommune.no/)
**Total Violations:** 3

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.area-message-list-item__title > h3`

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- `img[alt="Indre Østfold kommune"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 9

#### Affected Elements:

- `.alert-box`
- `#ctl00_ctl00_ctl00_innhold_ctl07_WebpartId_42_WebpartId_42_txtSearch`
- `.top-boxes-upper`
- `.top-boxes-middle`
- `.top-boxes-lower`
- `.middle-boxes`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_51 > .webPartTittel`
- `.container > ul`
- `.webPartBunnLink`
