# WCAG Violations Report for Tolga kommune

**Timestamp:** 2027-01-02T05:48:02.156Z
**URL:** [https://www.tolga.kommune.no/](https://www.tolga.kommune.no/)
**Total Violations:** 4

## Violation Details

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_120 > .webPartInnhold > .il-heading.il-heading--h2:nth-child(1)`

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

- `.logo`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 22

#### Affected Elements:

- `#ctl00_ctl00_ctl00_innhold_ctl11_WebpartId_48_WebpartId_48_txtSearch`
- `a[data-id="6816"] > span > .text[role="heading"][aria-level="2"]`
- `a[href$="vidarheim.no/"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="13"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="13"] > span > .description`
- `a[data-id="22"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="22"] > span > .description`
- `a[data-id="20"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="20"] > span > .description`
- `a[data-id="24"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="24"] > span > .description`
- `a[data-id="285"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="644"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="745"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="920"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="2158"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="2832"] > span > .text[role="heading"][aria-level="2"]`
- `#Sone6000`
- `#Sone7000`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116 > .webPartTittel`
- `.container > ul`
- `.webPartBunnLink`
