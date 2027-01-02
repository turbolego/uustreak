# WCAG Violations Report for Moss kommune

**Timestamp:** 2027-01-02T05:33:09.074Z
**URL:** [https://www.moss.kommune.no/](https://www.moss.kommune.no/)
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

- **Target:** `.default-logo--desktop > .logo[alt="Hovedportal"]`
  - **HTML:** `<img class="logo" src="/Design/moss_kommune/moss/v2022/assets/images/logo-moss.svg" alt="Hovedportal">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 5

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb" style="--innsyn-primary-theme-color: #0a3f51; --innsyn-primary-contrast-color: #FFFFFF; --innsyn-primary-neutral-color: #c2d6ee; --innsyn-secondary-theme-color: #f9a4ce; --innsyn-secondary-contrast-color: #00000; --innsyn-s…`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark

- **Target:** `iframe[title="Raffle launcher button"], html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark

- **Target:** `iframe[title="Raffle launcher"], html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark

- **Target:** `iframe[title="Raffle feedback"], html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark

- **Target:** `iframe[title="Raffle intro banner"], html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 24

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl01_WebpartId_232 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span>Hei! Hva kan vi hjelpe deg med?</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl01_WebpartId_232_WebpartId_232_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$in..." type="text" id="ctl00_ctl00_ctl00_in..." class="js-liten-trigger-sea..." aria-label="Søketekst" placeholder="Eks. Sosiale tjenest..." data-handled="true" autocomplete="off">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-16.has-description.toplevel:nth-child(1)`
  - **HTML:** `<li class="toplevel icon-artboard-16 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-32.has-description.toplevel`
  - **HTML:** `<li class="toplevel icon-artboard-32 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-67.has-description.toplevel`
  - **HTML:** `<li class="toplevel icon-artboard-67 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-41`
  - **HTML:** `<li class="toplevel icon-artboard-41 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-59.has-description.toplevel`
  - **HTML:** `<li class="toplevel icon-artboard-59 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-49.has-description.toplevel`
  - **HTML:** `<li class="toplevel icon-artboard-49 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-28.has-description.toplevel`
  - **HTML:** `<li class="toplevel icon-artboard-28 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-44.has-description.toplevel`
  - **HTML:** `<li class="toplevel icon-artboard-44 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-74.has-description.toplevel:nth-child(9)`
  - **HTML:** `<li class="toplevel icon-artboard-74 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-38.has-description.toplevel`
  - **HTML:** `<li class="toplevel icon-artboard-38 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-55.has-description.toplevel`
  - **HTML:** `<li class="toplevel icon-artboard-55 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.icon-artboard-16.has-description.toplevel:nth-child(12)`
  - **HTML:** `<li class="toplevel icon-artboard-16 has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#Sone5001`
  - **HTML:** `<div id="Sone5001" class="zone Zone webPartZoneVertical">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl07_WebpartId_210 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="9"] > .container.articles-in-category > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="9"] > .container.articles-in-category > .webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl07_WebpartId_210_WebpartId_210_rptItems_ctl01_ucDisplayControl_hlLinkAlle" class="MargLink" href="/aktuelt/">Se alle nyheter</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl07_WebpartId_461 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span>Høringer og kunngjøringer</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="481"] > .container.articles-in-category > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="481"] > .container.articles-in-category > .webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl07_WebpartId_461_WebpartId_461_rptItems_ctl01_ucDisplayControl_hlLinkAlle" class="MargLink" href="/horinger-og-kunngjoringer/">Alle saker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.politic-field`
  - **HTML:** `<div class="wrapper-inner wrapper-inner--full-width politic-field responsive-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.project-field`
  - **HTML:** `<div class="wrapper-inner wrapper-inner--full-width project-field responsive-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container-floating-notifications`
  - **HTML:** `<div class="container-floating-notifications" style="background: url("/images/1px_Black_Opacity_75.png");">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

