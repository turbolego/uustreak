# WCAG Violations Report for BKK AS

**Timestamp:** 2026-12-14T21:37:08.525Z
**URL:** [https://www.bkk.no/](https://www.bkk.no/)
**Total Violations:** 5

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 15

#### Affected Elements:

- `a[aria-label="Se kart over strømstans"]`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(1)`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(2)`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(3)`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(4)`
- `a[href$="ekstremvaeret-amy"]`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(6)`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(7)`
- `a[href$="na-kommer-studentene"]`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(9)`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(10)`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(11)`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(12)`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(13)`
- `a[href$="maalerbytte"]`

### Form elements must have labels

- **Impact:** critical
- **Description:** Ensure every form element has a label
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label?application=playwright
- **Tags:** cat.forms, wcag2a, wcag412, section508, section508.22.n, TTv5, TT5.c, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.1.1
- **Count:** 3

#### Affected Elements:

- `#switch-cookie_cat_functional-slider`
- `#switch-cookie_cat_statistic-slider`
- `#switch-cookie_cat_marketing-slider`

### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#coiConsentBanner`

### Elements marked as presentational should be consistently ignored

- **Impact:** minor
- **Description:** Ensure elements marked as presentational do not have global ARIA or tabindex so that all screen readers ignore them
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/presentation-role-conflict?application=playwright
- **Tags:** cat.aria, best-practice, ACT
- **Count:** 6

#### Affected Elements:

- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(4) > .rc_link-card__content > .rc_link-card__image.rc_link-card__image--photo > img[aria-hidden="false"][height="800"][width="800"]`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(7) > .rc_link-card__content > .rc_link-card__image.rc_link-card__image--photo > img[aria-hidden="false"][height="800"][width="800"]`
- `a[href$="na-kommer-studentene"] > .rc_link-card__content > .rc_link-card__image.rc_link-card__image--photo > img[aria-hidden="false"][height="800"][width="800"]`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(9) > .rc_link-card__content > .rc_link-card__image.rc_link-card__image--photo > img[aria-hidden="false"][height="800"][width="800"]`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(11) > .rc_link-card__content > .rc_link-card__image.rc_link-card__image--photo > img[aria-hidden="false"][height="800"][width="800"]`
- `.rc_link-card.rc_link-card--nyhet.css-tf5rs8:nth-child(13) > .rc_link-card__content > .rc_link-card__image.rc_link-card__image--photo > img[aria-hidden="false"][height="800"][width="800"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 3

#### Affected Elements:

- `#skip-to-content`
- `.rc_text-appearance--h4`
- `.rc_alert_text`
