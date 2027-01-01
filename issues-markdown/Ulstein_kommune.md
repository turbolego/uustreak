# WCAG Violations Report for Ulstein kommune

**Timestamp:** 2027-01-01T20:26:56.528Z
**URL:** [https://www.ulstein.kommune.no/](https://www.ulstein.kommune.no/)
**Total Violations:** 5

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 8

#### Affected Elements:

- `#main-menu-toggle > span`
- `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_314_WebpartId_314_btnSearch`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_rptArtikler_ctl01_hlLink > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_rptArtikler_ctl02_hlLink > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_rptArtikler_ctl03_hlLink > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_rptArtikler_ctl04_hlLink > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_rptArtikler_ctl05_hlLink > .datoPublisert`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_hlLinkAlle`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `h3`

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- `img[alt="Ulstein kommune"]`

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

- `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_314_WebpartId_314_txtSearch`
- `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_315`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_320 > .webPartInnhold > .container.articles-in-category > ul`
- `#Sone5001`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323 > .webPartTittel`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323 > .webPartInnhold > .container.articles-in-category > ul`
- `.webPartBunnLink`
