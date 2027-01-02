# WCAG Violations Report for Geopark Sunnhordland AS

**Timestamp:** 2027-01-02T05:19:37.154Z
**URL:** [https://www.geoparksunnhordland.no/](https://www.geoparksunnhordland.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Embedded code from CookieYes
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.cky-btn-customize`
  - **HTML:** `<button class="cky-btn cky-btn-customize" aria-label="Tilpass" data-cky-tag="settings-button" style="color: #FFFFFF; border-color: #eb8500; background-color: #eb8500;">Tilpass</button>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.66 (foreground color: #ffffff, background color: #eb8500, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `button[data-cky-tag="reject-button"]`
  - **HTML:** `<button class="cky-btn cky-btn-reject" aria-label="Avvis" data-cky-tag="reject-button" style="color: #FFFFFF; border-color: #eb8500; background-color: #eb8500;">Avvis</button>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.66 (foreground color: #ffffff, background color: #eb8500, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `button[data-cky-tag="accept-button"]`
  - **HTML:** `<button class="cky-btn cky-btn-accept" aria-label="Aksepter alt" data-cky-tag="accept-button" style="color: #FFFFFF; border-color: #eb8500; background-color: #eb8500;">Aksepter alt</button>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.66 (foreground color: #ffffff, background color: #eb8500, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- **Target:** `.et_pb_toggle_title`
  - **HTML:** `<h6 class="et_pb_toggle_title">info</h6>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `.et_pb_text_0_tb_footer > .et_pb_text_inner > h6`
  - **HTML:** `<h6 style="text-align: center;"><span>Mostravegen 543<br></span><span>5440 Mosterhamn</span></h6>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `.et_pb_text_1_tb_footer > .et_pb_text_inner > h6:nth-child(2)`
  - **HTML:** `<h6 style="text-align: center;">+47 959 25 054</h6>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 9

#### Affected Elements:

- **Target:** `.et_pb_video_slider_item_0 > .et_pb_video_wrap > .et_pb_video_overlay > .et_pb_video_overlay_hover > .et_pb_video_play[href="#"]`
  - **HTML:** `<a href="#" class="et_pb_video_play"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.et_pb_slider > .et-pb-slider-arrows > .et-pb-arrow-prev[href="#"]`
  - **HTML:** `<a class="et-pb-arrow-prev" href="#"><span>Previous</span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.et_pb_slider > .et-pb-slider-arrows > .et-pb-arrow-next[href="#"]`
  - **HTML:** `<a class="et-pb-arrow-next" href="#"><span>Next</span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.et-pb-slider-arrow.et-pb-arrow-prev[href="#"]`
  - **HTML:** `<a class="et-pb-slider-arrow et-pb-arrow-prev" href="#"><span>Previous</span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.et-pb-slider-arrow.et-pb-arrow-next[href="#"]`
  - **HTML:** `<a class="et-pb-slider-arrow et-pb-arrow-next" href="#"><span>Next</span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.et-pb-active-control > .et_pb_video_overlay[href="#"] > .et_pb_video_overlay_hover > .et_pb_video_play[href="#"]`
  - **HTML:** `<a href="#" class="et_pb_video_play"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.position_2 > .et_pb_video_overlay[href="#"] > .et_pb_video_overlay_hover > .et_pb_video_play[href="#"]`
  - **HTML:** `<a href="#" class="et_pb_video_play"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.position_3 > .et_pb_video_overlay[href="#"] > .et_pb_video_overlay_hover > .et_pb_video_play[href="#"]`
  - **HTML:** `<a href="#" class="et_pb_video_play"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.position_4 > .et_pb_video_overlay[href="#"] > .et_pb_video_overlay_hover > .et_pb_video_play[href="#"]`
  - **HTML:** `<a href="#" class="et_pb_video_play"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 6

#### Affected Elements:

- **Target:** `.et_pb_toggle_title`
  - **HTML:** `<h6 class="et_pb_toggle_title">info</h6>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.et_pb_text_1`
  - **HTML:** `<div class="et_pb_module et_pb_text et_pb_text_1 et_pb_text_align_left et_pb_bg_layout_light">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.et_pb_video_slider_item_0`
  - **HTML:** `<div class="et_pb_video_slider_item_0 et_pb_slide et_pb_bg_layout_dark et-pb-active-slide" data-image="//i.ytimg.com/vi/35kzxnPJXXU/hqdefault.jpg">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.swiper-wrapper`
  - **HTML:** `<div class="swiper-wrapper" style="transition-duration: 15000ms; transform: translate3d(-3960px, 0px, 0px);">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.et_pb_section_4`
  - **HTML:** `<div class="et_pb_section et_pb_section_4 et_section_regular">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.et_pb_row_5`
  - **HTML:** `<div class="et_pb_row et_pb_row_5">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

