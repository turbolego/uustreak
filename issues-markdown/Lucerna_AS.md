# WCAG Violations Report for Lucerna AS

**Timestamp:** 2027-01-02T05:29:20.216Z
**URL:** [https://www.lucerna.no/](https://www.lucerna.no/)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 9

#### Affected Elements:

- `.home-entry.bot-cta > a[href$="priser"]`
- `#module-2 > .wrapper > ._w > ._m5.mid > .arrow-link-external.home-entry.bot-cta > a`
- `a[href$="lucerna.minstrøm.com/"]`
- `#module-5 > .wrapper > ._w > ._m5.mid > .home-entry.bot-cta > a`
- `.article-card._s6._l4:nth-child(1) > .article-card-in`
- `.article-card._s6._l4:nth-child(2) > .article-card-in`
- `.article-card._s6._l4:nth-child(3) > .article-card-in`
- `._xl4.ql:nth-child(2) > a`
- `._xl4.ql:nth-child(3) > a`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- `div[data-cm-view="default"] > .cm__content:nth-child(1)`
- `div[data-cm-view="default"] > .cm__content:nth-child(2)`
