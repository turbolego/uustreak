# WCAG Violations Report for Enida AS

**Timestamp:** 2027-01-01T19:54:00.506Z
**URL:** [https://enida.no/](https://enida.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 8

#### Affected Elements:

- `.left-list._l6:nth-child(1) > p`
- `.left-list._l6:nth-child(2) > p`
- `.left-list._l6:nth-child(3) > p`
- `.left-list._l6:nth-child(4) > p`
- `.left-list._l6:nth-child(5) > p`
- `.left-list._l6:nth-child(6) > p`
- `.left-list._l6:nth-child(7) > p`
- `.left-list._l6:nth-child(8) > p`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.no-image._m4.article-card:nth-child(1) > .article-card-in > .content > .art-title > h5`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 12

#### Affected Elements:

- `.header-btn:nth-child(4)`
- `.bot-cta.home-entry > a[href$="norgespris"]`
- `#module-2 > .wrapper > ._w > ._m5.mid > .arrow-link-external.bot-cta.home-entry > a`
- `#module-3 > .wrapper > ._w > ._m5.mid > .arrow-link-external.bot-cta.home-entry > a`
- `.article-card._l4._s6:nth-child(1) > .article-card-in`
- `.article-card._l4._s6:nth-child(2) > .article-card-in`
- `.article-card._l4._s6:nth-child(3) > .article-card-in`
- `.no-image._m4.article-card:nth-child(1) > .article-card-in`
- `.no-image._m4.article-card:nth-child(2) > .article-card-in`
- `.no-image._m4.article-card:nth-child(3) > .article-card-in`
- `._xl4.ql:nth-child(2) > a`
- `._xl4.ql:nth-child(3) > a[target="_blank"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- `div[data-cm-view="default"] > .cm__content:nth-child(1)`
- `div[data-cm-view="default"] > .cm__content:nth-child(2)`
