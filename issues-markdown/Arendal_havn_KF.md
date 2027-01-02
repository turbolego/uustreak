# WCAG Violations Report for Arendal havn KF

**Timestamp:** 2027-01-02T08:47:47.842Z
**URL:** [https://www.arendalhavn.no/](https://www.arendalhavn.no/)
**Total Violations:** 1

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `img[alt="Arendal Havn"]`
  - **HTML:** `<img alt="Arendal Havn" src="/handlers/bv.ashx/i65f0d4d7-c73b-4cdf-8195-562c6c86e0d8/e8182arendal_havn_logo_primar_bla.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

