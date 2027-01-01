# WCAG Violations Report for Åsnes kommune

**Timestamp:** 2027-01-01T19:46:44.632Z
**URL:** [https://www.asnes.kommune.no/](https://www.asnes.kommune.no/)
**Total Violations:** 4

## Violation Details

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 3

#### Affected Elements:

- `#ctl00_ctl00_ctl00_innhold_ctl04_WebpartId_49 > h2`
- `#ctl00_ctl00_ctl00_innhold_ctl11_WebpartId_73 > h2`
- `#ctl00_ctl00_ctl00_innhold_ctl12_WebpartId_77 > h2`

### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `html`

### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `html`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 23

#### Affected Elements:

- `#ctl00_ctl00_ctl00_innhold_ctl03_WebpartId_41`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_82 > h2`
- `a[data-id="39"] > span > .text[role="heading"][aria-level="3"]`
- `a[data-id="40"] > span > .text[role="heading"][aria-level="3"]`
- `a[data-id="41"] > span > .text[role="heading"][aria-level="3"]`
- `a[data-id="42"] > span > .text[role="heading"][aria-level="3"]`
- `a[data-id="43"] > span > .text[role="heading"][aria-level="3"]`
- `a[data-id="44"] > span > .text[role="heading"][aria-level="3"]`
- `a[data-id="45"] > span > .text[role="heading"][aria-level="3"]`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_83`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84 > h2`
- `.container > ul > li:nth-child(1)`
- `li:nth-child(2) > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl02_hlLink`
- `li:nth-child(3) > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl03_hlLink`
- `li:nth-child(4) > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl04_hlLink`
- `li:nth-child(5) > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl05_hlLink`
- `.webPartBunnLink`
- `.bottom-boxes`
- `.container-floating-notifications`
