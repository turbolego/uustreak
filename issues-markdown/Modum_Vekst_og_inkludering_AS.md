# WCAG Violations Report for Modum Vekst og inkludering AS

**Timestamp:** 2027-01-02T05:31:33.200Z
**URL:** [https://modumindustrias.no/](https://modumindustrias.no/)
**Total Violations:** 8

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 2

#### Affected Elements:

- **Target:** `#widget2, .ytmVideoInfoVideoTitle`
  - **HTML:** `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=WonipgJMoy8"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">modum industri header master</span></a>`
  - **Failure summary:** Fix all of the following: ARIA attribute is not allowed: aria-level="2"

- **Target:** `#widget4, .ytmVideoInfoVideoTitle`
  - **HTML:** `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=HoHyf-eMFf4"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Om Modum Industri AS</span></a>`
  - **Failure summary:** Fix all of the following: ARIA attribute is not allowed: aria-level="2"


### Elements must only use permitted ARIA attributes

- **Impact:** serious
- **Description:** Ensure ARIA attributes are not prohibited for an element's role
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#widget2, #movie_player`
  - **HTML:** `<div class="html5-video-player y..." tabindex="" id="movie_player" data-version="/s/player/e03ac44d/p..." aria-label="YouTube-videospiller">`
  - **Failure summary:** Fix all of the following: aria-label attribute cannot be used on "div" elements with no valid role attribute.


### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#widget4, .ytmVideoInfoChannelAvatar`
  - **HTML:** `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="backg…`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `.elementor-sticky--active > .e-con-inner > .elementor-element-7a3cd59.elementor-hidden-mobile[data-id="7a3cd59"] > .elementor-widget-container > .elementor-button-wrapper > .elementor-button-link.elementor-size-sm[href$="modumasvo.no/"] > .elementor-button-content-wrapper > .elementor-button-text`
  - **HTML:** `<span class="elementor-button-text">Modum VI avd. ASVO</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.04 (foreground color: #ffffff, background color: #009245, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.elementor-element-5dde4d0 > .elementor-widget-container > .elementor-button-wrapper > .elementor-button-link.elementor-size-sm.elementor-button > .elementor-button-content-wrapper > .elementor-button-text`
  - **HTML:** `<span class="elementor-button-text">Send melding</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.04 (foreground color: #ffffff, background color: #009245, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#menu-1-55ee0878 > .menu-item-home.current-menu-item.page_item > .elementor-item-active[aria-current="page"][href$="modumindustrias.no/"]`
  - **HTML:** `<a href="https://modumindustrias.no/" aria-current="page" class="elementor-item elementor-item-active">Hjem</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.49 (foreground color: #c8d5dc, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.elementor-element-2a022a98 > .elementor-widget-container > p`
  - **HTML:** `<p class="elementor-heading-title elementor-size-default">©2026 Modum Vekst- og Inkludering AS</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.04 (foreground color: #ffffff, background color: #009245, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- **Target:** `h5`
  - **HTML:** `<h5 class="elementor-heading-title elementor-size-default">Døråpneren til arbeid</h5>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `.elementor-element-6ac643b4 > .elementor-widget-container > .elementor-image-box-wrapper > .elementor-image-box-content > h4`
  - **HTML:** `<h4 class="elementor-image-box-title"><a href="https://modumindustrias.no/trevare/">Trevare</a></h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `.elementor-element-2d82b14a > .elementor-widget-container > h6`
  - **HTML:** `<h6 class="elementor-heading-title elementor-size-default">Snarveier</h6>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `.elementor-nav-menu--layout-horizontal`
  - **HTML:** `<nav aria-label="Meny" class="elementor-nav-menu--main elementor-nav-menu__container elementor-nav-menu--layout-horizontal e--pointer-underline e--animation-fade">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

- **Target:** `.elementor-element-64bf79c1 > .elementor-widget-container > .elementor-image-carousel-wrapper.swiper.swiper-initialized`
  - **HTML:** `<div class="elementor-image-carousel-wrapper swiper swiper-initialized swiper-horizontal swiper-pointer-events" role="region" aria-roledescription="carousel" aria-label="Bildekarusell" dir="ltr">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.elementor-sticky--active > .e-con-inner > .elementor-element-69d85ff.elementor-widget-theme-site-logo[data-id="69d85ff"] > .elementor-widget-container > a[href$="modumindustrias.no"]`
  - **HTML:** `<a href="https://modumindustrias.no">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 16

#### Affected Elements:

- **Target:** `#widget2, #player`
  - **HTML:** `<div id="player" style="width: 100%; height: 100%;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#widget2, .ytmVideoInfoVideoTitleContainer`
  - **HTML:** `<div class="ytmVideoInfoVideoTitleContainer ytmVideoInfoLogoEnabled">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#widget2, .ytmVideoInfoOverlay`
  - **HTML:** `<div class="ytmVideoInfoOverlay">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#widget2, .quick-actions-wrapper`
  - **HTML:** `<div class="quick-actions-wrapper">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-744ddc7c`
  - **HTML:** `<div class="elementor-element elementor-element-744ddc7c elementor-widget-mobile__width-initial elementor-hidden-mobile elementor-widget elementor-widget-heading" data-id="744ddc7c" data-element_type="widget" data-e-type="widget" data-widg…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-592b6334`
  - **HTML:** `<div class="elementor-element elementor-element-592b6334 elementor-widget elementor-widget-heading" data-id="592b6334" data-element_type="widget" data-e-type="widget" data-widget_type="heading.default">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-42e2a7d8`
  - **HTML:** `<div class="elementor-element elementor-element-42e2a7d8 elementor-widget elementor-widget-heading" data-id="42e2a7d8" data-element_type="widget" data-e-type="widget" data-widget_type="heading.default">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-307b3e9e`
  - **HTML:** `<div class="elementor-element elementor-element-307b3e9e e-flex e-con-boxed e-con e-parent e-lazyloaded" data-id="307b3e9e" data-element_type="container" data-e-type="container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-3dc2c581`
  - **HTML:** `<div class="elementor-element elementor-element-3dc2c581 elementor-widget elementor-widget-heading" data-id="3dc2c581" data-element_type="widget" data-e-type="widget" data-widget_type="heading.default">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-35450854`
  - **HTML:** `<div class="elementor-element elementor-element-35450854 elementor-widget elementor-widget-text-editor" data-id="35450854" data-element_type="widget" data-e-type="widget" data-widget_type="text-editor.default">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-3fb98fe`
  - **HTML:** `<div class="elementor-element elementor-element-3fb98fe e-con-full e-flex e-con e-child" data-id="3fb98fe" data-element_type="container" data-e-type="container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-dc6ae4c`
  - **HTML:** `<div class="elementor-element elementor-element-dc6ae4c e-con-full e-flex e-con e-child" data-id="dc6ae4c" data-element_type="container" data-e-type="container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-16e8e3b`
  - **HTML:** `<div class="elementor-element elementor-element-16e8e3b elementor-widget elementor-widget-heading" data-id="16e8e3b" data-element_type="widget" data-e-type="widget" data-widget_type="heading.default">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-a757d42`
  - **HTML:** `<div class="elementor-element elementor-element-a757d42 elementor-widget elementor-widget-text-editor" data-id="a757d42" data-element_type="widget" data-e-type="widget" data-widget_type="text-editor.default">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-5384f59e`
  - **HTML:** `<div class="elementor-element elementor-element-5384f59e e-con-full e-flex e-con e-child" data-id="5384f59e" data-element_type="container" data-e-type="container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.elementor-element-78b38063`
  - **HTML:** `<div class="elementor-element elementor-element-78b38063 elementor-widget elementor-widget-heading" data-id="78b38063" data-element_type="widget" data-e-type="widget" data-widget_type="heading.default">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

