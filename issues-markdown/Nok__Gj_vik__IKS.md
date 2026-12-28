# WCAG Violations Report for Nok. Gjøvik. IKS

**Timestamp:** 2026-12-28T10:01:31.284Z
**URL:** [https://noknorge.no/gjovik](https://noknorge.no/gjovik)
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

- **Target:** `#om-oss`
  - **HTML:** `<h3 id="om-oss">Om oss</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.max-sm\:hidden`
  - **HTML:** `<span class="body-sm max-sm:hidden">Nok. Gjøvik er en del av </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.body-sm-em`
  - **HTML:** `<a class="body-sm-em text-foreground underline" href="/">Nok. Norge</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

