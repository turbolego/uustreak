# WCAG Violations Report for Rennebu kommune

**Timestamp:** 2026-12-28T07:42:57.475Z
**URL:** [https://rennebu.kommune.no/](https://rennebu.kommune.no/)
**Total Violations:** 2

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `h4`
  - **HTML:** `<h4>Besøksadresse</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.campaign__item[target="_blank"]`
  - **HTML:** `<a class="campaign__item" href="https://www.rennebu.kommune.no/nav/samfunnssikkerhet_og_beredskap" aria-label="Beredskap i Rennebu (Åpner i nytt vindu)" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

