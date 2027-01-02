# WCAG Violations Report for Interkommunalt politisk råd for Nord-Gudbrandsdal

**Timestamp:** 2027-01-02T05:24:09.878Z
**URL:** [https://www.nord-gudbrandsdal.no/](https://www.nord-gudbrandsdal.no/)
**Total Violations:** 4

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#customLogo > img[role="presentation"]`
  - **HTML:** `<img alt="Interkommunalt politisk råd Nord-Gudbrandsdal" role="presentation" src="/handlers/bv.ashx/ib7f23054-3c9f-4406-8362-d05a9ae9ce6b/052539ee47ipr_logopng.png">`
  - **Failure summary:** Fix any of the following: ARIA role presentation is not allowed for given element


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 5

#### Affected Elements:

- **Target:** `#mainMenuToggle > span`
  - **HTML:** `<span>Meny</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.91 (foreground color: #ffffff, background color: #ff6633, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="69061"]`
  - **HTML:** `<a class="InnholdLinkTekst link-webpage external-link external" href="https://uustatus.no/nn/erklaringer/publisert/d6c25358-e4ff-4d0a-9a3f-326893060725" data-id="69061">Tilgjengelighetserklæring</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.6 (foreground color: #ff6633, background color: #f2f2f2, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="9056"]`
  - **HTML:** `<a class="InnholdLinkTekst link-email " href="mailto:e-post@regionkontoret.no" data-id="9056">Send e-post</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.6 (foreground color: #ff6633, background color: #f2f2f2, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="7859"]`
  - **HTML:** `<a class="InnholdLinkTekst link-webpage " href="https://www.nord-gudbrandsdal.no/oversikt-tilsette/" data-id="7859">Finn ansatt</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.6 (foreground color: #ff6633, background color: #f2f2f2, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="83605"]`
  - **HTML:** `<a class="InnholdLinkTekst link-email " href="mailto:marita.aaheim@regionkontoret.no" data-id="83605">Marita Aaheim</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.6 (foreground color: #ff6633, background color: #f2f2f2, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb" xml:lang="nb" style="height: 100%;">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 9

#### Affected Elements:

- **Target:** `#middleBoxes`
  - **HTML:** `<div id="middleBoxes">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580 > h2`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container > ul > li:nth-child(1)`
  - **HTML:** `<li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580_WebpartId_580_rptArtikler_ctl02_hlLink`
  - **HTML:** `<a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580_WebpartId_580_rptArtikler_ctl02_hlLink" class="MargLink" href="/aktuelt/samhandlingsradgiver-for-helseregion-nord-gudbrandsdal-50-vikariat-01-11-2026-18-06-2027.120024.aspx">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580_WebpartId_580_rptArtikler_ctl03_hlLink`
  - **HTML:** `<a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580_WebpartId_580_rptArtikler_ctl03_hlLink" class="MargLink" href="/aktuelt/pa-grunn-av-stor-interesse-og-fullbooket-oppfolgingsdag-29-september-setter-vi-na-opp-en-ekstra-kursdag.1…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580_WebpartId_580_rptArtikler_ctl04_hlLink`
  - **HTML:** `<a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580_WebpartId_580_rptArtikler_ctl04_hlLink" class="MargLink" href="/aktuelt/regional-ungdomsfestival-pa-dombas-gratis-for-ungdom.117410.aspx">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580_WebpartId_580_hlLinkAlle" class="MargLink" href="/aktuelt/">Alle saker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#Sone7001`
  - **HTML:** `<div id="Sone7001" class="zone Zone webPartZoneVertical">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container-floating-notifications`
  - **HTML:** `<div class="container-floating-notifications" style="background: url("/images/1px_Black_Opacity_75.png");">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

