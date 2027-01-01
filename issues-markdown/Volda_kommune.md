# WCAG Violations Report for Volda kommune

**Timestamp:** 2027-01-01T20:31:33.713Z
**URL:** [https://www.volda.kommune.no/](https://www.volda.kommune.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 7

#### Affected Elements:

- `#main-menu-toggle > span`
- `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_521_WebpartId_521_btnSearch`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_rptArtikler_ctl01_hlLink > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_rptArtikler_ctl04_hlLink > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_rptArtikler_ctl05_hlLink > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_rptArtikler_ctl06_hlLink > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_hlLinkAlle`

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- `img[alt="Volda kommune"]`

### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `html`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 7

#### Affected Elements:

- `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_521_WebpartId_521_txtSearch`
- `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_522`
- `#Sone5001`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527 > .webPartTittel`
- `.container.articles-in-category > ul`
- `.webPartBunnLink`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_7017 > .webPartTittel`
