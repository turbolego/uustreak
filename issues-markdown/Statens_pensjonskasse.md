# WCAG Violations Report for Statens pensjonskasse

**Timestamp:** 2026-12-28T12:25:39.283Z
**URL:** [https://www.spk.no/](https://www.spk.no/)
**Total Violations:** 1

## Violation Details

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.px-10`
  - **HTML:** `<div class="flex w-full items-center justify-between px-10 pt-10"><img src="https://www.spk.no/App/assets_v2/spk-logo-white-88638d75caf85052717f.png" alt="spk-logo" class="h-12 w-fit"></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.p-5`
  - **HTML:** `<div class="p-5 font-sourcesans text-xl md:p-10">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

