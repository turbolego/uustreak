# WCAG Violations Report for Senja kommune

**Timestamp:** 2026-12-28T12:23:55.541Z
**URL:** [https://www.senja.kommune.no/](https://www.senja.kommune.no/)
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

- **Target:** `img`
  - **HTML:** `<img alt="Senja kommune" src="/handlers/bv.ashx/i97969034-462d-4d9f-ae15-ab72ec571707/6eb97logo-nasjonalparkkommune_farge.png">`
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
  - **HTML:** `<html lang="nb" style="--bc-primary-color-500: #004976; --bc-primary-color-400: #195B83; --bc-primary-color-300: #477B9B; --bc-primary-color-200: #7EA2B9; --bc-primary-color-100: #B1C7D5;">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 8

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl07_WebpartId_41_WebpartId_41_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$innhold$ctl07$WebpartId_41$WebpartId_41$txtSearch" type="text" id="ctl00_ctl00_ctl00_innhold_ctl07_WebpartId_41_WebpartId_41_txtSearch" class="js-liten-trigger-search" aria-label="Søketekst" placeholder="Hva …`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.top-boxes-upper`
  - **HTML:** `<div class="top-boxes top-boxes-upper">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.top-boxes-middle`
  - **HTML:** `<div class="top-boxes top-boxes-middle">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.top-boxes-lower`
  - **HTML:** `<div class="top-boxes top-boxes-lower">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_50 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Nyheter og kunngjøringer</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_50_WebpartId_50_hlLinkAlle" class="MargLink" href="/aktuelt/">Alle nyheter og kunngjøringer</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container-floating-notifications`
  - **HTML:** `<div class="container-floating-notifications" style="background: url("/images/1px_Black_Opacity_75.png");">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

