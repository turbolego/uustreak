# WCAG Violations Report for Rendalen kommune

**Timestamp:** 2027-01-01T20:18:57.201Z
**URL:** [https://www.rendalen.kommune.no/](https://www.rendalen.kommune.no/)
**Total Violations:** 5

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 5

#### Affected Elements:

- `#main-menu-toggle > span`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_115_WebpartId_115_webPart_lnkSearch > span`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116_WebpartId_116_rptArtikler_ctl01_hlLink > .tittel`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116_WebpartId_116_rptArtikler_ctl02_hlLink > .tittel`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116_WebpartId_116_hlLinkAlle`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `h4`

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- `img[alt="Rendalen kommune"]`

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
- **Count:** 25

#### Affected Elements:

- `#ctl00_ctl00_ctl00_innhold_ctl11_WebpartId_48_WebpartId_48_txtSearch`
- `a[data-id="429"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="429"] > span > .description`
- `a[data-id="13"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="13"] > span > .description`
- `a[data-id="376"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="376"] > span > .description`
- `a[data-id="380"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="380"] > span > .description`
- `a[data-id="378"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="378"] > span > .description`
- `a[data-id="381"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="381"] > span > .description`
- `a[data-id="377"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="377"] > span > .description`
- `a[data-id="2293"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="2293"] > span > .description`
- `a[data-id="448"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="448"] > span > .description`
- `#Sone6000`
- `#Sone7000`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116 > .webPartTittel`
- `.container > ul`
- `.webPartBunnLink`
- `.container-floating-notifications`
