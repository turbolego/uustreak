# WCAG Violations Report for Tolga kommune

**Timestamp:** 2026-12-28T07:49:36.373Z
**URL:** [https://www.tolga.kommune.no/](https://www.tolga.kommune.no/)
**Total Violations:** 4

## Violation Details

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_120 > .webPartInnhold > .il-heading.il-heading--h2:nth-child(1)`
  - **HTML:** `<h2 class="il-heading il-heading--h2">&nbsp;</h2>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `h4`
  - **HTML:** `<h4 class="artikkelTittel"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_51_WebpartId_51_rptArtikler_ctl01_hlLenke" href="/fokusnyhet/" tabindex="0" aria-hidden="false">Ny i Tolga?</a> </h4>`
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
  - **HTML:** `<img class="logo" src="/design/fartt/fartt/v2017/assets/images/tolga-logo.svg" alt="Tolga kommune">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 22

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl11_WebpartId_48_WebpartId_48_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$innhold$ctl11$WebpartId_48$WebpartId_48$txtSearch" type="text" id="ctl00_ctl00_ctl00_innhold_ctl11_WebpartId_48_WebpartId_48_txtSearch" class="js-liten-trigger-search" aria-label="Søketekst" data-handled="tru…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6816"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Booking saksbehandler</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href$="vidarheim.no/"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Booking Tolga kulturhus-Vidarheim, idrettsbygget og svømmehallen (Vidarheim.no)</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="13"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Skole og barnehage</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="13"] > span > .description`
  - **HTML:** `<span class="description">Skole, SFO, kulturskole, barnehage</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="22"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Kart, planer, bygg og eiendom</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="22"] > span > .description`
  - **HTML:** `<span class="description">Byggesak, planer, matrikkel</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="20"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Helse, omsorg, sosiale tjenester, krisesenter og barnevern</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="20"] > span > .description`
  - **HTML:** `<span class="description">Institusjon, NAV, barnevern, omsorg, krisesenter</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="24"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Kultur, idrett og fritid</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="24"] > span > .description`
  - **HTML:** `<span class="description">Bibliotek, fritidsklubb, svømmehall, museer</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="285"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Landbruk, næring, miljø, klima og energi</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="644"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Kommunaltekniske tjenester</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="745"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Økonomi, skatt, gebyrer og budsjett</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="920"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Om Tolga kommune</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2158"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Ledige stillinger</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2832"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Sjølbetjening, skjema</span>`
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

