# WCAG Violations Report for Sunnfjord kommune

**Timestamp:** 2027-01-01T20:24:01.864Z
**URL:** [https://www.sunnfjord.kommune.no/](https://www.sunnfjord.kommune.no/)
**Total Violations:** 2

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- `.default-logo--desktop > .logo[alt="Sunnfjord kommune"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 9

#### Affected Elements:

- `#ctl00_ctl00_ctl00_innhold_ctl06_WebpartId_672 > .webPartTittel`
- `#ctl00_ctl00_ctl00_innhold_ctl06_WebpartId_672_WebpartId_672_txtSearch`
- `#ctl00_ctl00_ctl00_innhold_ctl06_WebpartId_673`
- `#ctl00_ctl00_ctl00_innhold_ctl06_WebpartId_676`
- `.top-boxes`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_667 > .webPartTittel`
- `.container > ul`
- `.webPartBunnLink`
- `.bottom-boxes`
