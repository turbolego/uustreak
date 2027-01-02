# WCAG Violations Report for Politidirektoratet

**Timestamp:** 2027-01-02T05:36:14.082Z
**URL:** [https://www.statensbarnehus.no/](https://www.statensbarnehus.no/)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.after\:absolute`
  - **HTML:** `<a aria-label="Les mer om Informasjon på ulike språk" class="group link-inline inline-flex items-center gap-1 group-hover:text-main-action-default focus-ring mt-2 after:absolute after:inset-0" href="/informasjon">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#skip-link`
  - **HTML:** `<a href="#main-content" class="print:hidden fixed top-4 left-4 translate-y-[-200%] focus:translate-y-0 z-9999 transition-transform bg-main-action-default text-main-action-contrast-default px-4 py-2 rounded-md font-medium no-underline" id="…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

