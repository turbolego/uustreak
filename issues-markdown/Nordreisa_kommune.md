# WCAG Violations Report for Nordreisa kommune

**Timestamp:** 2027-01-01T20:12:54.590Z
**URL:** [https://www.nordreisa.kommune.no/](https://www.nordreisa.kommune.no/)
**Total Violations:** 5

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 6

#### Affected Elements:

- `.view-header > a[href$="nyheter"]`
- `.card--article_node_teaser.card.card--grid-item:nth-child(3) > .article__link > .card__copy > .field-ingress`
- `a[href$="kalender"]`
- `p > span > a[rel="noopener"][target="_blank"]`
- `.cm-btn-decline`
- `.cm-btn-success`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 16

#### Affected Elements:

- `a[href="/node/245"]`
- `a[href="/node/231"]`
- `a[href="/node/289"]`
- `a[href$="avfallsservice.no/"]`
- `a[href="/node/259"]`
- `a[href="/node/296"]`
- `a[href="/node/232"]`
- `a[href="/node/280"]`
- `a[href="/node/306"]`
- `a[href="/node/39"]`
- `a[href="/node/282"]`
- `a[href="/node/286"]`
- `.has-4-columns.wp-block-columns:nth-child(9) > .is-25-column.wp-block-column:nth-child(1) > .is-style-arrow.wp-block-rm-gutenberg-landingpage-builder-tile > .tile__link[aria-label="Link (opens in a new window)"]`
- `a[href="/node/308"]`
- `a[href="/node/293"]`
- `.has-4-columns.wp-block-columns:nth-child(9) > .is-25-column.wp-block-column:nth-child(4) > .is-style-arrow.wp-block-rm-gutenberg-landingpage-builder-tile > .tile__link[aria-label="Link (opens in a new window)"]`

### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `header`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `header`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `#main-content`
