# WCAG Violations Report for Sunnfjord kommune

**Timestamp:** 2027-01-02T08:52:29.129Z
**URL:** [https://www.sunnfjord.kommune.no/](https://www.sunnfjord.kommune.no/)
**Total Violations:** 2

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.default-logo--desktop > .logo[alt="Sunnfjord kommune"]`
  - **HTML:** `<img class="logo" src="/design/sunnfjord_kommune/Sunnfjord/v2024/assets/images/logo-sunnfjord.svg" alt="Sunnfjord kommune">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 9

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl06_WebpartId_672 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Velkommen! Kva ser du etter i dag?</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl06_WebpartId_672_WebpartId_672_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$innhold$ctl06$WebpartId_672$WebpartId_672$txtSearch" type="text" id="ctl00_ctl00_ctl00_innhold_ctl06_WebpartId_672_WebpartId_672_txtSearch" class="js-liten-trigger-search" aria-label="Søketekst" placeholder="…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl06_WebpartId_673`
  - **HTML:** `<div class="webPart wp-shortcut-links" id="ctl00_ctl00_ctl00_innhold_ctl06_WebpartId_673">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl06_WebpartId_676`
  - **HTML:** `<div class="webPart wp-highlight-message" id="ctl00_ctl00_ctl00_innhold_ctl06_WebpartId_676">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.top-boxes`
  - **HTML:** `<div class="top-boxes">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_667 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt frå kommunen</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_667_WebpartId_667_hlLinkAlle" class="MargLink" href="/aktuelt-fra-kommunen/">Vis alle aktuelle saker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bottom-boxes`
  - **HTML:** `<div class="bottom-boxes">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

