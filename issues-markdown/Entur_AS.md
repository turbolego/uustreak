# WCAG Violations Report for Entur AS

**Timestamp:** 2027-01-02T05:15:53.502Z
**URL:** [https://entur.no/](https://entur.no/)
**Total Violations:** 4

## Violation Details

### Certain ARIA roles must contain particular children

- **Impact:** critical
- **Description:** Ensure elements with an ARIA role that require child roles contain them
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-required-children?application=playwright
- **Tags:** cat.aria, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- `.eds-grid--spacing-small`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 2

#### Affected Elements:

- `._button_1ylko_1`
- `._button_1yg6d_1`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `._header_14adf_18`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 15

#### Affected Elements:

- `.eds-navigation-card[href$="kart"][data-discover="true"] > .eds-navigation-card-header > .eds-navigation-card-header__content > .eds-navigation-card-header__title`
- `.eds-navigation-card[href$="kart"][data-discover="true"] > .eds-paragraph--margin-bottom.eds-paragraph`
- `.eds-grid--medium-4.eds-grid__item.eds-grid--small-12:nth-child(2) > .eds-navigation-card.eds-base-card > .eds-navigation-card-header > .eds-navigation-card-header__content > .eds-navigation-card-header__title`
- `.eds-grid--medium-4.eds-grid__item.eds-grid--small-12:nth-child(2) > .eds-navigation-card.eds-base-card > .eds-paragraph--margin-bottom.eds-paragraph`
- `.eds-navigation-card.eds-base-card[href$="om-entur"] > .eds-navigation-card-header > .eds-navigation-card-header__content > .eds-navigation-card-header__title`
- `.eds-navigation-card.eds-base-card[href$="om-entur"] > .eds-paragraph--margin-bottom.eds-paragraph`
- `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(1) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-media-card__text__title`
- `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(1) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-paragraph--margin-bottom.eds-paragraph`
- `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(2) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-media-card__text__title`
- `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(2) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-paragraph--margin-bottom.eds-paragraph`
- `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(3) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-media-card__text__title`
- `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(3) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-paragraph--margin-bottom.eds-paragraph`
- `._link_r7pcs_35`
- `.eds-h2--margin-bottom`
- `.eds-lead-paragraph`
