# WCAG Violations Report for Hafslund AS

**Timestamp:** 2027-01-01T19:59:07.059Z
**URL:** [https://www.hafslund.no/no](https://www.hafslund.no/no)
**Total Violations:** 2

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- `.bg-orange-400.border-orange-400.hover\:text-orange-400 > .md\:not-sr-only.sr-only`
- `.bg-orange-400.border-orange-400[data-sveltekit-reload="true"]:nth-child(1)`
- `.bg-orange-400.border-orange-400[data-sveltekit-reload="true"]:nth-child(2)`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `.bottom-0`
