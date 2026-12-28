# WCAG Violations Report for Sør-Øst 110 IKS

**Timestamp:** 2026-12-28T12:25:13.230Z
**URL:** [https://sorost110.no/](https://sorost110.no/)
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

- **Target:** `h3`
  - **HTML:** `<h3 class="wp-block-heading has-text-align-center"><strong>Servicetelefon 333 14 110</strong></h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#glt-translate-trigger`
  - **HTML:** `<div id="glt-translate-trigger"><span class="notranslate">Translate »</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

