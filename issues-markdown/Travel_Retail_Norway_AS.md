# WCAG Violations Report for Travel Retail Norway AS

**Timestamp:** 2026-12-04T13:49:27.923Z
**URL:** [https://www.tax-free.no/no/](https://www.tax-free.no/no/)
**Total Violations:** 9

## Violation Details

### ARIA dialog and alertdialog nodes should have an accessible name

- **Impact:** serious
- **Description:** Ensure every ARIA dialog and alertdialog node has an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- `#trn-popover-5`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 2

#### Affected Elements:

- `.media-banner_container_text-position_BOTTOM_LEFT > .size_MEDIUM.fw-900.title`
- `.media-banner_container_text-position_BOTTOM_LEFT > .subtitle.size_LARGE`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `.media-banner_container_text-position_BOTTOM_RIGHT.media-banner_container_content-alignment_LEFT.media-banner_container_text-theme_LIGHT > .subtitle.size_LARGE`
- `.leading-base`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 41

#### Affected Elements:

- `.header.button[aria-label="Butikkvelger"]`
- `.page-header > .FavoriteProductsSlot.has-components[position="FavoriteProductsSlot"] > trn-wish-list-icon > .wishlist-icon-button[aria-label="Se mine favoritter"][href$="wishlists"]`
- `.media-banner_wrapper_section-LEFT.media-banner_wrapper[_ngcontent-ng-c2412726223=""] > .media-banner_link[href$="gaveideer"][title="KJØP NÅ"]`
- `#scrollable_viewport_20 > trn-product-card:nth-child(1) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_20 > trn-product-card:nth-child(2) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_20 > trn-product-card:nth-child(3) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_20 > trn-product-card:nth-child(4) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_20 > trn-product-card:nth-child(5) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_20 > trn-product-card:nth-child(6) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_20 > trn-product-card:nth-child(7) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_20 > trn-product-card:nth-child(8) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `.Section2A > trn-click-and-collect-card > section > .card > .card__content[_ngcontent-ng-c2178495239=""] > .card__steps-block[_ngcontent-ng-c2178495239=""] > .card__steps[_ngcontent-ng-c2178495239=""] > trn-airport-pill > .pill[aria-label="Butikkvelger"][_ngcontent-ng-c3902919230=""]`
- `#scrollable_viewport_22 > trn-product-card:nth-child(1) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_22 > trn-product-card:nth-child(2) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_22 > trn-product-card:nth-child(3) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_22 > trn-product-card:nth-child(4) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_22 > trn-product-card:nth-child(5) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_22 > trn-product-card:nth-child(6) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_22 > trn-product-card:nth-child(7) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_22 > trn-product-card:nth-child(8) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_22 > trn-product-card:nth-child(9) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_24 > trn-product-card:nth-child(1) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_24 > trn-product-card:nth-child(2) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_24 > trn-product-card:nth-child(3) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_24 > trn-product-card:nth-child(4) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_24 > trn-product-card:nth-child(5) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_24 > trn-product-card:nth-child(6) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_24 > trn-product-card:nth-child(7) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_24 > trn-product-card:nth-child(8) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `#scrollable_viewport_24 > trn-product-card:nth-child(9) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `trn-product-card:nth-child(10) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `trn-product-card:nth-child(11) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `trn-product-card:nth-child(12) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `trn-product-card:nth-child(13) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `trn-product-card:nth-child(14) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
- `a[aria-label="Oppdag BOSS"]`
- `a[aria-label="Sprekenhus julesett"]`
- `trn-article:nth-child(1) > .primary > div[_ngcontent-ng-c3571807832=""] > .article-link[_ngcontent-ng-c3571807832=""] > .fw-600[_ngcontent-ng-c3571807832=""][trn-link=""]`
- `trn-article:nth-child(2) > .primary > div[_ngcontent-ng-c3571807832=""] > .article-link[_ngcontent-ng-c3571807832=""] > .fw-600[_ngcontent-ng-c3571807832=""][trn-link=""]`
- `a[aria-label="Les artikkel Drikke til ribbe"]`
- `li[_ngcontent-ng-c2459223974=""]:nth-child(2) > trn-shop-selector-link > .button[aria-label="Butikkvelger"][_ngcontent-ng-c1237775694=""]`

### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.cx-header`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `.cx-header`
- `trn-footer-links-navigation > nav[aria-label="Navigasjon i bunntekst"]`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 31

#### Affected Elements:

- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1620594"][href$="smash-xxl"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1580999"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1625509"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="82593"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1687774"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1001913"][href$="m-xxl-bag"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1374037"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1688861"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1356917"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="74639"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1350008"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="834697"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1783468"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="214435"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="69683"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1454006"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="954878"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1473380"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1664905"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1773594"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1584678"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1435997"][href$="after-eight"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1505521"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1730044"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1625512"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1786790"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1786749"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1773585"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="737753"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1752535"]`
- `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1805041"]`

### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 2

#### Affected Elements:

- `bam-playlist,bam-player[video-id="puv_eHD8q3pySbLhMDaxyVDhyC"],.has-preview.wrapper[role="button"]`
- `bam-playlist,bam-player[video-id="puv_wcjPeir9SacUpcig1WckEf"],.has-preview.wrapper[role="button"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `trn-skip-content`
