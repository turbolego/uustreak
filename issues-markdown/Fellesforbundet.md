# WCAG Violations Report for Fellesforbundet

**Timestamp:** 2026-12-11T18:02:15.542Z
**URL:** [https://www.fellesforbundet.no/](https://www.fellesforbundet.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.wp-elements-19 > strong`
  - **HTML:** `<strong>Fellesforbundet mener</strong>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.06 (foreground color: #ffffff, background color: #98b4f4, font size: 13.5pt (18px), font weight: bold). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.wp-elements-27`
  - **HTML:** `<h4 class="wp-block-heading has-white-color has-text-color has-link-color has-small-title-font-size wp-elements-27">Kontakt oss</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-NO">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 7

#### Affected Elements:

- **Target:** `.text-col`
  - **HTML:** `<div class="wp-block-column text-col is-layout-flow wp-block-column-is-layout-flow">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `video`
  - **HTML:** `<video data-wp-init="callbacks.stopBackgr..." data-wp-interactive="core/cover" class="wp-block-cover__vide..." autoplay="" muted="" loop="" playsinline="" src="https://www.fellesfo..." data-object-fit="cover">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.wp-container-core-group-is-layout-2518a440`
  - **HTML:** `<div class="wp-block-group align..." style="margin-top:var(--wp-...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.max-1160`
  - **HTML:** `<div class="wp-block-group alignwide max-1160 has-global-padding is-layout-constrained wp-block-group-is-layout-constrained" style="margin-top:var(--wp--preset--spacing--80);margin-bottom:var(--wp--preset--spacing--80)">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.alignwide.wp-block-group-is-layout-constrained.has-global-padding:nth-child(4)`
  - **HTML:** `<div class="wp-block-group alignwide has-global-padding is-layout-constrained wp-block-group-is-layout-constrained" style="margin-top:var(--wp--preset--spacing--80);margin-bottom:var(--wp--preset--spacing--80)">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.alignwide.wp-block-group-is-layout-constrained.has-global-padding:nth-child(5)`
  - **HTML:** `<div class="wp-block-group alignwide has-global-padding is-layout-constrained wp-block-group-is-layout-constrained">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.wp-container-core-columns-is-layout-461897f4 > .wp-block-column.wp-block-column-is-layout-flow.is-layout-flow:nth-child(1)`
  - **HTML:** `<div class="wp-block-column is-layout-flow wp-block-column-is-layout-flow" style="flex-basis:60%">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

