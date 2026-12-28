# WCAG Violations Report for Nordmøre og Romsdal brann og redning IKS

**Timestamp:** 2026-12-28T07:51:21.087Z
**URL:** [https://www.norbr.no//](https://www.norbr.no//)
**Total Violations:** 3

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.custom-logo > img`
  - **HTML:** `<img alt="Nordmøre og Romsdal brann og redning IKS" src="/handlers/bv.ashx/i8cd35213-6b8f-45c6-b22e-f85363cd2f51/logo-m-tekst.png">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb" style="height: 100%;">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 16

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl07_WebpartId_395_WebpartId_395_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$innhold$ctl07$WebpartId_395$WebpartId_395$txtSearch" type="text" id="ctl00_ctl00_ctl00_innhold_ctl07_WebpartId_395_WebpartId_395_txtSearch" class="js-liten-trigger-search" aria-label="Søketekst" placeholder="…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#Sone5000`
  - **HTML:** `<div id="Sone5000" class="zone Zone webPartZoneVertical">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_399 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Tjenester</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_399 > .webPartInnhold > .vListe > .toplevel:nth-child(1)`
  - **HTML:** `<li class="toplevel"><a href="https://www.norbr.no/alle-tjenester/feiing-og-tilsyn/" data-id="14161" class=""><span><span class="img"></span><span class="text" role="heading" aria-level="3">Feiing og tilsyn</span></span></a></li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_399 > .webPartInnhold > .vListe > .toplevel:nth-child(2)`
  - **HTML:** `<li class="toplevel"><a href="https://www.norbr.no/alle-tjenester/bal-og-grilling/" data-id="14162" class=""><span><span class="img"></span><span class="text" role="heading" aria-level="3">Bål og grilling</span></span></a></li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_399 > .webPartInnhold > .vListe > .toplevel:nth-child(3)`
  - **HTML:** `<li class="toplevel"><a href="https://www.norbr.no/alle-tjenester/meld-inn-arrangement-eller-overnatting/" data-id="14164" class=""><span><span class="img"></span><span class="text" role="heading" aria-level="3">Meld inn arrangement eller …`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_399 > .webPartInnhold > .vListe > .toplevel:nth-child(4)`
  - **HTML:** `<li class="toplevel"><a href="https://www.norbr.no/alle-tjenester/fyrverkeri/" data-id="14163" class=""><span><span class="img"></span><span class="text" role="heading" aria-level="3">Fyrverkeri</span></span></a></li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_399 > .webPartInnhold > .vListe > .toplevel:nth-child(5)`
  - **HTML:** `<li class="toplevel"><a href="https://www.norbr.no/alle-tjenester/brannsikkerhet/" data-id="14166" class=""><span><span class="img"></span><span class="text" role="heading" aria-level="3">Brannsikkerhet</span></span></a></li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_399 > .webPartInnhold > .vListe > .toplevel:nth-child(6)`
  - **HTML:** `<li class="toplevel"><a href="https://www.norbr.no/alle-tjenester/boligalarm-med-direktevarsling/" data-id="14167" class=""><span><span class="img"></span><span class="text" role="heading" aria-level="3">Boligalarm med direktevarsling</spa…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_399 > .webPartInnhold > .vListe > .toplevel:nth-child(7)`
  - **HTML:** `<li class="toplevel"><a href="https://www.norbr.no/alle-tjenester/trygg-hjemme/" data-id="18970" class=""><span><span class="img"></span><span class="text" role="heading" aria-level="3">Trygg hjemme</span></span></a></li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.toplevel:nth-child(8)`
  - **HTML:** `<li class="toplevel"><a href="https://www.norbr.no/alle-tjenester/brannvesenets-kursoversikt/" data-id="14169" class=""><span><span class="img"></span><span class="text" role="heading" aria-level="3">Kursoversikt</span></span></a></li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.toplevel:nth-child(9)`
  - **HTML:** `<li class="toplevel"><a href="https://www.norbr.no/alle-tjenester/slik-blir-du-brannkonstabel/" data-id="14168" class=""><span><span class="img"></span><span class="text" role="heading" aria-level="3">Slik blir du brannkonstabel</span></sp…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_400`
  - **HTML:** `<div class="webPart frontpage__service-menu frontpage__service-menu--lower" id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_400">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_403 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_403_WebpartId_403_hlLinkAlle" class="MargLink" href="/aktuelt/">Se alle saker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

