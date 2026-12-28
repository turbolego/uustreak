# WCAG Violations Report for Norsk senter for utvekslingssamarbeid (NOREC)

**Timestamp:** 2026-12-28T12:33:12.551Z
**URL:** [https://www.norec.no/](https://www.norec.no/)
**Total Violations:** 1

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 3

#### Affected Elements:

- **Target:** `a[aria-label="Fase 2"]`
  - **HTML:** `<a aria-label="Fase 2" class="group flex flex-col gap-size-2 rounded-[2px] px-size-6 pb-size-6 pt-size-6 bg-site-primary-light" href="/nb/meir-om-fase-2">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Fase to august"]`
  - **HTML:** `<a aria-label="Fase to august" class="group flex flex-col gap-size-2 rounded-[2px] px-size-6 pb-size-6 pt-size-6 bg-site-primary-light" href="/nb/meir-om-fase-2">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Fase 1"]`
  - **HTML:** `<a aria-label="Fase 1" class="group flex flex-col gap-size-2 rounded-[2px] px-size-6 pb-size-6 pt-size-6 bg-site-primary-light" href="/nb/meir-om-fase-1">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

