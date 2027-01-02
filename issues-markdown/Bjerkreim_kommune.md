# WCAG Violations Report for Bjerkreim kommune

**Timestamp:** 2027-01-02T08:49:43.299Z
**URL:** [https://www.bjerkreim.kommune.no/](https://www.bjerkreim.kommune.no/)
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

- **Target:** `.default-logo--desktop > img[alt="Bjerkreim kommune"]`
  - **HTML:** `<img class="logo" src="/design/bjerkreim_kommune/bjerkreim/v2018/assets/images/logo-bjerkreim.svg?v=20251120" alt="Bjerkreim kommune">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 12

#### Affected Elements:

- **Target:** `a[data-id="18629"] > span > .text`
  - **HTML:** `<span class="text">Barnevern, barnehage, helsestasjon og skole</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="18630"] > span > .text`
  - **HTML:** `<span class="text">Helse og omsorg</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="18631"] > span > .text`
  - **HTML:** `<span class="text">Teknisk, eiendom og landbruk</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="18632"] > span > .text`
  - **HTML:** `<span class="text">Kultur, idrett, fritid og turisme</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="18634"] > span > .text`
  - **HTML:** `<span class="text">Næring og miljø</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="20187"] > span > .text`
  - **HTML:** `<span class="text">Alle tjenester</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_244 > .webPartInnhold > .vListe > .toplevel:nth-child(7)`
  - **HTML:** `<li class="toplevel"><a href="https://www.bjerkreim.kommune.no/tjenester/beredskap/" data-id="36836" class=""><span><span class="img"></span><span class="text">Beredskap</span></span></a></li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_244 > .webPartInnhold > .vListe > .toplevel:nth-child(8)`
  - **HTML:** `<li class="toplevel"><a href="https://www.bjerkreim.kommune.no/politikk/kommunestyret-pa-nett-tv/" data-id="37246" class=""><span><span class="img"></span><span class="text">Se kommunestyret på nett-tv</span></span></a></li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_245`
  - **HTML:** `<div class="webPart frontpage__shortcut-menu" id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl00_WebpartId_245">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_250 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_250_WebpartId_250_hlLinkAlle" class="MargLink" href="/aktuelt/">Se alle saker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

