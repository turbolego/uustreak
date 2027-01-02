# WCAG Violations Report for Nasjonalt utviklingssenter for barn og unge AS

**Timestamp:** 2027-01-02T09:03:35.640Z
**URL:** [https://www.nubu.no/no](https://www.nubu.no/no)
**Total Violations:** 3

## Violation Details

### ARIA attributes must conform to valid values

- **Impact:** critical
- **Description:** Ensure all ARIA attributes have valid values
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr-value?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.gap-1\.5`
  - **HTML:** `<button type="button" aria-controls="Search" aria-label="Search" class="relative flex gap-1.5 items-center w-full py-0.5 cursor-pointer border-b-[3px] sm:border-b-4 transition-colors border-black/50 hover:border-black/70">`
  - **Failure summary:** Fix all of the following: Invalid ARIA attribute value: aria-controls="Search"


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.gap-1\.5`
  - **HTML:** `<button type="button" aria-controls="Search" aria-label="Search" class="relative flex gap-1.5 items-center w-full py-0.5 cursor-pointer border-b-[3px] sm:border-b-4 transition-colors border-black/50 hover:border-black/70">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.min-h-screen > .md\:py-14.py-10.xl\:py-20`
  - **HTML:** `<section class="mx-auto w-full py-10 md:py-14 xl:py-20">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

