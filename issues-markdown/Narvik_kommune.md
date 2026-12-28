# WCAG Violations Report for Narvik kommune

**Timestamp:** 2026-12-28T12:30:00.847Z
**URL:** [https://www.narvik.kommune.no/](https://www.narvik.kommune.no/)
**Total Violations:** 2

## Violation Details

### ARIA hidden element must not be focusable or contain focusable elements

- **Impact:** serious
- **Description:** Ensure aria-hidden elements are not focusable nor contain focusable elements
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-hidden-focus?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-10.8.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#slick-slide00`
  - **HTML:** `<div class="il-carousel__item slick-slide" data-slick-index="0" aria-hidden="true" tabindex="0" role="tabpanel" id="slick-slide00" aria-describedby="slick-slide-control00">`
  - **Failure summary:** Fix all of the following: Focusable content should have tabindex="-1", be removed from the DOM, or not be hidden with aria-hidden


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `img[alt="Narvik kommune"]`
  - **HTML:** `<img alt="Narvik kommune" src="/handlers/bv.ashx/if1a2a44c-48bc-4c8f-92a1-3725423ab847/80a86narvik_logo.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

