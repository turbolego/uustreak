# WCAG Violations Report for OBOS Eiendomsmeglere AS

**Timestamp:** 2026-12-12T16:37:36.726Z
**URL:** [https://www.obos.no/](https://www.obos.no/)
**Total Violations:** 1

## Violation Details

### ARIA hidden element must not be focusable or contain focusable elements

- **Impact:** serious
- **Description:** Ensure aria-hidden elements are not focusable nor contain focusable elements
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-hidden-focus?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-10.8.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.mt-4`
  - **HTML:** `<div class="mt-4 justify-end md:mt-6 flex justify-end gap-x-2" data-slot="carousel-controls" aria-hidden="true">`
  - **Failure summary:** Fix all of the following: Focusable content should be disabled, be removed from the DOM, or not be hidden with aria-hidden

