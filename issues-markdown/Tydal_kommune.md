# WCAG Violations Report for Tydal kommune

**Timestamp:** 2026-12-28T12:29:45.402Z
**URL:** [https://www.tydal.kommune.no/](https://www.tydal.kommune.no/)
**Total Violations:** 2

## Violation Details

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `a[data-id="2017"]`
  - **HTML:** `<a href="https://nb-no.facebook.com/tydalkommune/" data-id="2017" class="menyelement_1 external-link external"><span><span class="img"></span><span class="text">Følg oss på Facebook</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[data-id="2022"]`
  - **HTML:** `<a href="https://www.instagram.com/tydalkommune/?hl=nb" data-id="2022" class="menyelement_2 external-link external"><span><span class="img"></span><span class="text">Følg oss på Instagram</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 16

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl01_WebpartId_318_WebpartId_318_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$in..." type="text" id="ctl00_ctl00_ctl00_in..." class="js-liten-trigger-sea..." aria-label="Søketekst" placeholder="Hva kan vi hjelpe de..." style="width:610;" data-handled="true" autocomplete="off">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_319`
  - **HTML:** `<div class="webPart frontpage__service-menu-shortcuts accessible-title frontpage__service-menu--lower" id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_319">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_320 > .webPartInnhold > .vListe > .first.toplevel`
  - **HTML:** `<li class="toplevel first"><a href="https://www.tydal.kommune.no/tjenester/oppvekst-og-familie/" data-id="96037" class="menyelement_1"><span><span class="img"></span><span class="text">Oppvekst og familie</span></span></a></li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="455"] > span > .text`
  - **HTML:** `<span class="text">Helse og omsorg</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="458"] > span > .text`
  - **HTML:** `<span class="text">Kultur, idrett og fritid</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.menyelement_4 > span > .text`
  - **HTML:** `<span class="text">Næring</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.menyelement_5 > span > .text`
  - **HTML:** `<span class="text">Plan, bygg og eiendom</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_320 > .webPartInnhold > .vListe > .last.toplevel`
  - **HTML:** `<li class="toplevel last"><a href="https://www.tydal.kommune.no/tjenester/selvbetjening/kommunens-digitale-selvbetjentlosninger/" data-id="97619" class="menyelement_6"><span><span class="img"></span><span class="text">Selvbetjent</span></s…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_321`
  - **HTML:** `<div class="webPart view-all--services" id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_321">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_322 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt i kommunen</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.articles-in-category > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_322_WebpartId_322_hlLinkAlle" class="MargLink" href="/aktuelt/">Se flere aktuelle saker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bottom-boxes`
  - **HTML:** `<div class="bottom-boxes">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.footer-sole`
  - **HTML:** `<div class="footer-sole">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#vFact_audioFrame, #vfact_testaudio`
  - **HTML:** `<audio id="vfact_testaudio" controls=""> not supported</audio>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#vFact_audioFrame, h1`
  - **HTML:** `<h1>Her er framen</h1>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

