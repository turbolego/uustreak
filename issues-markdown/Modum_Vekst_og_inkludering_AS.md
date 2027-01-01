# WCAG Violations Report for Modum Vekst og inkludering AS

**Timestamp:** 2027-01-01T20:09:19.633Z
**URL:** [https://modumindustrias.no/](https://modumindustrias.no/)
**Total Violations:** 8

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 2

#### Affected Elements:

- `#widget2, .ytmVideoInfoVideoTitle`
- `#widget4, .ytmVideoInfoVideoTitle`

### Elements must only use permitted ARIA attributes

- **Impact:** serious
- **Description:** Ensure ARIA attributes are not prohibited for an element's role
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- `#widget2, #movie_player`

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- `#widget4, .ytmVideoInfoChannelAvatar`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 4

#### Affected Elements:

- `.elementor-sticky--active > .e-con-inner > .elementor-element-7a3cd59.elementor-hidden-mobile[data-id="7a3cd59"] > .elementor-widget-container > .elementor-button-wrapper > .elementor-button-link.elementor-size-sm[href$="modumasvo.no/"] > .elementor-button-content-wrapper > .elementor-button-text`
- `.elementor-element-5dde4d0 > .elementor-widget-container > .elementor-button-wrapper > .elementor-button-link.elementor-size-sm.elementor-button > .elementor-button-content-wrapper > .elementor-button-text`
- `#menu-1-55ee0878 > .menu-item-home.current-menu-item.page_item > .elementor-item-active[aria-current="page"][href$="modumindustrias.no/"]`
- `.elementor-element-2a022a98 > .elementor-widget-container > p`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- `h5`
- `.elementor-element-6ac643b4 > .elementor-widget-container > .elementor-image-box-wrapper > .elementor-image-box-content > h4`
- `.elementor-element-2d82b14a > .elementor-widget-container > h6`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `.elementor-nav-menu--layout-horizontal`
- `.elementor-element-64bf79c1 > .elementor-widget-container > .elementor-image-carousel-wrapper.swiper.swiper-initialized`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- `.elementor-sticky--active > .e-con-inner > .elementor-element-69d85ff.elementor-widget-theme-site-logo[data-id="69d85ff"] > .elementor-widget-container > a[href$="modumindustrias.no"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 16

#### Affected Elements:

- `#widget2, #player`
- `#widget2, .ytmVideoInfoVideoTitleContainer`
- `#widget2, .ytmVideoInfoOverlay`
- `#widget2, .quick-actions-wrapper`
- `.elementor-element-744ddc7c`
- `.elementor-element-592b6334`
- `.elementor-element-42e2a7d8`
- `.elementor-element-307b3e9e`
- `.elementor-element-3dc2c581`
- `.elementor-element-35450854`
- `.elementor-element-3fb98fe`
- `.elementor-element-dc6ae4c`
- `.elementor-element-16e8e3b`
- `.elementor-element-a757d42`
- `.elementor-element-5384f59e`
- `.elementor-element-78b38063`
