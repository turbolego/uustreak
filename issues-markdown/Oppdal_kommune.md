# WCAG Violations Report for Oppdal kommune

**Timestamp:** 2027-01-02T09:08:42.300Z
**URL:** [https://www.oppdal.kommune.no/](https://www.oppdal.kommune.no/)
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

- **Target:** `img[alt="Oppdal kommune"]`
  - **HTML:** `<img alt="Oppdal kommune" src="/handlers/bv.ashx/i18f2ebae-8326-4499-bf0b-4ad8b7e40ff1/ed559kommunelogo-oppdal_tolinjer-1.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

