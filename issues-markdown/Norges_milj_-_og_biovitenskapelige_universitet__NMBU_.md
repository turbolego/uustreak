# WCAG Violations Report for Norges miljø- og biovitenskapelige universitet (NMBU)

**Timestamp:** 2026-12-28T12:32:33.735Z
**URL:** [https://www.nmbu.no/](https://www.nmbu.no/)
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

- **Target:** `.wp-block-nmbu-section-header:nth-child(5) > .wp-block-nmbu-section-header-title > .js-section-header-title.font-size-h3`
  - **HTML:** `<h3 class="js-section-header-title font-size-h3">Studenthistorier</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.col-span-2`
  - **HTML:** `<div class="col-span-2">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

