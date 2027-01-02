# WCAG Violations Report for Krisesenteret for Molde og Omegn IKS

**Timestamp:** 2027-01-02T08:55:13.256Z
**URL:** [https://www.krisesenteretmolde.no/](https://www.krisesenteretmolde.no/)
**Total Violations:** 3

## Violation Details

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 3

#### Affected Elements:

- **Target:** `.item:nth-child(2) > a > .tekst > h3:nth-child(3)`
  - **HTML:** `<h3>&nbsp;</h3>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.item:nth-child(3) > a > .tekst > h3:nth-child(3)`
  - **HTML:** `<h3>&nbsp;</h3>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.item:nth-child(4) > a > .tekst > h3:nth-child(3)`
  - **HTML:** `<h3>&nbsp;</h3>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 3

#### Affected Elements:

- **Target:** `.cc-link`
  - **HTML:** `<a aria-label="learn more about cookies" role="button" tabindex="0" class="cc-link" href="/personvern" target="_blank">Mer informasjon</a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.cc-btn`
  - **HTML:** `<a aria-label="dismiss cookie message" role="button" tabindex="0" class="cc-btn cc-dismiss">Godta</a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#chattrick-container, button[aria-label="Open Chat"]`
  - **HTML:** `<button aria-label="Open Chat" aria-hidden="false" tabindex="0" style="background-color: va...">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.skip-to-content:nth-child(1)`
  - **HTML:** `<div class="skip-to-content"> <a href="#forvalg">Gå til hovedinnhold</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.skip-to-content:nth-child(2)`
  - **HTML:** `<div class="skip-to-content"> <a href="/sitemap">Gå til nettstedskart</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

