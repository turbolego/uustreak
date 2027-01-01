# WCAG Violations Report for Vestlia Resort AS

**Timestamp:** 2027-01-01T20:29:34.973Z
**URL:** [https://vestlia.no/](https://vestlia.no/)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 11

#### Affected Elements:

- `#CybotCookiebotDialogNavDeclaration`
- `#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll`
- `#widgetContainer,button[aria-controls="radix-P0-2"] > .items-start.pr-3.min-w-0 > .flex-row.gap-2.text-ellipsis > .text-left.text-bv_smallFontSize.min-w-0`
- `#widgetContainer,button[aria-controls="radix-P0-3"] > .items-start.pr-3.min-w-0 > .flex-row.gap-2.text-ellipsis > .text-left.text-bv_smallFontSize.min-w-0`
- `.button-6 > .fusion-button-text.awb-button__text.awb-button__text--default`
- `.fusion-title-8 > h2`
- `.fusion-title-13 > h2`
- `.button-11 > .fusion-button-text.awb-button__text.awb-button__text--default`
- `.fusion-title-15 > h2`
- `.button-12 > .fusion-button-text.awb-button__text.awb-button__text--default`
- `.button-14 > .fusion-button-text.awb-button__text.awb-button__text--default`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 5

#### Affected Elements:

- `.fusion-title-4 > h5`
- `.fusion-title-6 > h6`
- `.fusion-title-9 > h6`
- `.fusion-title-12 > h6`
- `.fusion-title-14 > h6`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 12

#### Affected Elements:

- `.skip-link`
- `.fusion-builder-column-1`
- `.fusion-flex-justify-content-center.fusion-content-layout-column.fusion-column-wrapper > .sm-text-align-center.fusion-image-element`
- `.fusion-builder-column-28`
- `.fusion-builder-column-29`
- `.fusion-builder-column-30`
- `.fusion-builder-row-16`
- `.fusion-builder-row-17`
- `.fusion-builder-row-18`
- `.fusion-builder-row-19`
- `div:nth-child(17)`
- `div:nth-child(18)`
