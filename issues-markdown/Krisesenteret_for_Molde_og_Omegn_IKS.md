# WCAG Violations Report for Krisesenteret for Molde og Omegn IKS

**Timestamp:** 2027-01-01T20:06:00.323Z
**URL:** [https://www.krisesenteretmolde.no/](https://www.krisesenteretmolde.no/)
**Total Violations:** 3

## Violation Details

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 3

#### Affected Elements:

- `.item:nth-child(2) > a > .tekst > h3:nth-child(3)`
- `.item:nth-child(3) > a > .tekst > h3:nth-child(3)`
- `.item:nth-child(4) > a > .tekst > h3:nth-child(3)`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 3

#### Affected Elements:

- `.cc-link`
- `.cc-btn`
- `#chattrick-container,button[aria-label="Open Chat"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- `.skip-to-content:nth-child(1)`
- `.skip-to-content:nth-child(2)`
