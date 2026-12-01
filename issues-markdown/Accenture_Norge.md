# WCAG Violations Report for Accenture Norge

**Timestamp:** 2026-12-01T14:35:00.541Z
**URL:** [https://www.accenture.com/en](https://www.accenture.com/en)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 2

#### Affected Elements:

- **Target:** `#pc-policy-text-link-1`
  - **HTML:** `<a href="https://www.accentur..." target="_blank" style="color: #004DFF;" aria-label="Read more about Acce..." id="pc-policy-text-link-..." data-cmp-clickable="" data-cmp-data-layer="{"pc-policy-text-lin...">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#pc-policy-text-link-2`
  - **HTML:** `<a href="https://www.accentur..." target="_blank" style="color: #004DFF;" aria-label="Read more about Acce..." id="pc-policy-text-link-..." data-cmp-clickable="" data-cmp-data-layer="{"pc-policy-text-lin...">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Embedded code from OneTrust
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#onetrust-banner-sdk`
  - **HTML:** `<div id="onetrust-banner-sdk" class="otFlat bottom ot-wo-title vertical-align-content" tabindex="0" aria-label="Privacy" aria-describedby="onetrust-policy-text">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

