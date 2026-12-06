# WCAG Violations Report for Travel Retail Norway AS

**Timestamp:** 2026-12-06T05:38:54.011Z
**URL:** [https://www.tax-free.no/no/](https://www.tax-free.no/no/)
**Total Violations:** 9

## Violation Details

### ARIA dialog and alertdialog nodes should have an accessible name

- **Impact:** serious
- **Description:** Ensure every ARIA dialog and alertdialog node has an accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#trn-popover-5`
  - **HTML:** `<div _ngcontent-ng-c2946294479="" class="trn-floating trn-popover-frame" data-placement="bottom" id="trn-popover-5" tabindex="-1" role="dialog" style="position: absolute; max-height: 680.75px; max-width: 1280px; transform: translate3d(953.…`
  - **Failure summary:** Fix any of the following: aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element has no title attribute


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.media-banner_container_text-position_BOTTOM_LEFT > .size_MEDIUM.fw-900.title`
  - **HTML:** `<h3 _ngcontent-ng-c2412726223="" class="title fw-900 size_MEDIUM">Velvære til jul</h3>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.85 (foreground color: #ffffff, background color: #cebca0, font size: 24.0pt (32px), font weight: bold). Expected contrast ratio of 3:1

- **Target:** `.media-banner_container_text-position_BOTTOM_LEFT > .subtitle.size_LARGE`
  - **HTML:** `<h4 _ngcontent-ng-c2412726223="" class="subtitle size_LARGE">Håndsåpe og håndkrem</h4>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.85 (foreground color: #ffffff, background color: #cebca0, font size: 18.0pt (24px), font weight: normal). Expected contrast ratio of 3:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `.media-banner_container_text-position_BOTTOM_RIGHT.media-banner_container_content-alignment_LEFT.media-banner_container_text-theme_LIGHT > .subtitle.size_LARGE`
  - **HTML:** `<h4 _ngcontent-ng-c2412726223="" class="subtitle size_LARGE">Oppdag BOSS</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `.leading-base`
  - **HTML:** `<h4 _ngcontent-ng-c2283970732="" class="text-sm leading-base"> Vi har valgt Oslo (OSL) for deg </h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 41

#### Affected Elements:

- **Target:** `.header.button[aria-label="Butikkvelger"]`
  - **HTML:** `<button _ngcontent-ng-c1237775694="" trn-link="" type="button" class="trn-link button header ab-version_1" aria-label="Butikkvelger" aria-expanded="false">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.page-header > .FavoriteProductsSlot.has-components[position="FavoriteProductsSlot"] > trn-wish-list-icon > .wishlist-icon-button[aria-label="Se mine favoritter"][href$="wishlists"]`
  - **HTML:** `<a _ngcontent-ng-c817857935="" class="trn-tooltip-host wishlist-icon-button ab-version_1" aria-label="Se mine favoritter" href="/no/wishlists">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.media-banner_wrapper_section-LEFT.media-banner_wrapper[_ngcontent-ng-c2412726223=""] > .media-banner_link[href$="gaveideer"][title="KJØP NÅ"]`
  - **HTML:** `<a _ngcontent-ng-c2412726223="" class="media-banner_link" aria-label="Julegavesett fra Prada, Charlotte Tilbury og Yves Saint Laurent i et snødekt vinterlandskap." title="KJØP NÅ" href="/no/category1000/gaveideer" target="_self">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_20 > trn-product-card:nth-child(1) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Smash! XXL Smash 79,90 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_20 > trn-product-card:nth-child(2) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Biotherm Oil Therapy Body Lotion Biotherm 235,00 N…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_20 > trn-product-card:nth-child(3) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Freia Melkesjokolade Freia 45,00 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_20 > trn-product-card:nth-child(4) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Ferrero Rocher Ferrero Rocher 149,90 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_20 > trn-product-card:nth-child(5) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven M&M'S Peanuts 800g M&M 159,90 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_20 > trn-product-card:nth-child(6) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven M XXL Bag Freia 99,90 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_20 > trn-product-card:nth-child(7) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Freia Kvikk Lunsj Freia 89,90 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_20 > trn-product-card:nth-child(8) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Toblerone Milk Bar Toblerone 175,00 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.Section2A > trn-click-and-collect-card > section > .card > .card__content[_ngcontent-ng-c2178495239=""] > .card__steps-block[_ngcontent-ng-c2178495239=""] > .card__steps[_ngcontent-ng-c2178495239=""] > trn-airport-pill > .pill[aria-label="Butikkvelger"][_ngcontent-ng-c3902919230=""]`
  - **HTML:** `<button _ngcontent-ng-c3902919230="" type="button" class="pill text-sm leading-xs" aria-label="Butikkvelger">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_22 > trn-product-card:nth-child(1) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Giorgio Armani Stronger with You Intensely Eau de …`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_22 > trn-product-card:nth-child(2) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Boss Hugo Dark Blue Eau de Toilette 75 ml Boss 349…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_22 > trn-product-card:nth-child(3) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Versace Eros Flame Eau de Parfum 100 ml Versace 1 …`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_22 > trn-product-card:nth-child(4) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Yves Saint Laurent L Homme Eau de Toilette 100 ml …`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_22 > trn-product-card:nth-child(5) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Dior Sauvage Extrait Parfum 50 ml Dior 1 799,00 NO…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_22 > trn-product-card:nth-child(6) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Calvin Klein CK Free Eau de Toilette 100 ml Calvin…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_22 > trn-product-card:nth-child(7) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Calvin Klein Obsession for Men Eau de Toilette 125…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_22 > trn-product-card:nth-child(8) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Jean Paul Gaultier Le Male Eau de Pafum 125 ml Jea…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_22 > trn-product-card:nth-child(9) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Versace Pour Homme Eau de Toilette 100 ml Versace …`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_24 > trn-product-card:nth-child(1) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Clinique Moisture Surge Ultra Hydration Face Care …`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_24 > trn-product-card:nth-child(2) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Ritual of Sakura Body Care Set Rituals 215,00 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_24 > trn-product-card:nth-child(3) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Summer Fridays Sweet Pink Duo Lipstick Set Summer …`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_24 > trn-product-card:nth-child(4) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Sol de Janeiro Beija Flor Jet Set Sol de Janeiro 3…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_24 > trn-product-card:nth-child(5) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven After Eight After Eight 85,00 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_24 > trn-product-card:nth-child(6) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Lancôme Mascara Set Lancôme 249,00 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_24 > trn-product-card:nth-child(7) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Ralph Lauren Big Pony Pink Eau de Toilette 40 ml P…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_24 > trn-product-card:nth-child(8) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Freia I love Norway Melkehjerter Freia 59,90 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#scrollable_viewport_24 > trn-product-card:nth-child(9) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Rituals Homme Body Care Set Rituals 435,00 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `trn-product-card:nth-child(10) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Rituals Ayurveda Body Care Set Rituals 435,00 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `trn-product-card:nth-child(11) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Summer Fridays Jet lag Set Summer Fridays 379,00 N…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `trn-product-card:nth-child(12) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Lindt Assorted Lindor Lindt 239,90 NOK">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `trn-product-card:nth-child(13) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Anthon Berg Tivoli Chocolate Happiness Anthon Berg…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `trn-product-card:nth-child(14) > .product[_ngcontent-ng-c3803406788=""] > .product-controls[_ngcontent-ng-c3803406788=""] > .trn-button--primary.trn-button--small.justify-between`
  - **HTML:** `<button _ngcontent-ng-c3803406788="" type="button" trn-button="" size="small" class="trn-button w-100 justify-between trn-button--primary trn-button--small" aria-label="Legg i handlekurven Sprekenhus Oriental Plum Body Care Set Sprekenhus …`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Oppdag BOSS"]`
  - **HTML:** `<a _ngcontent-ng-c2412726223="" class="media-banner_link" aria-label="Oppdag BOSS" title="KJØP NÅ" href="/no/merker/3116/boss" target="_self">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Sprekenhus julesett"]`
  - **HTML:** `<a _ngcontent-ng-c2412726223="" class="media-banner_link" aria-label="Sprekenhus julesett" title="KJØP NÅ" href="/no/merker/8870/sprekenhus" target="_self">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `trn-article:nth-child(1) > .primary > div[_ngcontent-ng-c3571807832=""] > .article-link[_ngcontent-ng-c3571807832=""] > .fw-600[_ngcontent-ng-c3571807832=""][trn-link=""]`
  - **HTML:** `<a _ngcontent-ng-c3571807832="" trn-link="" class="trn-link fw-600 text-base" aria-label="Les artikkel Drikke til lutefisk" href="/no/tips-og-trender/mat-drikke/lutefisk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `trn-article:nth-child(2) > .primary > div[_ngcontent-ng-c3571807832=""] > .article-link[_ngcontent-ng-c3571807832=""] > .fw-600[_ngcontent-ng-c3571807832=""][trn-link=""]`
  - **HTML:** `<a _ngcontent-ng-c3571807832="" trn-link="" class="trn-link fw-600 text-base" aria-label="Les artikkel Drikke til pinnekjøtt" href="/no/tips-og-trender/mat-drikke/pinnekjott">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Les artikkel Drikke til ribbe"]`
  - **HTML:** `<a _ngcontent-ng-c3571807832="" trn-link="" class="trn-link fw-600 text-base" aria-label="Les artikkel Drikke til ribbe" href="/no/tips-og-trender/mat-drikke/ribbe">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `li[_ngcontent-ng-c2459223974=""]:nth-child(2) > trn-shop-selector-link > .button[aria-label="Butikkvelger"][_ngcontent-ng-c1237775694=""]`
  - **HTML:** `<button _ngcontent-ng-c1237775694="" trn-link="" type="button" class="trn-link button" aria-label="Butikkvelger" aria-expanded="false">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.cx-header`
  - **HTML:** `<header _ngcontent-ng-c172432603="" class="cx-header">`
  - **Failure summary:** Fix any of the following: Document has more than one banner landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `.cx-header`
  - **HTML:** `<header _ngcontent-ng-c172432603="" class="cx-header">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

- **Target:** `trn-footer-links-navigation > nav[aria-label="Navigasjon i bunntekst"]`
  - **HTML:** `<nav _ngcontent-ng-c3440730459="" class="navigation" aria-label="Navigasjon i bunntekst">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 31

#### Affected Elements:

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1620594"][href$="smash-xxl"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1620594" href="/no/product1620594/smash-xxl">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1580999"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1580999" href="/no/product1580999/biotherm-oil-therapy-body-lotion">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1625509"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1625509" href="/no/product1625509/freia-melkesjokolade">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="82593"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="82593" href="/no/product82593/ferrero-rocher">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1687774"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1687774" href="/no/product1687774/mms-peanuts-800g">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1001913"][href$="m-xxl-bag"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1001913" href="/no/product1001913/m-xxl-bag">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1374037"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1374037" href="/no/product1374037/freia-kvikk-lunsj">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1688861"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1688861" href="/no/product1688861/toblerone-milk-bar">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1356917"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1356917" href="/no/product1356917/giorgio-armani-stronger-with-you-intensely-eau-de-parfum-100-ml">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="74639"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="74639" href="/no/product74639/boss-hugo-dark-blue-eau-de-toilette-75-ml">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1350008"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1350008" href="/no/product1350008/versace-eros-flame-eau-de-parfum-100-ml">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="834697"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="834697" href="/no/product834697/yves-saint-laurent-l-homme-eau-de-toilette-100-ml">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1783468"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1783468" href="/no/product1783468/dior-sauvage-extrait-parfum-50-ml">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="214435"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="214435" href="/no/product214435/calvin-klein-ck-free-eau-de-toilette-100-ml">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="69683"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="69683" href="/no/product69683/calvin-klein-obsession-for-men-eau-de-toilette-125-ml">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1454006"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1454006" href="/no/product1454006/jean-paul-gaultier-le-male-eau-de-pafum-125-ml">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="954878"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="954878" href="/no/product954878/versace-pour-homme-eau-de-toilette-100-ml">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1473380"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1473380" href="/no/product1473380/clinique-moisture-surge-ultra-hydration-face-care-set">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1664905"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1664905" href="/no/product1664905/ritual-of-sakura-body-care-set">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1773594"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1773594" href="/no/product1773594/summer-fridays-sweet-pink-duo-lipstick-set">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1584678"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1584678" href="/no/product1584678/sol-de-janeiro-beija-flor-jet-set">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1435997"][href$="after-eight"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1435997" href="/no/product1435997/after-eight">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1505521"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1505521" href="/no/product1505521/lancome-mascara-set">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1730044"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1730044" href="/no/product1730044/ralph-lauren-big-pony-pink-eau-de-toilette-40-ml">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1625512"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1625512" href="/no/product1625512/freia-i-love-norway-melkehjerter">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1786790"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1786790" href="/no/product1786790/rituals-homme-body-care-set">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1786749"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1786749" href="/no/product1786749/rituals-ayurveda-body-care-set">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1773585"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1773585" href="/no/product1773585/summer-fridays-jet-lag-set">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="737753"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="737753" href="/no/product737753/lindt-assorted-lindor">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1752535"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1752535" href="/no/product1752535/anthon-berg-tivoli-chocolate-happiness">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.image-wrapper[_ngcontent-ng-c3803406788=""] > .link-reset[data-scarabitem="1805041"]`
  - **HTML:** `<a _ngcontent-ng-c3803406788="" tabindex="-1" class="link-reset" data-scarabitem="1805041" href="/no/product1805041/sprekenhus-oriental-plum-body-care-set">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 2

#### Affected Elements:

- **Target:** `bam-playlist, bam-player[video-id="puv_eHD8q3pySbLhMDaxyVDhyC"], .has-preview.wrapper[role="button"]`
  - **HTML:** `<div class="wrapper has-preview" tabindex="0" role="button">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.

- **Target:** `bam-playlist, bam-player[video-id="puv_wcjPeir9SacUpcig1WckEf"], .has-preview.wrapper[role="button"]`
  - **HTML:** `<div class="wrapper has-preview" tabindex="0" role="button">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `trn-skip-content`
  - **HTML:** `<trn-skip-content _ngcontent-ng-c172432603="" tag="main-content" _nghost-ng-c3643981190=""><a _ngcontent-ng-c3643981190="" class="skip-content" href="/no/#main-content">Hopp til innhold</a><!----></trn-skip-content>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

