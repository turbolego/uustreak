# WCAG Violations Report for Visit helgeland AS

**Timestamp:** 2026-12-28T12:32:24.074Z
**URL:** [https://visithelgeland.com/no/](https://visithelgeland.com/no/)
**Total Violations:** 8

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#declineButton`
  - **HTML:** `<button tabindex="0" onclick="CookieInformation.declineAllCategories()" aria-label="Avvis alle" id="declineButton" class="coi-banner__decline" role="alert" aria-atomic="true" style="display: flex;">Avvis alle</button>`
  - **Failure summary:** Fix any of the following: ARIA role alert is not allowed for given element


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `h5:nth-child(1)`
  - **HTML:** `<h5>For gjester</h5>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### <html> element must have a valid value for the lang attribute

- **Impact:** serious
- **Description:** Ensure the lang attribute of the <html> element has a valid value
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/html-lang-valid?application=playwright
- **Tags:** cat.language, wcag2a, wcag311, TTv5, TT11.a, EN-301-549, EN-9.3.1.1, ACT, RGAAv4, RGAA-8.4.1
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html class="no-js no-svg noScroll" lang=""nb-NO"" style="--goto-hub-button-background-color: #391211; --goto-hub-button-text-color: #FFFFFF; --goto-hub-button-radius: 50px; --goto-hub-badge-background-color: #D3EFF0; --goto-hub-badge-text…`
  - **Failure summary:** Fix all of the following: Value of lang attribute not included in the list of valid languages


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.pr-4`
  - **HTML:** `<img class="pr-4" height="61" src="https://visithelgeland.com/app/themes/visit-helgeland/assets/img/miljofyrtarn-logo-footer.jpg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#coiOverlay`
  - **HTML:** `<div id="coiOverlay" role="banner" aria-hidden="false" style="display: flex;">`
  - **Failure summary:** Fix any of the following: Document has more than one banner landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `#coiOverlay`
  - **HTML:** `<div id="coiOverlay" role="banner" aria-hidden="false" style="display: flex;">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

- **Target:** `.navbar-dark`
  - **HTML:** `<nav class="navbar navbar-expand-lg navbar-dark">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.wp-block-group > .wp-block-paragraph > a`
  - **HTML:** `<a href="https://visithelgeland.com/wp/wp-admin/post.php?post=1988&amp;action=edit#"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 84

#### Affected Elements:

- **Target:** `#jump_to_content`
  - **HTML:** `<a href="#content" id="jump_to_content">Jump to content</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.video-banner`
  - **HTML:** `<section class="video-banner alignfull">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.text_content:nth-child(1)`
  - **HTML:** `<section class="text_content"> <h1 class="wp-block-heading">Oppdag ditt Helgeland</h1> <p class="wp-block-paragraph"></p> </section>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.wp-block-media-text`
  - **HTML:** `<div class="wp-block-media-text alignwide has-media-on-the-right is-stacked-on-mobile" style="grid-template-columns:auto 38%">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.big-teaser.alignfull:nth-child(3)`
  - **HTML:** `<div class="big-teaser alignfull">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-row.card-deck.alignwide:nth-child(4) > .columns-3:nth-child(1) > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-row.card-deck.alignwide:nth-child(4) > .columns-3:nth-child(2) > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Snille toppturer"]`
  - **HTML:** `<a class="columns-3" href="https://visithelgeland.com/no/snille-toppturer/" title="Snille toppturer">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.big-teaser.alignfull:nth-child(5)`
  - **HTML:** `<div class="big-teaser alignfull">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Snøscooter"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/02/Snowmobile-trip-in-the-winter-mountains_Kristin-Folsland-Olsen-_-Visit-Helgeland_20889250-scaled-e1697627536166-768x362.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Snøscooter"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Hundekjøring"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2021/11/web-011910_Hans-Petter-Soerensen-_Visit-Helgeland-e1638454952556-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Hundekjøring"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Skitur, lysløyper og langrenn"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2023/02/Langrenn-pa-Sjamoen_Kristoffer-Mollevik-_-Visit-Helgeland_4638281_1920-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Skitur, lysløyper og langrenn"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cec5bf5 > .columns-4[title="Båttur med seilbåt eller RIB"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/05/Guidet-RIB_tur-med-Seloy-Kystferie_Kristoffer-Mollevik-_-Visit-Helgeland_3724962_1920-768x512.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cec5bf5 > .columns-4[title="Båttur med seilbåt eller RIB"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Alpinsenter"]`
  - **HTML:** `<a class="columns-4" href="https://visithelgeland.com/no/topics/vinteraktiviteter/alpinsenter/" title="Alpinsenter">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Nordlys på Helgeland"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2021/09/web-nordlys-traena_01_020219_foto-arvidsbaranovs_eaglewoodpictures-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Nordlys på Helgeland"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cec5bf5 > .columns-4[title="Badstuer"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2023/10/traena-badstue-naust-fasade-foto-moa-bjornson_1-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cec5bf5 > .columns-4[title="Badstuer"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Topptur på Helgeland"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/02/akaskidor_topptur-001_20250426_foto_MartinOlson-768x328.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Topptur på Helgeland"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Vinteraktiviteter"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2021/03/web-rana-rodassdalen_topptur_vinter_030319_foto-simon-fossheim_01-768x329.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Vinteraktiviteter"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.big-teaser.alignfull:nth-child(8)`
  - **HTML:** `<div class="big-teaser alignfull">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Gastronomiske opplevelser"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Kule og koselige kaféer"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Historiske spisesteder"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.big-teaser.alignfull:nth-child(10)`
  - **HTML:** `<div class="big-teaser alignfull">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Hotell og gjestegård"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Rorbu og sjøhus"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Campingplasser"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Feriehus og hytter"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.big-teaser.alignfull:nth-child(12)`
  - **HTML:** `<div class="big-teaser alignfull">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Lokale butikker"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Samisk kultur"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Museer på Helgeland"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.big-teaser.alignfull:nth-child(14)`
  - **HTML:** `<div class="big-teaser alignfull">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Finn reiseruter"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Oppdag reisemålene"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.big-teaser.alignfull:nth-child(16)`
  - **HTML:** `<div class="big-teaser alignfull">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4:nth-child(1) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/02/SETERGROTTA-FOTO-ROGER-BRENDHAGEN2-12968417_1920-768x512.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4:nth-child(1) > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4[title="Badstuer"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2023/10/traena-badstue-naust-fasade-foto-moa-bjornson_1-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4[title="Badstuer"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4:nth-child(3) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2024/10/Brevandring-andres-duran-73-169-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4:nth-child(3) > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4:nth-child(4) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/05/Sykkeltur-i-midnattssola-pa-Heroy-Kristoffer-Mollevik-Visit-Helgeland_3725195_1920-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4:nth-child(4) > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4[title="Båttur med seilbåt eller RIB"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/05/Guidet-RIB_tur-med-Seloy-Kystferie_Kristoffer-Mollevik-_-Visit-Helgeland_3724962_1920-768x512.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4[title="Båttur med seilbåt eller RIB"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Øyhopping på Helgelandskysten"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/05/Bike-ride-in-the-midnight-sun-on-Heroy-Kristoffer-Mollevik-Visit-Helgeland_3725198_1920-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Øyhopping på Helgelandskysten"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4:nth-child(7) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/05/Hi-North-Oyfjellet-og-Helgelandstrappa-Mosjoen-Broadstone-Visit-Helgeland-768x512.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-6b3256cee4c82 > .columns-4:nth-child(7) > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Terrengsykling på Helgeland"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2021/05/Terrengsykling-i-kveldssol-Kristoffer-Mollevik-Visit-Helgeland_3096642_1920-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Terrengsykling på Helgeland"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Fjellturer og fotturer"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2021/09/web-simskardet-borgefjell_01_150921_foto-kristoffermollevikvisithelgeland-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Fjellturer og fotturer"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Fugletitting"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/05/AErfugl_03-Hans-Petter-Sorensen-www.faroutfocus.no-Visit-Helgeland-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Fugletitting"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.columns-4:nth-child(11) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2020/07/b6744ac4-0032-43e1-baab-f036a71a8872-768x432.jpeg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.columns-4:nth-child(11) > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Kajakk på Helgelandskysten"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/05/Winter-paddling-in-a-kayak-at-Stott-in-Meloy-Emilie-Solbakken-Visit-Helgeland-169-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Kajakk på Helgelandskysten"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Rafting og elvepadling"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2024/02/rivernorth-rafting_broadstone-_-visit-helgeland_3814232_1920-16-9-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Rafting og elvepadling"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.columns-4:nth-child(14) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/05/Fishing-trip-with-Seloy-Kystferie-in-Heroy-Kristoffer-Mollevik-Visit-Helgeland_3724971_1920-1-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.columns-4:nth-child(14) > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Nasjonalparker på Helgeland"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
  - **HTML:** `<img decoding="async" src="https://visithelgeland.com/app/uploads/2022/05/Saltfjellet_Svartisen-nasjonalpark_Kristoffer-Mollevik-_-Visit-Helgeland_2998922_1920-768x432.jpg" class="card-img-top card-img" alt="...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Nasjonalparker på Helgeland"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.text_content:nth-child(18)`
  - **HTML:** `<section class="text_content"> <h2 class="wp-block-heading has-text-align-center" id="nar-vil-du-dra">Når vil du reise?</h2> </section>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Sommerferie på Helgeland"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Høstferie på Helgeland"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[title="Vinterferie på Helgeland"] > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.text_content:nth-child(20)`
  - **HTML:** `<section class="text_content"> <h2 class="wp-block-heading has-text-align-center">Hvordan vil du reise?</h2> </section>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-row.card-deck.alignwide:nth-child(21) > .columns-2:nth-child(1) > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card-row.card-deck.alignwide:nth-child(21) > .columns-2:nth-child(2) > .border-0.card > .card-under.card-body`
  - **HTML:** `<div class="card-body card-under">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#omvisithelgeland`
  - **HTML:** `<h2 class="wp-block-heading has-text-align-center" id="omvisithelgeland">Helgelands offisielle destinasjonsselskap</h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.text_content:nth-child(22) > .wp-block-paragraph:nth-child(2)`
  - **HTML:** `<p class="wp-block-paragraph">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.btn-more > span`
  - **HTML:** `<span>Vis hele teksten</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.align`
  - **HTML:** `<h2 class="text-center align">Utforsk Helgeland på kartet</h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

