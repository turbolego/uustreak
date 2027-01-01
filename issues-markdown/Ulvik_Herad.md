# WCAG Violations Report for Ulvik Herad

**Timestamp:** 2027-01-01T20:27:44.346Z
**URL:** [https://www.ulvik.kommune.no/](https://www.ulvik.kommune.no/)
**Total Violations:** 2

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- `img[alt="Ulvik kommune"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 9

#### Affected Elements:

- `.frontpage-banner`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_74 > .webPartTittel`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_74_WebpartId_74_txtSearch`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_75`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_131 > .webPartTittel`
- `.frontpage-middle`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl06_WebpartId_78 > .webPartTittel`
- `.container > ul`
- `.webPartBunnLink`
