# WCAG Violations Report for Sigdal kommune

**Timestamp:** 2027-01-02T05:39:12.402Z
**URL:** [https://www.sigdal.kommune.no/](https://www.sigdal.kommune.no/)
**Total Violations:** 1

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 2

#### Affected Elements:

- **Target:** `.campaign__item[target="_blank"]:nth-child(2)`
  - **HTML:** `<a class="campaign__item" href="https://kongsbergregionen.no/informasjon-til-innbyggere-og-parorende/" aria-label="Mitt Aidn – digital kontakt med helsetjenesten (Åpner i nytt vindu)" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.campaign__item[target="_blank"]:nth-child(3)`
  - **HTML:** `<a class="campaign__item" href="https://sigdal.frivilligsentral.no/kalender" aria-label="Hva skjer? - Kalender (Åpner i nytt vindu)" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

