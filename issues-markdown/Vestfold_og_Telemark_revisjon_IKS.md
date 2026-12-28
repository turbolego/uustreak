# WCAG Violations Report for Vestfold og Telemark revisjon IKS

**Timestamp:** 2026-12-28T07:52:07.687Z
**URL:** [https://vtrevisjon.no/](https://vtrevisjon.no/)
**Total Violations:** 7

## Violation Details

### ARIA attributes must conform to valid names

- **Impact:** critical
- **Description:** Ensure attributes that begin with aria- are valid ARIA attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#slick-slide00 > div > .item > .circles[alt="VTR-profilelement"][aria-visible="hidden"]`
  - **HTML:** `<img class="circles" alt="VTR-profilelement" aria-visible="hidden" src="/wp-content/uploads/2019/12/sirkler-slider.svg">`
  - **Failure summary:** Fix any of the following: Invalid ARIA attribute name: aria-visible


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `#menu-item-305 > a`
  - **HTML:** `<a href="https://vtrevisjon.no/organisasjonen/kontakt/">Kontakt</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.74 (foreground color: #ffffff, background color: #00abc8, font size: 16.2pt (21.6px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.slick-controls-play`
  - **HTML:** `<button class="slick-controls-play slick-play active">Karusell aktiv</button>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.74 (foreground color: #ffffff, background color: #00abc8, font size: 10.4pt (13.92px), font weight: normal). Expected contrast ratio of 4.5:1


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.col-lg-12`
  - **HTML:** `<div class="col-12 col-lg-12 col-xl-4 align-self-start widget-area mb-4" role="complementary">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.navbar-brand`
  - **HTML:** `<a class="navbar-brand" href="https://vtrevisjon.no/">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `#slick-slide00`
  - **HTML:** `<div class="slick-slide slick-current slick-active" data-slick-index="0" aria-hidden="false" style="width: 1280px; position: relative; left: 0px; top: 0px; z-index: 999; opacity: 1;" role="tabpanel" id="slick-slide00">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.slick-dots`
  - **HTML:** `<ul class="slick-dots" style="" role="tablist">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container:nth-child(7)`
  - **HTML:** `<div class="container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container-fluid`
  - **HTML:** `<div class="container-fluid text-image-overlay">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks


### The skip-link target should exist and be focusable

- **Impact:** moderate
- **Description:** Ensure all skip links have a focusable target
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/skip-link?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-12.7.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.skiplink`
  - **HTML:** `<a href="#hovedinnhold" class="skiplink">Hopp til hovedinnhold</a>`
  - **Failure summary:** Fix any of the following: No skip link target

