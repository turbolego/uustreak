# WCAG Violations Report for Indre Fosen kommune

**Timestamp:** 2026-12-28T07:44:07.957Z
**URL:** [https://www.indrefosen.kommune.no/](https://www.indrefosen.kommune.no/)
**Total Violations:** 2

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `img[alt="Indre Fosen kommune"]`
  - **HTML:** `<img alt="Indre Fosen kommune" src="/handlers/bv.ashx/ie76db73d-0643-47a9-98aa-bdbf528071f6/indre-fosen-logo-1.png">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.back-to-top-button-wrapper`
  - **HTML:** `<div class="back-to-top-button-wrapper"> <a class="back-to-top-button js-back-to-top-button" href="#header"> <span>Til toppen</span> </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

