# WCAG Violations Report for Statens Arbeidsmiljøinstitutt

**Timestamp:** 2027-01-02T05:42:34.513Z
**URL:** [https://stami.no/](https://stami.no/)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.menu-toggle`
  - **HTML:** `<button class="menu-toggle stami-button" aria-controls="primary-menu" aria-expanded="false" aria-haspopup="true" aria-label="Hovedmeny">Meny</button>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `.skip-link`
  - **HTML:** `<a class="skip-link screen-reader-text" href="#content" tabindex="0">Gå videre til hovedinnholdet</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.site-logo`
  - **HTML:** `<div class="site-logo"> <a href="https://stami.no/" title="Gå til forsiden"> <img id="brand-logo" src="https://stami.no/wp-content/themes/stami/dist/images/stami-pos.svg" alt="STAMI"> </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.header-search__link`
  - **HTML:** `<a class="header-search__link stami-button" href="https://stami.no/sok/"> <span class="header-search__icon header-search__icon--magnifying-glass"></span> <span class="header-search__text">Søk</span> </a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#dk_nb_container`
  - **HTML:** `<div id="dk_nb_container" class="dk_nb_container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

