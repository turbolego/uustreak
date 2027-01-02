# WCAG Violations Report for Alarmsentralen IKS

**Timestamp:** 2027-01-02T08:47:01.266Z
**URL:** [https://www.alarmsentralen.com/](https://www.alarmsentralen.com/)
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

- **Target:** `img[alt="Alarmsentralen"]`
  - **HTML:** `<img alt="Alarmsentralen" src="/handlers/bv.ashx/i68a971d9-50d0-461e-8bb3-c2ab2f8e422f/cad0alogoo.jpg">`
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
  - **HTML:** `<html lang="nn" style="--bc-primary-color-500: #333333; --bc-primary-color-400: #474747; --bc-primary-color-300: #6B6B6B; --bc-primary-color-200: #979797; --bc-primary-color-100: #C0C0C0; height: 100%;">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 8

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_728 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span>Hei! Kva kan vi hjelpe deg med?</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_728_WebpartId_728_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$in..." type="text" id="ctl00_ctl00_ctl00_in..." class="js-liten-trigger-sea..." aria-label="Søketekst" placeholder="Søk i heile nettstad..." data-handled="true">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.middle-boxes`
  - **HTML:** `<div class="middle-boxes middle-boxes--upper">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.focus-field`
  - **HTML:** `<div class="focus-field responsive-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl06_WebpartId_723 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span>Nyheter</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl06_WebpartId_723_WebpartId_723_hlLinkAlle" class="MargLink" href="/nyheter/">Alle saker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl06_WebpartId_735`
  - **HTML:** `<div class="webPart wp-calendar" id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl06_WebpartId_735">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

