# WCAG Violations Report for Volda kommune

**Timestamp:** 2027-01-02T05:50:45.680Z
**URL:** [https://www.volda.kommune.no/](https://www.volda.kommune.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 7

#### Affected Elements:

- **Target:** `#main-menu-toggle > span`
  - **HTML:** `<span>Meny</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.48 (foreground color: #1f7cbe, background color: #ffffff, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_521_WebpartId_521_btnSearch`
  - **HTML:** `<input type="submit" name="ctl00$ctl00$ctl00$innhold$ctl08$WebpartId_521$WebpartId_521$btnSearch" value="Søk" id="ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_521_WebpartId_521_btnSearch" data-handled="true">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.48 (foreground color: #ffffff, background color: #1f7cbe, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_rptArtikler_ctl01_hlLink > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">30.12.2026</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.1 (foreground color: #777777, background color: #f5f5f5, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_rptArtikler_ctl04_hlLink > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">21.12.2026</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.1 (foreground color: #777777, background color: #f5f5f5, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_rptArtikler_ctl05_hlLink > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">21.12.2026</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.1 (foreground color: #777777, background color: #f5f5f5, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_rptArtikler_ctl06_hlLink > .datoPublisert`
  - **HTML:** `<span class="datoPublisert">19.12.2026</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.1 (foreground color: #777777, background color: #f5f5f5, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_hlLinkAlle`
  - **HTML:** `<a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_hlLinkAlle" class="MargLink" href="/aktuelt/">Sjå fleire saker</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.48 (foreground color: #1f7cbe, background color: #ffffff, font size: 13.5pt (18px), font weight: bold). Expected contrast ratio of 4.5:1


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `img[alt="Volda kommune"]`
  - **HTML:** `<img alt="Volda kommune" src="/handlers/bv.ashx/ia792cc8b-8d2a-4093-9441-2c65ccc16019/94a76volda-kommune_horisontal_1l_standard.jpg">`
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
  - **HTML:** `<html lang="nn" style="--innsyn-primary-theme-color: #003B5C; --innsyn-primary-contrast-color: #FFFFFF; --innsyn-primary-neutral-color: #E7ECEA; --innsyn-secondary-theme-color: #FBDBC2; --innsyn-secondary-contrast-color: #141423; --innsyn-…`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 7

#### Affected Elements:

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_521_WebpartId_521_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$innhold$ctl08$WebpartId_521$WebpartId_521$txtSearch" type="text" id="ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_521_WebpartId_521_txtSearch" class="js-liten-trigger-search" aria-label="Søketekst" placeholder="…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_522`
  - **HTML:** `<div class="webPart frontpage__shortcut-menu" id="ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_522">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#Sone5001`
  - **HTML:** `<div id="Sone5001" class="zone Zone webPartZoneVertical">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container.articles-in-category > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_527_WebpartId_527_hlLinkAlle" class="MargLink" href="/aktuelt/">Sjå fleire saker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_7017 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktivitets- og kulturkalender</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

