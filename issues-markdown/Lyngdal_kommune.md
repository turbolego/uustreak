# WCAG Violations Report for Lyngdal kommune

**Timestamp:** 2027-01-01T20:07:53.086Z
**URL:** [https://lyngdal.kommune.no/](https://lyngdal.kommune.no/)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 4

#### Affected Elements:

- `.mr-lg-6.mr-3.d-inline-block > button[data-target="#translate-collapse"][aria-controls="translate-collapse"][aria-label="toggle googletranslate"]`
- `button[data-target="#listen-to-text"]`
- `.header__top-row > .container > .py-5.row > .top-links.col-7.col-sm-8 > .align-text-center.text-right > .header__buttons.header__topnav__button.px-1`
- `.d-md-block.d-none > .border-white.btn-primary.to-top`

### Form elements should have a visible label

- **Impact:** serious
- **Description:** Ensure that every form element has a visible label and is not solely labeled using hidden labels, or the title or aria-describedby attributes
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright
- **Tags:** cat.forms, best-practice
- **Count:** 1

#### Affected Elements:

- `#search__input--id`
