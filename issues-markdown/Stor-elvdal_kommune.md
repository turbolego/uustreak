# WCAG Violations Report for Stor-elvdal kommune

**Timestamp:** 2027-01-02T05:43:18.385Z
**URL:** [https://www.stor-elvdal.kommune.no/](https://www.stor-elvdal.kommune.no/)
**Total Violations:** 8

## Violation Details

### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Source:** Embedded code from detskjer.sekalender.no and stor-elvdal.kommune.frivis.com
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 2

#### Affected Elements:

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe`
  - **HTML:** `<iframe width="100%" height="600" src="https://detskjer.sekalender.no/widgets/zsJMDzDag0yGKygYhQ6PTg/carousel" frameborder="0" allowfullscreen=""> </iframe>`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe`
  - **HTML:** `<iframe width="100%" height="600" src="https://stor-elvdal.kommune.frivis.com/widgets/2f5ac027-7baf-40a1-be0c-b52534b2f8be" frameborder="0" allowfullscreen=""> </iframe>`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-eedd745c-2`
  - **HTML:** `<img src="https://superlocal-production.s3.eu-west-1.amazonaws.com/uploads/clients/header_style/d67ac2f1-c411-4b6b-a286-85490ae4434c/logo_desktop/SEK_desktop_hz_logo_hvit.png" class="sc-eedd745c-2 fVbvkG">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.logo`
  - **HTML:** `<img class="logo" src="/design/SATE/Stor-Elvdal/v2025/assets/images/logo-Stor-Elvdal.svg" alt="Stor-Elvdal kommune">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb" style="--bc-primary-color-500: #4C6E7E; --bc-primary-color-400: #5D7C8A; --bc-primary-color-300: #7D96A1; --bc-primary-color-200: #A4B5BD; --bc-primary-color-100: #C8D2D7;">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `header`
  - **HTML:** `<header class="header">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 23

#### Affected Elements:

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-eedd745c-3`
  - **HTML:** `<a target="_blank" class="sc-eedd745c-3 ihOsFi" href="https://stor-elvdal.kommune.frivis.com">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(1) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/godt-nytt-aar-fra-dolen-foto"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(2) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/godt-nyttaar-1798731654-112775371803940_1136970196041155"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(3) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/fra-en-konvolutt-til-norges-nasjonalmaleri-en-fascinerende-historie-fra-stor-elvdal"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(4) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/tusen-takk-til-alle-vaare-nissehjelpere"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(5) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/dagens-meny-paa-tiurn-kro"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(6) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/aapningstider-i-romjulen"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(7) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/ordfoerers-adventskalender-21desember-1797415079"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(8) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/problemer-med-bibliotekets-telefon"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(9) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/sammen-holder-vi-kinoen-levende"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(10) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/aapningstider-hos-monter-koppang-i-julen"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(11) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/vi-synger-julen-inn-moratunetgrantun"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(12) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/tid-for-vannmaaleravlesning"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(13) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/julehilsen-fra-fallviltgruppa"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(14) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/aapningstider-i-julen-1797599138-1628991167318109_1810508224410275"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(15) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/byggeplaner-for-det-nye-aaret"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(16) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/takk-for-skytesesongen-2026"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(17) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/juletrefest-i-noren"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(18) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/naa-er-det-jul-1797334780"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(19) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/aarsmoete-2027-sollia-skytterlag"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(20) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
  - **HTML:** `<a target="_blank" class="sc-3f5cf1a9-11 jxNMRG" href="https://stor-elvdal.kommune.frivis.com/articles/julebord-paa-rondane-river-lodge"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[data-id="234"]`
  - **HTML:** `<a href="https://www.facebook.com/stor.elvdal.kommune" target="_blank" data-id="234" class="external-link external"><span><span class="img"></span><span class="text">Facebook</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[data-id="235"]`
  - **HTML:** `<a href="https://www.youtube.com/channel/UCEpUySqLNQqdDHC9cDscqsA" target="_blank" data-id="235" class="external-link external"><span><span class="img"></span><span class="text">YouTube</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb" style="--bc-primary-color-500: #4C6E7E; --bc-primary-color-400: #5D7C8A; --bc-primary-color-300: #7D96A1; --bc-primary-color-200: #A4B5BD; --bc-primary-color-100: #C8D2D7;">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 42

#### Affected Elements:

- **Target:** `.ac-banner-field--search-box > .ac-banner-field-header`
  - **HTML:** `<div class="ac-banner-field-header"><h2 class="ac-banner-field-title"><span class="ac-banner-field-title-text">Tjenester, tilbud og opplevelser</span></h2></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.ac-banner-field--search-box > .ac-banner-field-footer`
  - **HTML:** `<div class="ac-banner-field-footer">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.frontpage-top`
  - **HTML:** `<div class="section frontpage-top">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.frontpage-focus-field`
  - **HTML:** `<div class="section frontpage-focus-field">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_522_WebpartId_522_rptItems_ctl01_ucDisplayControl_hlLinkAlle" class="MargLink" href="/aktuelt/">Se alle aktuelle saker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-4041ba8c-1 > .sc-92d550d1-0.cvszcc > .sc-92d550d1-1.kIMNTn`
  - **HTML:** `<div class="sc-92d550d1-1 kIMNTn"><span class="sc-92d550d1-6 YIriK">Teater Innlandet - Markens Grøde</span><div class="sc-92d550d1-7 dpwVBp"><strong>Torsdag 18. februar, kl. 19:00</strong></div></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-4041ba8c-1 > .sc-92d550d1-0.cvszcc > .sc-92d550d1-2.dSiEdz > img[loading="lazy"][width="400"][height="250"]`
  - **HTML:** `<img alt="Promobilde for fores..." loading="lazy" width="400" height="250" decoding="async" data-nimg="1" srcset="/_next/image?url=htt..." src="/_next/image?url=htt..." style="color: transparent;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-6782c9b-1`
  - **HTML:** `<div class="sc-6782c9b-1 buWndl"><strong>På jakt etter noe spesielt?</strong><p>Bruk søk for å finne spennende arrangementer på en spesiell dato, for en målgruppe eller andre kriterier.</p><a target="_blank" class="sc-6782c9b-2 cDKvXQ" hre…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-ffbea1fe-0 > .sc-92d550d1-0.cvszcc:nth-child(1) > .sc-92d550d1-1.kIMNTn`
  - **HTML:** `<div class="sc-92d550d1-1 kIMNTn"><span class="sc-92d550d1-6 YIriK">Málagagaten</span><div class="sc-92d550d1-7 dpwVBp"><strong>Tirsdag 5. januar, kl. 13:00</strong></div></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, img[alt="Bildet er uten bildeforklaring"]`
  - **HTML:** `<img alt="Bildet er uten bilde..." loading="lazy" width="400" height="250" decoding="async" data-nimg="1" srcset="/_next/image?url=htt..." src="/_next/image?url=htt..." style="color: transparent;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-92d550d1-0.cvszcc:nth-child(2) > .sc-92d550d1-1.kIMNTn`
  - **HTML:** `<div class="sc-92d550d1-1 kIMNTn"><span class="sc-92d550d1-6 YIriK">Frivilligfrisk- sosialtreff og veiledet trening</span><div class="sc-92d550d1-7 dpwVBp"><strong>Torsdag 7. januar, kl. 09:00</strong></div></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-92d550d1-0.cvszcc:nth-child(2) > .sc-92d550d1-2.dSiEdz > img[loading="lazy"][width="400"][height="250"]`
  - **HTML:** `<img alt="Illustrasjon for fri..." loading="lazy" width="400" height="250" decoding="async" data-nimg="1" srcset="/_next/image?url=htt..." src="/_next/image?url=htt..." style="color: transparent;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-92d550d1-0.cvszcc:nth-child(3) > .sc-92d550d1-1.kIMNTn`
  - **HTML:** `<div class="sc-92d550d1-1 kIMNTn"><span class="sc-92d550d1-6 YIriK">Frivilligfrisk- sosialtreff og veiledet trening</span><div class="sc-92d550d1-7 dpwVBp"><strong>Torsdag 14. januar, kl. 09:00</strong></div></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-92d550d1-0.cvszcc:nth-child(3) > .sc-92d550d1-2.dSiEdz > img[loading="lazy"][width="400"][height="250"]`
  - **HTML:** `<img alt="Illustrasjon for fri..." loading="lazy" width="400" height="250" decoding="async" data-nimg="1" srcset="/_next/image?url=htt..." src="/_next/image?url=htt..." style="color: transparent;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-7a6549a8-0`
  - **HTML:** `<div class="sc-b3813819-0 sc-7a6549a8-0 iiEawA ktwQKl">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .esmnbR > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 0</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .eSaJHT > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 1</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .eEhJKC > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 2</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(4) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 3</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(5) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 4</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(6) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 5</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(7) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 6</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(8) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 7</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(9) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 8</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(10) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 9</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(11) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 10</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(12) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 11</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(13) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 12</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(14) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 13</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(15) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 14</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(16) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 15</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(17) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 16</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(18) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 17</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(19) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 18</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(20) > .cm-visually-hidden`
  - **HTML:** `<span class="cm-visually-hidden">Gi til siden 19</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="55"]`
  - **HTML:** `<div class="emnekart-client-content-widget" data-id="55">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="56"]`
  - **HTML:** `<div class="emnekart-client-content-widget" data-id="56">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="21"]`
  - **HTML:** `<div class="emnekart-client-content-widget" data-id="21">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-id="20"]`
  - **HTML:** `<div class="emnekart-client-content-widget" data-id="20">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container-floating-notifications`
  - **HTML:** `<div class="container-floating-notifications" style="background: url("/images/1px_Black_Opacity_75.png");">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

