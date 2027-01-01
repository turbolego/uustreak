# WCAG Violations Report for Folldal kommune

**Timestamp:** 2027-01-01T19:57:07.056Z
**URL:** [https://www.folldal.kommune.no/](https://www.folldal.kommune.no/)
**Total Violations:** 4

## Violation Details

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

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- `a[data-id="4160"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 20

#### Affected Elements:

- `#ctl00_ctl00_ctl00_innhold_ctl11_WebpartId_48_WebpartId_48_txtSearch`
- `a[data-id="5042"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="5043"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="331"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="326"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="326"] > span > .description`
- `a[data-id="13"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="13"] > span > .description`
- `a[data-id="327"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="328"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="329"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="24"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="330"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="5874"] > span > .text[role="heading"][aria-level="2"]`
- `a[data-id="1398"] > span > .text[role="heading"][aria-level="2"]`
- `#Sone6000`
- `#Sone7000`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116 > .webPartTittel`
- `.container > ul`
- `.webPartBunnLink`
