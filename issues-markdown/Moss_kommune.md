# WCAG Violations Report for Moss kommune

**Timestamp:** 2027-01-02T05:33:09.074Z
**URL:** [https://www.moss.kommune.no/](https://www.moss.kommune.no/)
**Total Violations:** 3

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- `.default-logo--desktop > .logo[alt="Hovedportal"]`

### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 5

#### Affected Elements:

- `html`
- `iframe[title="Raffle launcher button"], html`
- `iframe[title="Raffle launcher"], html`
- `iframe[title="Raffle feedback"], html`
- `iframe[title="Raffle intro banner"], html`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 24

#### Affected Elements:

- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl01_WebpartId_232 > h2`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl01_WebpartId_232_WebpartId_232_txtSearch`
- `.icon-artboard-16.has-description.toplevel:nth-child(1)`
- `.icon-artboard-32.has-description.toplevel`
- `.icon-artboard-67.has-description.toplevel`
- `.icon-artboard-41`
- `.icon-artboard-59.has-description.toplevel`
- `.icon-artboard-49.has-description.toplevel`
- `.icon-artboard-28.has-description.toplevel`
- `.icon-artboard-44.has-description.toplevel`
- `.icon-artboard-74.has-description.toplevel:nth-child(9)`
- `.icon-artboard-38.has-description.toplevel`
- `.icon-artboard-55.has-description.toplevel`
- `.icon-artboard-16.has-description.toplevel:nth-child(12)`
- `#Sone5001`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl07_WebpartId_210 > h2`
- `div[data-id="9"] > .container.articles-in-category > ul`
- `div[data-id="9"] > .container.articles-in-category > .webPartBunnLink`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl07_WebpartId_461 > h2`
- `div[data-id="481"] > .container.articles-in-category > ul`
- `div[data-id="481"] > .container.articles-in-category > .webPartBunnLink`
- `.politic-field`
- `.project-field`
- `.container-floating-notifications`
