# WCAG Violations Report for Hammerfest parkering KF

**Timestamp:** 2026-12-28T08:12:26.031Z
**URL:** [https://hammerfestparkering.no/](https://hammerfestparkering.no/)
**Total Violations:** 6

## Violation Details

### Certain ARIA roles must contain particular children

- **Impact:** critical
- **Description:** Ensure elements with an ARIA role that require child roles contain them
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-required-children?application=playwright
- **Tags:** cat.aria, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.elementor-loop-container`
  - **HTML:** `<div class="elementor-loop-container elementor-grid" role="list">`
  - **Failure summary:** Fix any of the following: Element has children which are not allowed: a


### Banner landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the banner landmark is at top level
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-banner-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.elementor-element-1d7f746`
  - **HTML:** `<header class="elementor-element elementor-element-1d7f746 e-flex e-con-boxed e-con e-parent e-lazyloaded" data-id="1d7f746" data-element_type="container" data-e-type="container" data-settings="{"background_background":"classic"}">`
  - **Failure summary:** Fix any of the following: The banner landmark is contained in another landmark.


### Contentinfo landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the contentinfo landmark is at top level
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-contentinfo-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.elementor-element-e00c744`
  - **HTML:** `<footer class="elementor-element elementor-element-e00c744 e-flex e-con-boxed e-con e-parent" data-id="e00c744" data-element_type="container" data-e-type="container" data-settings="{"background_background":"classic"}">`
  - **Failure summary:** Fix any of the following: The contentinfo landmark is contained in another landmark.


### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.elementor-275`
  - **HTML:** `<header data-elementor-type="header" data-elementor-id="275" class="elementor elementor-275 elementor-location-header" data-elementor-post-type="elementor_library">`
  - **Failure summary:** Fix any of the following: Document has more than one banner landmark


### Document should not have more than one contentinfo landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one contentinfo landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.elementor-314`
  - **HTML:** `<footer data-elementor-type="footer" data-elementor-id="314" class="elementor elementor-314 elementor-location-footer" data-elementor-post-type="elementor_library">`
  - **Failure summary:** Fix any of the following: Document has more than one contentinfo landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `.elementor-275`
  - **HTML:** `<header data-elementor-type="header" data-elementor-id="275" class="elementor elementor-275 elementor-location-header" data-elementor-post-type="elementor_library">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

- **Target:** `.elementor-314`
  - **HTML:** `<footer data-elementor-type="footer" data-elementor-id="314" class="elementor elementor-314 elementor-location-footer" data-elementor-post-type="elementor_library">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

