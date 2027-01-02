# WCAG Violations Report for Geopark Sunnhordland AS

**Timestamp:** 2027-01-02T05:19:37.154Z
**URL:** [https://www.geoparksunnhordland.no/](https://www.geoparksunnhordland.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- `.cky-btn-customize`
- `button[data-cky-tag="reject-button"]`
- `button[data-cky-tag="accept-button"]`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- `.et_pb_toggle_title`
- `.et_pb_text_0_tb_footer > .et_pb_text_inner > h6`
- `.et_pb_text_1_tb_footer > .et_pb_text_inner > h6:nth-child(2)`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 9

#### Affected Elements:

- `.et_pb_video_slider_item_0 > .et_pb_video_wrap > .et_pb_video_overlay > .et_pb_video_overlay_hover > .et_pb_video_play[href="#"]`
- `.et_pb_slider > .et-pb-slider-arrows > .et-pb-arrow-prev[href="#"]`
- `.et_pb_slider > .et-pb-slider-arrows > .et-pb-arrow-next[href="#"]`
- `.et-pb-slider-arrow.et-pb-arrow-prev[href="#"]`
- `.et-pb-slider-arrow.et-pb-arrow-next[href="#"]`
- `.et-pb-active-control > .et_pb_video_overlay[href="#"] > .et_pb_video_overlay_hover > .et_pb_video_play[href="#"]`
- `.position_2 > .et_pb_video_overlay[href="#"] > .et_pb_video_overlay_hover > .et_pb_video_play[href="#"]`
- `.position_3 > .et_pb_video_overlay[href="#"] > .et_pb_video_overlay_hover > .et_pb_video_play[href="#"]`
- `.position_4 > .et_pb_video_overlay[href="#"] > .et_pb_video_overlay_hover > .et_pb_video_play[href="#"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 6

#### Affected Elements:

- `.et_pb_toggle_title`
- `.et_pb_text_1`
- `.et_pb_video_slider_item_0`
- `.swiper-wrapper`
- `.et_pb_section_4`
- `.et_pb_row_5`
