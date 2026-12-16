# WCAG Violations Report for Sør-aurdal kommune

**Timestamp:** 2026-12-16T12:24:42.415Z
**URL:** [https://www.sor-aurdal.kommune.no/](https://www.sor-aurdal.kommune.no/)
**Total Violations:** 4

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- `img[alt="Sør-Aurdal kommune"]`

### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 1

#### Affected Elements:

- `iframe[data-load-src$="true"]`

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
- **Count:** 24

#### Affected Elements:

- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_41 > h2`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_41_WebpartId_41_txtSearch`
- `#Sone5001`
- `#middle-boxes`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_44 > h2`
- `.container > ul`
- `.container > .webPartBunnLink`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_45 > h2`
- `.event:nth-child(1) > .event-date`
- `.event:nth-child(1) > .event-text > h3`
- `.event:nth-child(1) > .event-text > .event-location`
- `.event:nth-child(2) > .event-date`
- `.event:nth-child(2) > .event-text > h3`
- `.event:nth-child(2) > .event-text > .event-location`
- `.event:nth-child(3) > .event-date`
- `.event:nth-child(3) > .event-text > h3`
- `.event:nth-child(3) > .event-text > .event-location`
- `.event:nth-child(4) > .event-date`
- `.event:nth-child(4) > .event-text > h3`
- `.event:nth-child(4) > .event-text > .event-location`
- `.calWPFooter`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_174 > h2`
- `.client-content-widget > p`
- `.container-floating-notifications`
