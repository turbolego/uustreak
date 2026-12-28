# WCAG Violations Report for Indre Agder og Telemark avfallsselskap IKS

**Timestamp:** 2026-12-28T07:44:02.876Z
**URL:** [https://www.iata.no/?lang=no_NO](https://www.iata.no/?lang=no_NO)
**Total Violations:** 9

## Violation Details

### ARIA input fields must have an accessible name

- **Impact:** serious
- **Description:** Ensure every ARIA input field has an accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-input-field-name?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, TTv5, TT5.c, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.slick-track`
  - **HTML:** `<div class="slick-track" role="listbox" style="opacity: 1; width: 1280px; transform: translate3d(0px, 0px, 0px);">`
  - **Failure summary:** Fix any of the following: aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element has no title attribute


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `.tile:nth-child(2) > .infoCircle > a`
  - **HTML:** `<a href="https://www.iata.no/vare-gjenvinningsstasjonar/langmoen-avfallsanlegg-article201-857.html"><svg shape-rendering="auto" aria-hidden="true" role="presentation" xmlns="http://www.w3.org/2000/svg"><use xmlns:xlink="http://www.w3.org/1…`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.3 (foreground color: #00a350, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.tile:nth-child(3) > .infoCircle > a`
  - **HTML:** `<a href="https://www.iata.no/vare-gjenvinningsstasjonar/stormo-avfallspark-article202-857.html"><svg shape-rendering="auto" aria-hidden="true" role="presentation" xmlns="http://www.w3.org/2000/svg"><use xmlns:xlink="http://www.w3.org/1999/…`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.3 (foreground color: #00a350, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.tile:nth-child(4) > .infoCircle > a`
  - **HTML:** `<a href="https://www.iata.no/vare-gjenvinningsstasjonar/stemmen-gjenvinningsstasjon-article203-857.html">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.3 (foreground color: #00a350, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.btn`
  - **HTML:** `<a href="https://www.iata.no/nyhetsarkiv/" target="_self" class="btn btn-primary btn-sm col-xs-10 offset-xs-1 col-lg-2 offset-lg-5">Se arkivsaker</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.3 (foreground color: #ffffff, background color: #00a350, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `article[data-articleid="401"] > a[target="_self"] > div > h3`
  - **HTML:** `<h3 itemprop="headline">Vegar gror igjen</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.companyLogo > img`
  - **HTML:** `<img src="https://www.iata.no/getfile.php/13619-1493378662/SVG/logo_emblem_iata.svg%20%28thumbnail%29.svg" loading="lazy">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="no" prefix="dcterms: http://purl.org/dc/terms/#; og: http://ogp.me/ns/website#">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.container > .quick-mode.nav-inline.standard-menu`
  - **HTML:** `<nav class="tile-common standard-menu hidden-print float-xs-right nav-inline hidden-md-down quick-mode">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 10

#### Affected Elements:

- **Target:** `a[href="#placeholder-collapse-top-1"]`
  - **HTML:** `<a href="#placeholder-collapse-top-1" data-toggle="collapse" class="toggler collapsed" aria-expanded="false" onclick="setTimeout(function() { document.getElementById('searchBar').focus(); });">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col-xs-6.col-md-3.shortcut_button:nth-child(1) > .button-wrapper > .col-xs-12[target="_self"]`
  - **HTML:** `<a href="https://www.iata.no/ta-kontakt-angaende-kjop-av-kompostjord/category822.html" target="_self" class="col-xs-12">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col-xs-6.col-md-3.shortcut_button:nth-child(2) > .button-wrapper > .col-xs-12[target="_self"]`
  - **HTML:** `<a href="https://www.iata.no/slam/category824.html" target="_self" class="col-xs-12"> <svg shape-rendering="auto" aria-hidden="true" role="presentation" xmlns="http://www.w3.org/2000/svg"><use xlink:href="#icon_shortcut_sludge"></use></svg…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col-xs-6.col-md-3.shortcut_button:nth-child(3) > .button-wrapper > .col-xs-12[target="_self"]`
  - **HTML:** `<a href="https://www.iata.no/abc-for-kjeldesortering-og-sorteringsguide/category826.html" target="_self" class="col-xs-12">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col-xs-6.col-md-3.shortcut_button:nth-child(4) > .button-wrapper > .col-xs-12[target="_self"]`
  - **HTML:** `<a href="https://www.iata.no/endre-behaldar/category828.html" target="_self" class="col-xs-12">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col-xs-6.col-md-3.shortcut_button:nth-child(5) > .button-wrapper > .col-xs-12[target="_self"]`
  - **HTML:** `<a href="https://www.iata.no/henting-farleg-avfall/category853.html" target="_self" class="col-xs-12">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col-xs-6.col-md-3.shortcut_button:nth-child(6) > .button-wrapper > .col-xs-12[target="_self"]`
  - **HTML:** `<a href="https://www.iata.no/info-til-smabarnsfamiliar/category855.html" target="_self" class="col-xs-12">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col-xs-6.col-md-3.shortcut_button:nth-child(7) > .button-wrapper > .col-xs-12[target="_self"]`
  - **HTML:** `<a href="https://www.iata.no/for-hytteeigarar/category876.html" target="_self" class="col-xs-12">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.facebook_link`
  - **HTML:** `<a href="https://www.facebook.com/iataiks" class="facebook_link">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[itemprop="url"]`
  - **HTML:** `<a href="https://www.iata.no/bunntekst/logo-article245-112.html" itemprop="url">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.article-wrapper`
  - **HTML:** `<div class="article-wrapper dark slick-slide slick-current slick-active" data-slick-index="0" aria-hidden="false" tabindex="-1" role="option" aria-describedby="slick-slide00" style="width: 1280px;">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 17

#### Affected Elements:

- **Target:** `.logo`
  - **HTML:** `<div class="tile-common logo navbar-brand col-xs-8 col-lg-3 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#openingHours`
  - **HTML:** `<div id="openingHours" class="tile-common articlelist full-list ordinary-list col-xs-12" data-autocollapse="true">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#shortcut_header`
  - **HTML:** `<div id="shortcut_header"><h1>Kva ser du etter?</h1></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#tile-2078 > .tile-content > .top-content`
  - **HTML:** `<div class="top-content"> <div class="headercontent"> <h1><span>Informasjon</span></h1> </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-articleid="401"] > a[target="_self"] > figure`
  - **HTML:** `<figure class="thumbnail list-thumbnail-default ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-articleid="401"] > a[target="_self"] > div > h3`
  - **HTML:** `<h3 itemprop="headline">Vegar gror igjen</h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-articleid="401"] > a[target="_self"] > div > .digest[itemprop="description"]`
  - **HTML:** `<div class="digest" itemprop="description"><p>Buskar og tre veks godt no. For at vi skal kunne kome fram til dykk utan skade på køyretøya våre, er det viktig at det ikkje heng greiner eller buskar ut i vegen eller vegskuldra.</p></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-articleid="346"] > a[target="_self"] > figure`
  - **HTML:** `<figure class="thumbnail list-thumbnail-default ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-articleid="346"] > a[target="_self"] > div > h3`
  - **HTML:** `<h3 itemprop="headline">Sortering av glas- og metallemballasje</h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-articleid="346"] > a[target="_self"] > div > .digest[itemprop="description"]`
  - **HTML:** `<div class="digest" itemprop="description"><p>Sorting of glass and metal packaging</p></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-articleid="320"] > a[target="_self"] > figure`
  - **HTML:** `<figure class="thumbnail list-thumbnail-default ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-articleid="320"] > a[target="_self"] > div > h3`
  - **HTML:** `<h3 itemprop="headline">Hytterenovasjon og kjeldesortering</h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-articleid="320"] > a[target="_self"] > div > .digest[itemprop="description"]`
  - **HTML:** `<div class="digest" itemprop="description"><p>Dei siste åra kan vi gledeleg sjå tilbake på auka og stor aktivitet i hyttefelta rundt om i kommunane våre. Mange har lange helger og feriar på hytta eller fritidsbustaden sin, sommar som vinte…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bottomlink`
  - **HTML:** `<div class="bottomlink hidden-print"> <a href="https://www.iata.no/nyhetsarkiv/" target="_self" class="btn btn-primary btn-sm col-xs-10 offset-xs-1 col-lg-2 offset-lg-5">Se arkivsaker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.clickable`
  - **HTML:** `<div class="clickable main-content-only tile-common article-banner col-lg-6 stripped-design companyLogoBannerTile ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.contactInfoBannerTile`
  - **HTML:** `<div class="main-content-only tile-common article-banner col-lg-6 stripped-design contactInfoBannerTile ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#coretrek-footer`
  - **HTML:** `<div id="coretrek-footer">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

