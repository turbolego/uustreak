# WCAG Violations Report for Fellesforbundet

**Timestamp:** 2026-12-13T12:31:30.962Z
**URL:** [https://www.fellesforbundet.no/](https://www.fellesforbundet.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- `.wp-elements-19 > strong`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.wp-elements-27`

### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `html`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 7

#### Affected Elements:

- `.text-col`
- `video`
- `.wp-container-core-group-is-layout-2518a440`
- `.max-1160`
- `.alignwide.wp-block-group-is-layout-constrained.has-global-padding:nth-child(4)`
- `.alignwide.wp-block-group-is-layout-constrained.has-global-padding:nth-child(5)`
- `.wp-container-core-columns-is-layout-461897f4 > .wp-block-column.wp-block-column-is-layout-flow.is-layout-flow:nth-child(1)`
