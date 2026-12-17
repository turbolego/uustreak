# WCAG Violations Report for Stiftelsen norsk teknisk museum

**Timestamp:** 2026-12-17T08:34:19.048Z
**URL:** [https://www.tekniskmuseum.no/](https://www.tekniskmuseum.no/)
**Total Violations:** 8

## Violation Details

### Elements must only use permitted ARIA attributes

- **Impact:** serious
- **Description:** Ensure ARIA attributes are not prohibited for an element's role
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#module-131 > form > .uk-search-icon[uk-search-icon=""][aria-label="søkefelt"]`
  - **HTML:** `<span uk-search-icon="" class="uk-icon uk-search-icon" aria-label="søkefelt">`
  - **Failure summary:** Fix all of the following: aria-label attribute cannot be used on "span" elements with no valid role attribute.


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `button[data-cky-tag="accept-button"]`
  - **HTML:** `<button class="cky-btn cky-btn-accept" aria-label="Godta" data-cky-tag="accept-button" style="color: #fafafa; border-color: #28A745; background-color: #28A745;">Godta</button>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3 (foreground color: #fafafa, background color: #28a745, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#module-165 > .linguise_switcher.linguise_switcher_not_menu.linguise_switcher_popup > .linguise_lang_name`
  - **HTML:** `<span class="linguise_lang_name">Norwegian</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.98 (foreground color: #b8b8b8, background color: #ffffff, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1


### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.cky-title`
  - **HTML:** `<p class="cky-title" data-cky-tag="title" aria-level="2" role="heading" style="color: #212121;"></p>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Banner landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the banner landmark is at top level
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-banner-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.tm-header`
  - **HTML:** `<header class="tm-header uk-visible@m tm-header-overlay" uk-header="" uk-inverse="target: .uk-navbar-container, .tm-headerbar; sel-active: .uk-navbar-transparent, .tm-headerbar" aria-label="navigation">`
  - **Failure summary:** Fix any of the following: The null landmark is contained in another landmark.


### Main landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the main landmark is at top level
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-main-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#tm-main`
  - **HTML:** `<main id="tm-main">`
  - **Failure summary:** Fix any of the following: The main landmark is contained in another landmark.


### Document should not have more than one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.tm-page`
  - **HTML:** `<div class="tm-page uk-margin-auto" role="main">`
  - **Failure summary:** Fix any of the following: Document has more than one main landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `.cky-consent-container`
  - **HTML:** `<div class="cky-consent-container cky-box-bottom-left" role="region" aria-label="" tabindex="-1">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

- **Target:** `.tm-page`
  - **HTML:** `<div class="tm-page uk-margin-auto" role="main">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 10

#### Affected Elements:

- **Target:** `a[href$="#tm-main"]`
  - **HTML:** `<a href="#tm-main" class="uk-link-reset"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.fs-teaser-item-1`
  - **HTML:** `<a class="el-item fs-teaser-item-1 uk-card uk-card-hover uk-card-small uk-flex uk-link-toggle" href="/program/juleprogram-19-20-desember">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.fs-teaser-item-2`
  - **HTML:** `<a class="el-item fs-teaser-item-2 uk-card uk-card-hover uk-card-small uk-flex uk-link-toggle" href="/program/juleprogram-22-23-desember">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.fs-teaser-item-3`
  - **HTML:** `<a class="el-item fs-teaser-item-3 uk-card uk-card-hover uk-card-small uk-flex uk-link-toggle" href="/program/romjulsprogram-26-30-desember">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.uk-position-center-left`
  - **HTML:** `<a class="el-slidenav uk-position-small uk-position-center-left uk-icon uk-slidenav-previous uk-slidenav" href="#" uk-slidenav-previous="" uk-slider-item="previous" role="button" aria-controls="uk-slider-10" aria-label="">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.uk-position-center-right`
  - **HTML:** `<a class="el-slidenav uk-position-small uk-position-center-right uk-icon uk-slidenav-next uk-slidenav" href="#" uk-slidenav-next="" uk-slider-item="next" role="button" aria-controls="uk-slider-10" aria-label="">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.uk-first-column.el-item > .uk-icon-button.el-link`
  - **HTML:** `<a class="el-link uk-icon-button" href="https://www.instagram.com/tekniskmuseum/?hl=en">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.el-item:nth-child(2) > .uk-icon-button.el-link`
  - **HTML:** `<a class="el-link uk-icon-button" href="https://www.facebook.com/Tekniskmuseum/?locale=nb_NO">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.el-item:nth-child(3) > .uk-icon-button.el-link`
  - **HTML:** `<a class="el-link uk-icon-button" href="https://www.youtube.com/user/norsktekniskmuseum">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.uk-margin > .el-link[href$="miljofyrtarn"]`
  - **HTML:** `<a class="el-link" href="/miljofyrtarn">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

