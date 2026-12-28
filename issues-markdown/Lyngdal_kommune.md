# WCAG Violations Report for Lyngdal kommune

**Timestamp:** 2026-12-28T12:28:21.695Z
**URL:** [https://lyngdal.kommune.no/](https://lyngdal.kommune.no/)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 4

#### Affected Elements:

- **Target:** `.mr-lg-6.mr-3.d-inline-block > button[data-target="#translate-collapse"][aria-controls="translate-collapse"][aria-label="toggle googletranslate"]`
  - **HTML:** `<button class="align-middle text-da..." data-toggle="collapse" data-target="#translate-collapse" aria-expanded="false" aria-controls="translate-collapse" aria-label="toggle googletransla...">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `button[data-target="#listen-to-text"]`
  - **HTML:** `<button class="align-middle text-da..." data-toggle="collapse" data-target="#listen-to-text" aria-expanded="false" aria-controls="listen-to-text" aria-label="toggle listen to tex...">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.header__top-row > .container > .py-5.row > .top-links.col-7.col-sm-8 > .align-text-center.text-right > .header__buttons.header__topnav__button.px-1`
  - **HTML:** `<button class="align-middle btn font-weight-normal header__buttons header__topnav__button px-1 px-sm-3 px-lg-5 rounded-0 ml-3 mb-1 mb-sm-0 icon--closed-open" data-toggle="collapse" data-target="#mega-menu" aria-controls="mega-menu" aria-ex…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.d-md-block.d-none > .border-white.btn-primary.to-top`
  - **HTML:** `<button class="btn btn-primary to-top border-white" style="font-size: 19px;" data-toggle="collapse" data-target="#mega-menu" aria-controls="mega-menu" aria-expanded="false" aria-label="Toggle navigation">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Form elements should have a visible label

- **Impact:** serious
- **Description:** Ensure that every form element has a visible label and is not solely labeled using hidden labels, or the title or aria-describedby attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright
- **Tags:** cat.forms, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#search__input--id`
  - **HTML:** `<input type="text" id="search__input--id" class="search__input" title="Skriv spørsmålet ditt her" value="" placeholder="Hva lurer du på?">`
  - **Failure summary:** Fix all of the following: Only title used to generate label for form element

