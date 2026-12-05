# WCAG Violations Report for Telia Norge AS

**Timestamp:** 2026-12-05T06:55:49.653Z
**URL:** [https://www.telia.no/](https://www.telia.no/)
**Total Violations:** 4

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `._teddy-heading--title-500_jnz07_84`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 13

#### Affected Elements:

- `.slide:nth-child(2) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .bottom-left.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(5) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .bottom-left.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(6) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .bottom-left.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(7) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .null.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(8) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .null.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(9) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .null.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(10) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .null.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(11) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .bottom-left.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(12) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .bottom-left.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(13) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .null.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(14) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .null.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(15) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .null.secondary-image > ._teddy-image_gy5sn_4`
- `.slide:nth-child(16) > .product-card-link > ._teddy-card--border_st0b8_61._teddy-card--product_st0b8_419.product-card > div:nth-child(2) > .null.secondary-image > ._teddy-image_gy5sn_4`

### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 4

#### Affected Elements:

- `._teddy-card--navigation-vertical_st0b8_105._teddy-card--purple-light_st0b8_246[role="button"]:nth-child(1)`
- `._teddy-card--navigation-vertical_st0b8_105._teddy-card--purple-light_st0b8_246[role="button"]:nth-child(2)`
- `._teddy-card--navigation-vertical_st0b8_105._teddy-card--purple-light_st0b8_246[role="button"]:nth-child(3)`
- `._teddy-card--navigation-vertical_st0b8_105._teddy-card--purple-light_st0b8_246[role="button"]:nth-child(4)`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `#snowfall-container`
