# WCAG Violations Report for Larvik kulturhus bølgen KF

**Timestamp:** 2026-12-20T05:03:15.521Z
**URL:** [https://www.bolgenkulturhus.no/](https://www.bolgenkulturhus.no/)
**Total Violations:** 7

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 3

#### Affected Elements:

- `.post-866307`
- `.post-865648`
- `.post-865404`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `h4:nth-child(2)`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 3

#### Affected Elements:

- `.post-866307 > .elementor-post__text > .elementor-post__read-more-wrapper > .elementor-post__read-more`
- `.post-865648 > .elementor-post__text > .elementor-post__read-more-wrapper > .elementor-post__read-more`
- `a[aria-label="Read more about De 10 siste"]`

### Contentinfo landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the contentinfo landmark is at top level
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-contentinfo-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.elementor-element-d4a85af`

### Document should not have more than one contentinfo landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one contentinfo landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.elementor-77`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `.elementor-slides-wrapper`
- `.elementor-77`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 21

#### Affected Elements:

- `.elementor-element-8dbd8bb.menybg.elementor-sticky--active > .e-con-inner > .elementor-element-4c2e129.elementor-view-default.elementor-widget-icon > .elementor-widget-container > .elementor-icon-wrapper > .elementor-icon`
- `.elementor-repeater-item-c0b1f6d.swiper-slide-duplicate-prev[aria-label="1 / 2"]:nth-child(1) > .swiper-slide-inner`
- `.swiper-slide-duplicate-active.elementor-repeater-item-1ba0970[aria-label="2 / 2"]:nth-child(2) > .swiper-slide-inner`
- `.swiper-slide-prev.swiper-slide-duplicate-next.elementor-repeater-item-c0b1f6d > .swiper-slide-inner`
- `.swiper-slide-active.elementor-repeater-item-1ba0970[aria-label="2 / 2"] > .swiper-slide-inner`
- `.swiper-slide-next.elementor-repeater-item-c0b1f6d.swiper-slide-duplicate-prev > .swiper-slide-inner`
- `.swiper-slide-duplicate-active.elementor-repeater-item-1ba0970[aria-label="2 / 2"]:nth-child(6) > .swiper-slide-inner`
- `.post-857662.category-show.elementor-562 > .elementor-element-4824038[data-id="4824038"][data-settings="{\"_ob_glider_is_slider\":\"no\"}"] > .elementor-column-gap-no.elementor-container > .elementor-element-3b12fe9.elementor-col-100[data-id="3b12fe9"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-74e17a0.elementor-inner-section[data-id="74e17a0"] > .elementor-column-gap-default.elementor-container > .elementor-element-22a3bed.elementor-inner-column[data-id="22a3bed"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-a713e3c.elementor-widget-theme-post-featured-image[data-id="a713e3c"] > .elementor-widget-container > a`
- `.post-844911 > .elementor-element-4824038[data-id="4824038"][data-settings="{\"_ob_glider_is_slider\":\"no\"}"] > .elementor-column-gap-no.elementor-container > .elementor-element-3b12fe9.elementor-col-100[data-id="3b12fe9"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-74e17a0.elementor-inner-section[data-id="74e17a0"] > .elementor-column-gap-default.elementor-container > .elementor-element-22a3bed.elementor-inner-column[data-id="22a3bed"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-a713e3c.elementor-widget-theme-post-featured-image[data-id="a713e3c"] > .elementor-widget-container > a`
- `.post-855580 > .elementor-element-4824038[data-id="4824038"][data-settings="{\"_ob_glider_is_slider\":\"no\"}"] > .elementor-column-gap-no.elementor-container > .elementor-element-3b12fe9.elementor-col-100[data-id="3b12fe9"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-74e17a0.elementor-inner-section[data-id="74e17a0"] > .elementor-column-gap-default.elementor-container > .elementor-element-22a3bed.elementor-inner-column[data-id="22a3bed"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-a713e3c.elementor-widget-theme-post-featured-image[data-id="a713e3c"] > .elementor-widget-container > a`
- `.post-859951 > .elementor-element-e81d41e.e-parent[data-id="e81d41e"] > .e-con-inner > .elementor-element-b6288eb.elementor-widget-theme-post-featured-image[data-id="b6288eb"] > .elementor-widget-container > a`
- `.post-863405 > .elementor-element-e81d41e.e-parent[data-id="e81d41e"] > .e-con-inner > .elementor-element-b6288eb.elementor-widget-theme-post-featured-image[data-id="b6288eb"] > .elementor-widget-container > a`
- `.post-856720 > .elementor-element-e81d41e.e-parent[data-id="e81d41e"] > .e-con-inner > .elementor-element-b6288eb.elementor-widget-theme-post-featured-image[data-id="b6288eb"] > .elementor-widget-container > a`
- `.post-863658 > .elementor-element-e81d41e.e-parent[data-id="e81d41e"] > .e-con-inner > .elementor-element-b6288eb.elementor-widget-theme-post-featured-image[data-id="b6288eb"] > .elementor-widget-container > a`
- `.post-855772 > .elementor-element-e81d41e.e-parent[data-id="e81d41e"] > .e-con-inner > .elementor-element-b6288eb.elementor-widget-theme-post-featured-image[data-id="b6288eb"] > .elementor-widget-container > a`
- `.post-857662.category-show.tag-foredrag > .elementor-element-e81d41e.e-parent[data-id="e81d41e"] > .e-con-inner > .elementor-element-b6288eb.elementor-widget-theme-post-featured-image[data-id="b6288eb"] > .elementor-widget-container > a`
- `.post-865648 > .elementor-post__thumbnail__link`
- `a[href$="nasta.no/"]`
- `a[href$="op.no/"]`
- `.elementor-repeater-item-e3fc30c`
- `.elementor-repeater-item-f4393ba`
