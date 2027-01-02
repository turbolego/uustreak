# WCAG Violations Report for Rendalen kommune

**Timestamp:** 2027-01-02T08:46:36.768Z
**URL:** [https://www.rendalen.kommune.no/](https://www.rendalen.kommune.no/)
**Total Violations:** 5

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 5

#### Affected Elements:

- **Target:** `#main-menu-toggle > span`
  - **HTML:** `<span>Meny</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.48 (foreground color: #ffffff, background color: #ae634b, font size: 13.8pt (18.4px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_115_WebpartId_115_webPart_lnkSearch > span`
  - **HTML:** `<span>Vis alle</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.48 (foreground color: #ae634b, background color: #ffffff, font size: 13.8pt (18.4px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116_WebpartId_116_rptArtikler_ctl01_hlLink > .tittel`
  - **HTML:** `<span class="tittel">Åpningstider Koppang apotek i jula</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.48 (foreground color: #ae634b, background color: #ffffff, font size: 16.8pt (22.4px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116_WebpartId_116_rptArtikler_ctl02_hlLink > .tittel`
  - **HTML:** `<span class="tittel">Åpningstider jula 2026 - Rendalen kommune</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.48 (foreground color: #ae634b, background color: #ffffff, font size: 16.8pt (22.4px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116_WebpartId_116_hlLinkAlle`
  - **HTML:** `<a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl05_WebpartId_116_WebpartId_116_hlLinkAlle" class="MargLink" href="/aktuelt/">Gå til nyhetsarkiv</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.48 (foreground color: #ae634b, background color: #ffffff, font size: 13.8pt (18.4px), font weight: normal). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `h4`
  - **HTML:** `<h4 class="artikkelTittel">`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `img[alt="Rendalen kommune"]`
  - **HTML:** `<img alt="Rendalen kommune" src="/handlers/bv.ashx/icf918fa0-34e2-4a08-9fa9-fa2004c02139/logo-rendalen-kommune.png">`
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
  - **HTML:** `<html lang="nb" style="--innsyn-primary-theme-color: #1672ac; --innsyn-primary-contrast-color: #FFFFFF; --innsyn-primary-neutral-color: #E7ECEA; --innsyn-secondary-theme-color: #c7e3f4; --innsyn-secondary-contrast-color: #141423; --innsyn-…`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 25

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl11_WebpartId_48_WebpartId_48_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$innhold$ctl11$WebpartId_48$WebpartId_48$txtSearch" type="text" id="ctl00_ctl00_ctl00_innhold_ctl11_WebpartId_48_WebpartId_48_txtSearch" class="js-liten-trigger-search" aria-label="Søketekst" data-handled="tru…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="429"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Om Rendalen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="429"] > span > .description`
  - **HTML:** `<span class="description">Koronavirus, fakta, kontaktinf., stillinger, postjournal, turistinf., beredskap, vigsel, politikk</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="13"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Oppvekst</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="13"] > span > .description`
  - **HTML:** `<span class="description">Barnehage, skole, SFO, svømmehaller, voksenopplæring, flyktningtjeneste</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="376"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Helse, omsorg, Nav og koronavaksinasjon</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="376"] > span > .description`
  - **HTML:** `<span class="description">Koronavirus, sykehjem, hjemmetjeneste, legekontor, helsestasjon, psykiatri, fysioterapi, Nav, krisesenter, barnevern</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="380"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Kart, plan, bygg og eiendom</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="380"] > span > .description`
  - **HTML:** `<span class="description">Kart, oppmåling, byggesak, planer, gebyrer, avgifter</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="378"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Kommunaltekniske tjenester</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="378"] > span > .description`
  - **HTML:** `<span class="description">Vei, vann, avløp, brannvern, feiing, avfall, renovasjon, gebyrer</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="381"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Næring, landbruk og naturforvaltning</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="381"] > span > .description`
  - **HTML:** `<span class="description">Skogbruk, jordbruk, landbruk, næring, eiendoms- og naturforvaltning</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="377"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Kultur, bibliotek og fritid</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="377"] > span > .description`
  - **HTML:** `<span class="description">Kulturkontor, bibliotek, Ungdommens hus, bygdemuseum, priser, lag/foreninger</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2293"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Økonomi, skatt og gebyrer</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2293"] > span > .description`
  - **HTML:** `<span class="description">Budsjett, skatt, krav, leverandørfaktura, eiendomsskatt, avgifter/gebyrer</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="448"] > span > .text[role="heading"][aria-level="2"]`
  - **HTML:** `<span class="text" role="heading" aria-level="2">Mest brukte tjenester</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="448"] > span > .description`
  - **HTML:** `<span class="description">Koronaviruset, postjournal, møtedokumenter, ledige stillinger, beredskap</span>`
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

- **Target:** `.container-floating-notifications`
  - **HTML:** `<div class="container-floating-notifications" style="background: url("/images/1px_Black_Opacity_75.png");">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

