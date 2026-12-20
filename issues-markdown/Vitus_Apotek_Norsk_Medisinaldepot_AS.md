# WCAG Violations Report for Vitus Apotek Norsk Medisinaldepot AS

**Timestamp:** 2026-12-20T05:09:46.183Z
**URL:** [https://www.vitusapotek.no/](https://www.vitusapotek.no/)
**Total Violations:** 6

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.campaign-banner__text.banner__text > .cms-content > h4`
  - **HTML:** `<h4>For et sterkt og sunt hår</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 9

#### Affected Elements:

- **Target:** `a[href$="cart"]`
  - **HTML:** `<a class="header-control" aria-label="Handlekurven din inneholder 0 elementer" href="/cart">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.cms-campaign-banners:nth-child(7) > .cms-campaign-banners__content.cms-banners > .campaign-banner--left.campaign-banner.banner:nth-child(1) > .campaign-banner__content-wrapper.banner__content-wrapper`
  - **HTML:** `<a class="campaign-banner__content-wrapper banner__content-wrapper" aria-label="VI+ medlemstilbud. 50% på utvalgt hudpleie fra Decubal Kun denne uken!. Kjøp nå" href="/kampanjetilbud/ukens-vi-medlemstilbud-w51-2026">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.cms-campaign-banners:nth-child(7) > .cms-campaign-banners__content.cms-banners > .campaign-banner--left.campaign-banner.banner:nth-child(2) > .campaign-banner__content-wrapper.banner__content-wrapper`
  - **HTML:** `<a class="campaign-banner__content-wrapper banner__content-wrapper" aria-label="40% på Priorin denne helgen For et sterkt og sunt hår. Se utvalget" href="/kampanjetilbud/priorin-helgetilbud-w51-2026">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="haruharu wonder. Se utvalget"]`
  - **HTML:** `<a class="campaign-banner__content-wrapper banner__content-wrapper" aria-label="haruharu wonder. Se utvalget" href="/vare-merker/haruharu-wonder">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="House of Dohwa. Se utvalget"]`
  - **HTML:** `<a class="campaign-banner__content-wrapper banner__content-wrapper" aria-label="House of Dohwa. Se utvalget" href="/vare-merker/house-of-dohwa">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Klairs. Se utvalget"]`
  - **HTML:** `<a class="campaign-banner__content-wrapper banner__content-wrapper" aria-label="Klairs. Se utvalget" href="/vare-merker/klairs">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.campaign-banner--centered.campaign-banner.banner:nth-child(1) > .campaign-banner__content-wrapper.banner__content-wrapper`
  - **HTML:** `<a href="https://www.vitusapo..." class="campaign-banner__con..." aria-label="VI+ fast medlemstilb...">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.campaign-banner--centered.campaign-banner.banner:nth-child(2) > .campaign-banner__content-wrapper.banner__content-wrapper`
  - **HTML:** `<a href="https://www.vitusapo..." class="campaign-banner__con..." aria-label="VI+ fast medlemstilb...">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.campaign-banner__content-wrapper.banner__content-wrapper[href$="intimpleie"]`
  - **HTML:** `<a class="campaign-banner__content-wrapper banner__content-wrapper" aria-label="VI+ fast medlemstilbud. 2 for 30% på nesten all intimpleie Gjelder ved kjøp av 2 eller flere. Plukk & miks. Medlemstilbud. Se utvalget" href="/intimpleie">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.cms-recomendations:nth-child(6) > .recommendations > div > .carousel[aria-roledescription="carousel"][role="region"]`
  - **HTML:** `<div class="carousel" role="region" aria-roledescription="carousel">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.nav-desktop__list`
  - **HTML:** `<ul class="nav-desktop__list">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: [role=none]


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `.header__skip-link`
  - **HTML:** `<a href="#main__content" class="header__skip-link">Hopp til hovedinnhold</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.announcement-bar`
  - **HTML:** `<div class="announcement-bar" style="--announcement-bar-bg-color:#FFF6E0;--announcement-bar-txt-color:#222222">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.footer-banner > .banner__cover-link`
  - **HTML:** `<a class="banner__cover-link" aria-label="Visste du at vi setter influensavaksine i apotek? Farmasøyt kan skrive ut resept på influensavaksine i apotek. Bestill time til vaksinering i Helseboka.. Bestill time" href="/tjenester/vaksine-hos-…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.footer-banner > .banner__content-wrapper > .banner__text > .cms-content`
  - **HTML:** `<div class="cms-content"><p><strong>Visste du at vi setter influensavaksine i apotek? </strong></p><p>Farmasøyt kan skrive ut resept på influensavaksine i apotek. Bestill time til vaksinering i Helseboka.</p></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks


### Scrollable region must have keyboard access

- **Impact:** serious
- **Description:** Ensure elements that have scrollable content are accessible by keyboard in Safari
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/scrollable-region-focusable?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag211, wcag213, TTv5, TT4.a, EN-301-549, EN-9.2.1.1, EN-9.2.1.3, RGAAv4, RGAA-7.3.2
- **Count:** 2

#### Affected Elements:

- **Target:** `.cms-recomendations:nth-child(6) > .recommendations > div > .carousel[aria-roledescription="carousel"][role="region"] > .carousel__wrapper > .carousel__container > .carousel__slides`
  - **HTML:** `<ul class="carousel__slides">`
  - **Failure summary:** Fix any of the following: Element should have focusable content Element should be focusable

- **Target:** `.cms-recomendations:nth-child(13) > .recommendations > div > .carousel[aria-roledescription="carousel"][role="region"] > .carousel__wrapper > .carousel__container > .carousel__slides`
  - **HTML:** `<ul class="carousel__slides">`
  - **Failure summary:** Fix any of the following: Element should have focusable content Element should be focusable

