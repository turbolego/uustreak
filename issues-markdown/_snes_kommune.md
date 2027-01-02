# WCAG Violations Report for Åsnes kommune

**Timestamp:** 2027-01-02T08:48:23.653Z
**URL:** [https://www.asnes.kommune.no/](https://www.asnes.kommune.no/)
**Total Violations:** 4

## Violation Details

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 3

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl04_WebpartId_49 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span></span> </h2>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl11_WebpartId_73 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span></span> </h2>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl12_WebpartId_77 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span></span> </h2>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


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


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb" style="height: 100%;">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 23

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl03_WebpartId_41`
  - **HTML:** `<div class="webPart accessible-title" id="ctl00_ctl00_ctl00_innhold_ctl03_WebpartId_41">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_82 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span>Tjenester</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="39"] > span > .text[role="heading"][aria-level="3"]`
  - **HTML:** `<span class="text" role="heading" aria-level="3">Barn og utdanning</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="40"] > span > .text[role="heading"][aria-level="3"]`
  - **HTML:** `<span class="text" role="heading" aria-level="3">Kultur, idrett og fritid</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="41"] > span > .text[role="heading"][aria-level="3"]`
  - **HTML:** `<span class="text" role="heading" aria-level="3">Tekniske tjenester</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="42"] > span > .text[role="heading"][aria-level="3"]`
  - **HTML:** `<span class="text" role="heading" aria-level="3">Skatt, gebyr og avgifter</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="43"] > span > .text[role="heading"][aria-level="3"]`
  - **HTML:** `<span class="text" role="heading" aria-level="3">Helse, omsorg og velferd</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="44"] > span > .text[role="heading"][aria-level="3"]`
  - **HTML:** `<span class="text" role="heading" aria-level="3">Planer</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="45"] > span > .text[role="heading"][aria-level="3"]`
  - **HTML:** `<span class="text" role="heading" aria-level="3">Næring og landbruk</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_83`
  - **HTML:** `<div class="webPart below-service-menu accessible-title" id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_83">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container > ul > li:nth-child(1)`
  - **HTML:** `<li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `li:nth-child(2) > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">18.12.2026</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl02_hlLink`
  - **HTML:** `<a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl02_hlLink" class="MargLink" href="/nyheter/kom-med-forslag-til-ungdommens-kulturstipend.13704.aspx">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `li:nth-child(3) > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">17.12.2026</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl03_hlLink`
  - **HTML:** `<a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl03_hlLink" class="MargLink" href="/nyheter/les-av-vannmalerstanden.3886.aspx"> <span class="tittel">Les av vannmålerstanden</span> </a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `li:nth-child(4) > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">17.12.2026</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl04_hlLink`
  - **HTML:** `<a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl04_hlLink" class="MargLink" href="/nyheter/nye-nettlosninger-tas-i-bruk-pa-nyaret.13702.aspx"> <span class="tittel">Nye nettløsninger tas i bruk på ny…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `li:nth-child(5) > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">14.12.2026</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl05_hlLink`
  - **HTML:** `<a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_rptArtikler_ctl05_hlLink" class="MargLink" href="/nyheter/sov-godt-sovnkurs.8996.aspx"> <span class="tittel">"Sov godt" - søvnkurs</span> </a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl02_WebpartId_84_WebpartId_84_hlLinkAlle" class="MargLink" href="/nyheter/">Vis nyhetsarkiv</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bottom-boxes`
  - **HTML:** `<div class="bottom-boxes">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container-floating-notifications`
  - **HTML:** `<div class="container-floating-notifications" style="background: url("/images/1px_Black_Opacity_75.png");">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

