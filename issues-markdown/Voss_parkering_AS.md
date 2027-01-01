# WCAG Violations Report for Voss parkering AS

**Timestamp:** 2027-01-01T20:32:48.769Z
**URL:** [https://www.vossparkering.no/](https://www.vossparkering.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- `.bg-farge5`

### Document should not have more than one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.mt-20`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.mt-20`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 11

#### Affected Elements:

- `.pt-0`
- `.pb-0.lg\:pb-0.\32 xl\:pb-0:nth-child(4)`
- `.bg-none:nth-child(5)`
- `.pb-0.lg\:pb-0.\32 xl\:pb-0:nth-child(8)`
- `.bg-inherit.text-inherit.py-20:nth-child(9)`
- `.pb-0.lg\:pb-0.\32 xl\:pb-0:nth-child(10)`
- `#block-13320`
- `.pb-0.lg\:pb-0.\32 xl\:pb-0:nth-child(12)`
- `form > .flex-col.flex:nth-child(1)`
- `form > .flex-col.flex:nth-child(2)`
- `.col-span-full`
