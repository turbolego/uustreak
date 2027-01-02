# WCAG Violations Report for Entur AS

**Timestamp:** 2027-01-02T05:15:53.502Z
**URL:** [https://entur.no/](https://entur.no/)
**Total Violations:** 4

## Violation Details

### Certain ARIA roles must contain particular children

- **Impact:** critical
- **Description:** Ensure elements with an ARIA role that require child roles contain them
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-required-children?application=playwright
- **Tags:** cat.aria, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.eds-grid--spacing-small`
  - **HTML:** `<div class="eds-grid eds-grid__container eds-grid--spacing-small eds-grid--spacing-row-undefined" role="feed">`
  - **Failure summary:** Fix any of the following: Element has children which are not allowed: h3


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 2

#### Affected Elements:

- **Target:** `._button_1ylko_1`
  - **HTML:** `<button class="eds-icon-button _button_1ylko_1 eds-icon-button--size-medium" aria-disabled="false" aria-label="Kjøp enkelt- eller periodebillett">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `._button_1yg6d_1`
  - **HTML:** `<button class="eds-icon-button _button_1yg6d_1 eds-icon-button--size-medium" aria-disabled="false" aria-label="Åpne menyen.">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `._header_14adf_18`
  - **HTML:** `<nav class="_header_14adf_18">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 15

#### Affected Elements:

- **Target:** `.eds-navigation-card[href$="kart"][data-discover="true"] > .eds-navigation-card-header > .eds-navigation-card-header__content > .eds-navigation-card-header__title`
  - **HTML:** `<span class="eds-navigation-card-header__title"><span class="eds-h3">Kart og avganger</span></span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.eds-navigation-card[href$="kart"][data-discover="true"] > .eds-paragraph--margin-bottom.eds-paragraph`
  - **HTML:** `<p class="eds-paragraph eds-paragraph--margin-bottom">Se avganger fra stoppesteder, eller finn sparkesykler og bysykler i kartet.</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.eds-grid--medium-4.eds-grid__item.eds-grid--small-12:nth-child(2) > .eds-navigation-card.eds-base-card > .eds-navigation-card-header > .eds-navigation-card-header__content > .eds-navigation-card-header__title`
  - **HTML:** `<span class="eds-navigation-card-header__title"><span class="eds-h3">Tog i Europa</span></span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.eds-grid--medium-4.eds-grid__item.eds-grid--small-12:nth-child(2) > .eds-navigation-card.eds-base-card > .eds-paragraph--margin-bottom.eds-paragraph`
  - **HTML:** `<p class="eds-paragraph eds-paragraph--margin-bottom">Få informasjon om Interrail, togtilbudet i Europa og avvik.</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.eds-navigation-card.eds-base-card[href$="om-entur"] > .eds-navigation-card-header > .eds-navigation-card-header__content > .eds-navigation-card-header__title`
  - **HTML:** `<span class="eds-navigation-card-header__title"><span class="eds-h3">Om Entur</span></span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.eds-navigation-card.eds-base-card[href$="om-entur"] > .eds-paragraph--margin-bottom.eds-paragraph`
  - **HTML:** `<p class="eds-paragraph eds-paragraph--margin-bottom">Les om Entur, hva vi gjør og reiseplanleggeren vår.</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(1) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-media-card__text__title`
  - **HTML:** `<h3 class="eds-h3 eds-media-card__text__title"><a tabindex="0" class="eds-media-card__text__title-link" href="https://om.entur.no/aktuelle-saker/gjor-et-kupp-pa-interrail-pass-for-jul">Gjør et kupp på Interrail-pass før jul</a></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(1) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-paragraph--margin-bottom.eds-paragraph`
  - **HTML:** `<p class="eds-paragraph eds-paragraph--margin-bottom">Hva med å legge en uforglemmelig togferie under treet i år? </p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(2) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-media-card__text__title`
  - **HTML:** `<h3 class="eds-h3 eds-media-card__text__title"><a tabindex="0" class="eds-media-card__text__title-link" href="https://om.entur.no/aktuelle-saker/enda-flere-flybusser-i-entur-appen">Enda flere flybusser i Entur-appen!</a></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(2) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-paragraph--margin-bottom.eds-paragraph`
  - **HTML:** `<p class="eds-paragraph eds-paragraph--margin-bottom">Nå blir det enda enklere å kombinere fly, buss, bane og tog på reisen. Entur utvider samarbeidet med NOR-WAY Bussekspress, og billetter til åtte nye flybussruter er nå tilgjengelige på …`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(3) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-media-card__text__title`
  - **HTML:** `<h3 class="eds-h3 eds-media-card__text__title"><a tabindex="0" class="eds-media-card__text__title-link" href="https://om.entur.no/aktuelle-saker/na-kommer-nye-og-mer-moderne-billettautomater">Nå kommer nye og mer moderne billettautomater</…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.grid-item.eds-grid--medium-4.eds-grid__item:nth-child(3) > .eds-media-card._card_r7pcs_23.eds-base-card > .eds-media-card__text > .eds-paragraph--margin-bottom.eds-paragraph`
  - **HTML:** `<p class="eds-paragraph eds-paragraph--margin-bottom">Entur fornyer billettautomatene på norske togstasjoner. Fra og med uke 41 kommer automater som gjør det enklere og raskere å kjøpe riktig togbillett, og som er bedre utformet for flere.…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `._link_r7pcs_35`
  - **HTML:** `<a class="eds-link _link_r7pcs_35" href="https://om.entur.no/aktuelle-saker/">Alle saker</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.eds-h2--margin-bottom`
  - **HTML:** `<h2 class="eds-h2 eds-h2--margin-bottom">Lag bruker og reis sømløst!</h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.eds-lead-paragraph`
  - **HTML:** `<p class="eds-lead-paragraph">Når du oppretter en bruker hos Entur vil reisen din bli enda mer effektiv. Du kan blant annet legge til favorittlinjene dine, betalingskort og varslinger. Brukeren din funker både her på nett og i Entur-appen!…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

