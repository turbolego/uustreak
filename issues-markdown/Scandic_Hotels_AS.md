# WCAG Violations Report for Scandic Hotels AS

**Timestamp:** 2026-12-13T13:07:20.323Z
**URL:** [https://www.scandichotels.com/no](https://www.scandichotels.com/no)
**Total Violations:** 5

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- `.dyJZCG_size-lg.dyJZCG_variant-text.WuwJsW_Body-Paragraph-mdBold > ._86uaVq_wrapper > .i4iVga_checkbox.i4iVga_sm`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `#_R_135fiuicqbsnpfivb_-panel-tilbud-discount-2-2 > .psPvKW_root.twGzPG_carousel[aria-roledescription="carousel"] > .psPvKW_viewport > .psPvKW_container > .psPvKW_item[aria-hidden="false"][aria-roledescription="slide"]:nth-child(1) > .iL1q4W_link > article > .iL1q4W_content > h4`
- `a[href$="scandic-hotels"] > article > .iL1q4W_content > h4`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 2

#### Affected Elements:

- `#react-aria8393553355-_r_95_`
- `#react-aria8393553355-_r_97_`

### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- `.wWrYrG_container > .dyJZCG_size-lg.dyJZCG_variant-text.WuwJsW_Body-Paragraph-mdBold`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 3

#### Affected Elements:

- `#skip-link`
- `.SapCNa_textWrapper`
- `.fKfqvq_alertSidepeek > .sr-only`
