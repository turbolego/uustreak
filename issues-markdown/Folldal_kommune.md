# WCAG Violations Report for Folldal kommune

**Timestamp:** 2026-12-28T08:07:45.690Z
**URL:** [https://www.folldal.kommune.no/](https://www.folldal.kommune.no/)
**Total Violations:** 4

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `h4`
  - **HTML:** `<h4 class="artikkelTittel"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_51_WebpartId_51_rptArtikler_ctl01_hlLenke" href="/fokusnyhet/" tabindex="0" aria-hidden="false">Velkommen til Folldal</a> </h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.logo`
  - **HTML:** `<img class="logo" src="/design/fartt/fartt/v2017/assets/images/folldal-logo.svg" alt="Hovedportal">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `a[data-id="4160"]`
  - **HTML:** `<a class="InnholdLinkTekst link-webpage " href="https://www.folldal.kommune.no/aktuelt/folldal-nasjonalparkkommune.2880.aspx" data-id="4160">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 20

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl11_WebpartId_48_WebpartId_48_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$innhold$ctl11$WebpartId_48$WebpartId_48$txtSearch" type="text" id="ctl00_ctl00_ctl00_innhold_ctl11_WebpartId_48_WebpartId_48_txtSearch" class="js-liten-trigger-search" aria-label="Søketekst" data-handled="tru…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="5042"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Nyheter og aktuelt</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="5043"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Aktivitetskalender</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="331"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Selvbetjening; Skjemaer, fakturainnsyn, MinSide, eDialog</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="326"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Helse, omsorg og sosiale tjenester</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="326"] > span > .description`
  - **HTML:** `<span class="description">Barnevern, folkehelse, helse, omsorg, NAV, vaksinering</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="13"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Skole, barnehage og flyktningetjenesten</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="13"] > span > .description`
  - **HTML:** `<span class="description">Skole, barnehage, kulturskole, PPT, flyktningetjenesten, voksenopplæring, VGS</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="327"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Kart, plan, bygg og eiendom</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="328"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Kommunaltekniske tjenester</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="329"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Næring, landbruk og miljø</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="24"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Kultur, idrett og fritid</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="330"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Økonomi, skatt og avgifter</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="5874"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Revidering av kommuneplanens arealdel - høring</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="1398"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Om Folldal kommune</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#Sone6000`
  - **HTML:** `<div id="Sone6000" class="zone Zone webPartZoneVertical">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#Sone7000`
  - **HTML:** `<div id="Sone7000" class="zone Zone webPartZoneVertical">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt i kommunen</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116_WebpartId_116_hlLinkAlle" class="MargLink" href="/aktuelt/">Gå til nyhetsarkiv</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

