# WCAG Violations Report for Ulstein kommune

**Timestamp:** 2027-01-02T08:55:01.659Z
**URL:** [https://www.ulstein.kommune.no/](https://www.ulstein.kommune.no/)
**Total Violations:** 5

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 8

#### Affected Elements:

- **Target:** `#main-menu-toggle > span`
  - **HTML:** `<span>Meny</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.83 (foreground color: #008ac9, background color: #ffffff, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_314_WebpartId_314_btnSearch`
  - **HTML:** `<input type="submit" name="ctl00$ctl00$ctl00$innhold$ctl08$WebpartId_314$WebpartId_314$btnSearch" value="Søk" id="ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_314_WebpartId_314_btnSearch" data-handled="true">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.83 (foreground color: #ffffff, background color: #008ac9, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_rptArtikler_ctl01_hlLink > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">30.12.2026</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.86 (foreground color: #777777, background color: #edeef2, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_rptArtikler_ctl02_hlLink > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">30.12.2026</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.86 (foreground color: #777777, background color: #edeef2, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_rptArtikler_ctl03_hlLink > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">30.12.2026</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.86 (foreground color: #777777, background color: #edeef2, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_rptArtikler_ctl04_hlLink > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">25.12.2026</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.86 (foreground color: #777777, background color: #edeef2, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_rptArtikler_ctl05_hlLink > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">18.12.2026</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.86 (foreground color: #777777, background color: #edeef2, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_hlLinkAlle`
  - **HTML:** `<a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_hlLinkAlle" class="MargLink" href="/aktuelt/">Sjå fleire saker</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.83 (foreground color: #008ac9, background color: #ffffff, font size: 13.5pt (18px), font weight: bold). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `h3`
  - **HTML:** `<h3 class="tittel">Sei di meining om framtida til Herøy, Sande og Ulstein</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `img[alt="Ulstein kommune"]`
  - **HTML:** `<img alt="Ulstein kommune" src="/handlers/bv.ashx/ib6bd46e4-2f39-4785-8bd2-ef5c1c75ab07/ulsteinvapen_gull-removebg-preview-1.png">`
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
  - **HTML:** `<html lang="nn" style="--innsyn-primary-theme-color: #003B5C; --innsyn-primary-contrast-color: #ffffff; --innsyn-primary-neutral-color: #fff5d7; --innsyn-secondary-theme-color: #1f7cb0; --innsyn-secondary-contrast-color: #141423; --innsyn-…`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 7

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_314_WebpartId_314_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$innhold$ctl08$WebpartId_314$WebpartId_314$txtSearch" type="text" id="ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_314_WebpartId_314_txtSearch" class="js-liten-trigger-search" aria-label="Søketekst" placeholder="…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_315`
  - **HTML:** `<div class="webPart frontpage__shortcut-menu" id="ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_315">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_320 > .webPartInnhold > .container.articles-in-category > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#Sone5001`
  - **HTML:** `<div id="Sone5001" class="zone Zone webPartZoneVertical">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323 > .webPartInnhold > .container.articles-in-category > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_323_WebpartId_323_hlLinkAlle" class="MargLink" href="/aktuelt/">Sjå fleire saker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

