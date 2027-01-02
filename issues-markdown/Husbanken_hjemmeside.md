# WCAG Violations Report for Husbanken hjemmeside

**Timestamp:** 2027-01-02T08:48:19.997Z
**URL:** [https://husbanken.no/person/](https://husbanken.no/person/)
**Total Violations:** 1

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.hdr-logo`
  - **HTML:** `<a class="hdr-logo" href="/" aria-label="Forside Husbanken.no">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

