# WCAG Violations Report for Bjerkreim kommune

**Timestamp:** 2027-01-01T19:48:32.508Z
**URL:** [https://www.bjerkreim.kommune.no/](https://www.bjerkreim.kommune.no/)
**Total Violations:** 2

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- `.default-logo--desktop > img[alt="Bjerkreim kommune"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 12

#### Affected Elements:

- `a[data-id="18629"] > span > .text`
- `a[data-id="18630"] > span > .text`
- `a[data-id="18631"] > span > .text`
- `a[data-id="18632"] > span > .text`
- `a[data-id="18634"] > span > .text`
- `a[data-id="20187"] > span > .text`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_244 > .webPartInnhold > .vListe > .toplevel:nth-child(7)`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_244 > .webPartInnhold > .vListe > .toplevel:nth-child(8)`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_245`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_250 > .webPartTittel`
- `.container > ul`
- `.webPartBunnLink`
