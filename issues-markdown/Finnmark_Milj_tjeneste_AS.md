# WCAG Violations Report for Finnmark Miljøtjeneste AS

**Timestamp:** 2026-12-28T08:05:46.043Z
**URL:** [https://www.fimil.no/](https://www.fimil.no/)
**Total Violations:** 6

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(1) > .recyclecenter-article.list-view.card > a > .header.row > .col-xs-12 > h3`
  - **HTML:** `<h3>Havøysund Miljøstasjon</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `article[data-articleid="349"] > a[target="_self"] > div > h3[itemprop="headline"]`
  - **HTML:** `<h3 itemprop="headline">Renovasjon og åpningstider i julen</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Form elements should have a visible label

- **Impact:** serious
- **Description:** Ensure that every form element has a visible label and is not solely labeled using hidden labels, or the title or aria-describedby attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright
- **Tags:** cat.forms, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#placeholder-content-1 > .container-fluid > .row > .small-searchinput.simple-search.front-search > .tile-content > .search[action="https://www.fimil.no/sok/"][method="get"] > .searchfield > .row > .textinput > input[placeholder="Hva kan vi hjelpe deg med?"][title="Hva kan vi hjelpe deg med?"][name="q"]`
  - **HTML:** `<input placeholder="Hva kan vi hjelpe deg med?" title="Hva kan vi hjelpe deg med?" id="searchBar" tabindex="-1" type="text" name="q" value="">`
  - **Failure summary:** Fix all of the following: Only title used to generate label for form element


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

- **Target:** `.quick-mode`
  - **HTML:** `<nav class="tile-common standard-menu hidden-print float-xs-right nav-inline hidden-md-down quick-mode">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `a[href="#placeholder-collapse-top-1"]`
  - **HTML:** `<a href="#placeholder-collapse-top-1" data-toggle="collapse" class="toggler collapsed" aria-expanded="false" onclick="setTimeout(function() { document.getElementById('searchBar').focus(); });">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[href$="fimil.no/"]`
  - **HTML:** `<a href="https://www.fimil.no/"> <svg data-fileid="516" shape-rendering="auto" aria-hidden="true" role="presentation" xmlns="http://www.w3.org/2000/svg"><use xlink:href="#logo_fimil"></use></svg> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.facebook_link`
  - **HTML:** `<a href="https://www.facebook.com/finnmarkmiljotjeneste/?ref=br_rs" class="facebook_link">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col-sm-6.col-xs-12:nth-child(5) > a[href$="mailto:fimil@fimil.no"]`
  - **HTML:** `<a href="mailto:fimil@fimil.no"><svg class="icon"> <use xlink:href="#footer_contact_web"></use> </svg></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 26

#### Affected Elements:

- **Target:** `#billboard-2075`
  - **HTML:** `<div id="billboard-2075" class="tile-common billboard stretched-mode col-12 fimil-primary-design">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#placeholder-content-1 > .container-fluid > .row > .small-searchinput.simple-search.front-search > .tile-content > .search[action="https://www.fimil.no/sok/"][method="get"] > .searchfield > .row > .textinput`
  - **HTML:** `<div class="textinput"> <input placeholder="Hva kan vi hjelpe deg med?" title="Hva kan vi hjelpe deg med?" id="searchBar" tabindex="-1" type="text" name="q" value=""> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#sortere-soke-privat-inline-title`
  - **HTML:** `<div id="sortere-soke-privat-inline-title"><span id="soke-privat-title">Hva vil du sortere?</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#soke-privat-search-for`
  - **HTML:** `<input type="text" id="soke-privat-search-for" class="outside-me" value="" placeholder="Skriv inn hva du vil sortere og vi forteller deg hvordan">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#tile-2260 > .tile-content > .top-content`
  - **HTML:** `<div class="top-content"> <div class="headercontent"> <h1><span>Åpningstider</span></h1> </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(1) > .recyclecenter-article.list-view.card > a > .header.row`
  - **HTML:** `<div class="header row"> <div class="col-xs-12"> <h3>Havøysund Miljøstasjon</h3> </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(1) > .recyclecenter-article.list-view.card > a > .openinghours-container`
  - **HTML:** `<div class="openinghours-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(2) > .recyclecenter-article.list-view.card > a > .header.row`
  - **HTML:** `<div class="header row"> <div class="col-xs-12"> <h3>Hammernes Miljøstasjon</h3> </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(2) > .recyclecenter-article.list-view.card > a > .openinghours-container`
  - **HTML:** `<div class="openinghours-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(3) > .recyclecenter-article.list-view.card > a > .header.row`
  - **HTML:** `<div class="header row"> <div class="col-xs-12"> <h3>Gairasmoen Avfallsanlegg</h3> </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(3) > .recyclecenter-article.list-view.card > a > .openinghours-container`
  - **HTML:** `<div class="openinghours-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(4) > .recyclecenter-article.list-view.card > a > .header.row`
  - **HTML:** `<div class="header row"> <div class="col-xs-12"> <h3>Mannevarre Miljøstasjon</h3> </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(4) > .recyclecenter-article.list-view.card > a > .openinghours-container`
  - **HTML:** `<div class="openinghours-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(5) > .recyclecenter-article.list-view.card > a > .header.row`
  - **HTML:** `<div class="header row"> <div class="col-xs-12"> <h3>Snattvika Miljøstasjon</h3> </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(5) > .recyclecenter-article.list-view.card > a > .openinghours-container`
  - **HTML:** `<div class="openinghours-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(6) > .recyclecenter-article.list-view.card > a > .header.row`
  - **HTML:** `<div class="header row"> <div class="col-xs-12"> <h3>Normannseth Miljøstasjon</h3> </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-lg-4.col-print-4.col-md-6:nth-child(6) > .recyclecenter-article.list-view.card > a > .openinghours-container`
  - **HTML:** `<div class="openinghours-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#placeholder-content-5`
  - **HTML:** `<div id="placeholder-content-5" class="placeholder-content">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `h2`
  - **HTML:** `<h2>Finnmark miljøtjeneste</h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-sm-6.col-xs-12:nth-child(2) > p`
  - **HTML:** `<p>Laatasveien 40<br> 9700 Lakselv</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-sm-6.col-xs-12:nth-child(3) > p`
  - **HTML:** `<p>Industribygget<br> Laatasveien 40<br> 9700 Lakselv</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-sm-6.col-xs-12:nth-child(4) > p`
  - **HTML:** `<p><a href="tel:+4747864300">+47 478 64 300</a></p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-sm-6.col-xs-12:nth-child(5) > p`
  - **HTML:** `<p><a href="mailto:fimil@fimil.no">fimil@fimil.no</a></p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#body-22 > p`
  - **HTML:** `<p><a href="https://uustatus.no/nb/erklaringer/publisert/cc9f2e96-687a-469b-83ee-70164e8e590c">Tilgjengelighetserklæring (bokmål)&nbsp;</a></p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.privacy-link`
  - **HTML:** `<div class="privacy-link col-sm-12 col-md-6 text-md-right"> <a href="https://www.fimil.no/personvern/personvern-og-informasjonskapsler-article149-794.html">Personvern og informasjonskapsler</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.colofon`
  - **HTML:** `<div class="colofon col-sm-12 col-md-6 text-md-right">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

