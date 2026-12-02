# WCAG Violations Report for Bergens Tidende AS

**Timestamp:** 2026-12-02T20:29:53.811Z
**URL:** [https://www.bt.no/](https://www.bt.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 6

#### Affected Elements:

- `#feed > smart-frame > iframe[allowfullscreen=""][allowtransparency=""][allow="web-share"], li:nth-child(1) > a`
- `#feed > smart-frame > iframe[allowfullscreen=""][allowtransparency=""][allow="web-share"], li:nth-child(2) > a`
- `#feed > smart-frame > iframe[allowfullscreen=""][allowtransparency=""][allow="web-share"], li:nth-child(3) > a`
- `#feed > smart-frame > iframe[allowfullscreen=""][allowtransparency=""][allow="web-share"], li:nth-child(4) > a`
- `#feed > smart-frame > iframe[allowfullscreen=""][allowtransparency=""][allow="web-share"], li:nth-child(5) > a`
- `#feed > smart-frame > iframe[allowfullscreen=""][allowtransparency=""][allow="web-share"], li:nth-child(6) > a`

### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 1

#### Affected Elements:

- `#feed > smart-frame > iframe[allowfullscreen=""][allowtransparency=""][allow="web-share"]`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- `iframe[title="Julebyen (annonsørinnhold)"], a`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `.sch-datacontroller__text`
