# WCAG Violations Report for Vestlia Resort AS

**Timestamp:** 2026-12-06T06:55:17.006Z
**URL:** [https://vestlia.no/](https://vestlia.no/)
**Total Violations:** 7

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 13

#### Affected Elements:

- `#CybotCookiebotDialogNavDeclaration`
- `#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll`
- `#widgetContainer,button[aria-controls="radix-P0-2"] > .min-w-0.pr-3.flex-col > .flex-row.gap-2.justify-between > .text-bv_smallFontSize.text-ellipsis.text-bv_inputColor`
- `#widgetContainer,button[aria-controls="radix-P0-3"] > .min-w-0.pr-3.flex-col > .flex-row.gap-2.justify-between > .text-bv_smallFontSize.text-ellipsis.text-bv_inputColor`
- `#widgetContainer,.relative.z-\[1\]`
- `.button-6 > .fusion-button-text.awb-button__text.awb-button__text--default`
- `.fusion-title-8 > h2`
- `.fusion-title-13 > h2`
- `.button-11 > .fusion-button-text.awb-button__text.awb-button__text--default`
- `.fusion-title-15 > h2`
- `.button-12 > .fusion-button-text.awb-button__text.awb-button__text--default`
- `.fusion-title-18 > h3`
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

### Main landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the main landmark is at top level
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-main-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `div[formid="79"] > .q-page-container.full-width > .q-page`

### Document should not have more than one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#main`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#main`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- `.awb-oc-menu-item-link`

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
- `.fusion-builder-row-18`
- `.fusion-builder-row-19`
- `div:nth-child(24)`
- `div:nth-child(25)`
- `iframe[title="reCAPTCHA"], .rc-anchor-invisible-text`
