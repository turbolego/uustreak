# WCAG Violations Report for Teknisk Ukeblad Media AS

**Timestamp:** 2026-12-06T05:36:49.150Z
**URL:** [https://www.tu.no/](https://www.tu.no/)
**Total Violations:** 6

## Violation Details

### ARIA commands must have an accessible name

- **Impact:** serious
- **Description:** Ensure every ARIA button, link and menuitem has an accessible name
- **Source:** Embedded code from Annonser
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-command-name?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/33423651\/tu_f_toppbanner_0, #cbb`
  - **HTML:** `<div id="cbb" class="cbb" tabindex="0" role="button">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 7

#### Affected Elements:

- **Target:** `.placement-top > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.row.large-12.small-12:nth-child(7) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.row.large-12.small-12:nth-child(14) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.adZone-parallax > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.row.large-12.small-12:nth-child(22) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.row.large-12.small-12:nth-child(25) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.row.large-12.small-12:nth-child(29) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 2

#### Affected Elements:

- **Target:** `img[width="80"]`
  - **HTML:** `<img src="https://beta.tu.no/files/2026/09/01/TU-logo-RGB-gul.svg" width="80" height="56">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `img[width="128"]`
  - **HTML:** `<img src="https://beta.tu.no/files/2026/09/01/TUM-logo-RGB-hvit.svg" width="128" height="28">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.grid-vas-center`
  - **HTML:** `<nav class="navigation mainMenu dac-hidden-desktop-down grid-vas-center grid">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Embedded code from Annonser
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/33423651\/tu_f_toppbanner_0, #aw0`
  - **HTML:** `<a id="aw0" target="_blank" href="https://googleads.g...." onfocus="ss('aw0')" onmousedown="st('aw0')" onmouseover="ss('aw0')" onclick="ha('aw0')">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 273

#### Affected Elements:

- **Target:** `h1`
  - **HTML:** `<h1 class="hidden-heading"> Teknisk Ukeblad – daglige teknologinyheter </h1>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.placement-top > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/historie/atomkanonen/7185814"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t39.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t39 tm25" style="">Atomkanonen: Den dristigste kreasjonen på 50-tallet? </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190828"] > .tm17.t22.below`
  - **HTML:** `<div style="" class="kicker below t22 tm17"> Lege om bedragerierklært blodprøveteknologi: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t51.tm45`
  - **HTML:** `<h2 itemprop="headline" class="headline t51 tm45" style="">– Det er ikke ren science fiction </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="elbil,industri,mercedes benz"]`
  - **HTML:** `<article data-element-guid="de31dfe9-9428-457a-bf44-210d78330d0a" class="column small-12 large-3 small-abs-12 large-abs-3 " data-site-alias="tu" data-section="industri" data-tag="elbil,industri,mercedes benz" data-instance="7191976" itemsc…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(3)`
  - **HTML:** `<div data-element-guid="e0617bbe-af51-4c1b-a4bc-1e6506215175" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7191948"]`
  - **HTML:** `<article data-element-guid="589f30d4-c84d-4efb-b7aa-ee5162456cba" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="energi" data-tag="energi,batteri,energilagring,scatec" data-instance="7191948" i…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7191519"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Første land i verden: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm33.t38`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm33" style="">Gjør det ulovlig å betale løsepenger etter utpressings-virus </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(6)`
  - **HTML:** `<div data-element-guid="a2caf3a3-6b07-4f13-a259-4cb413cd405f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(7) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191632"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.94;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm33.t44`
  - **HTML:** `<h2 itemprop="headline" class="headline t44 tm33" style="">Endelig får de over 60 år gamle bombeflyene helt nye motorer </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188994"] > .t32.tm28`
  - **HTML:** `<h2 itemprop="headline" class="headline t32 tm28" style="">Nye skip får plass til 24.000 containere </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7190629"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7191166"]`
  - **HTML:** `<article data-element-guid="789a56ab-41a7-4bf1-9f95-8f65ef7b01e4" class="column small-12 large-5 small-abs-12 large-abs-5 " data-site-alias="tu" data-section="debatt" data-tag="debatt" data-instance="7191166" data-image-float="floatLeft" i…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191149"] > h2`
  - **HTML:** `<h2 itemprop="headline" class="headline " style="">Ap gjør helomvending i omstridt plan for ingeniørutdanningen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t50.tm27`
  - **HTML:** `<h2 itemprop="headline" class="headline t50 tm27" style="">Appgründere får 3,5 mill. fra Forsvarsdepartementet&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-section="kommentar"]`
  - **HTML:** `<article data-element-guid="8197d0e4-d336-4f41-bfa1-4490723c0353" class="column small-12 large-12 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="kommentar" data-tag="kommentar" data-instance="7191024" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t24.tm28`
  - **HTML:** `<h2 itemprop="headline" class="headline t24 tm28" style="">Hackere truer Vestlandets største kraftselskap </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(14) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(15)`
  - **HTML:** `<div data-element-guid="1d9a218e-e79f-48ee-862f-e3c8117bf1ad" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(16)`
  - **HTML:** `<div data-element-guid="033d3d63-4a12-4008-959d-3e4b2faabfb8" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.adZone-parallax > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t42.tm34`
  - **HTML:** `<h2 itemprop="headline" class="headline t42 tm34" style="">De nye fregattenes forlengede arm i kamp mot ubåter </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm20.below.kicker`
  - **HTML:** `<div style="" class="kicker below tm20"> Sårbar avhengighet: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t23.tm26`
  - **HTML:** `<h2 itemprop="headline" class="headline t23 tm26" style="">– Alle i Norge stoler på Microsoft. Ingen snakker om alternative programmer </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="kryptering,sikkerhet,nsm"]`
  - **HTML:** `<article data-element-guid="6ebbafa1-fbec-4190-9ff2-bd6515df3c0a" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="sikkerhet" data-tag="kryptering,sikkerhet,nsm" data-instance="7191527" itemsco…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189096"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t55.tm27`
  - **HTML:** `<h2 itemprop="headline" class="headline t55 tm27" style="">Sjefens inntekt økte med 3,4 mill før konkursen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(21)`
  - **HTML:** `<div data-element-guid="0e1bee53-d0ed-4af2-a73c-c52a23ba99b4" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(22) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7190806"]`
  - **HTML:** `<article data-element-guid="7fd82220-000f-421e-bdf9-dad83d58c116" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="podkast" data-tag="podkast,teknisk sett,huawei,bilteknologi,kina" data-instance=…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm19.t28`
  - **HTML:** `<h2 itemprop="headline" class="headline t28 tm19" style="">Sopra Steria innrømmer KI-feil: Ga ansatte Claude-tilgang uten en plan </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t52.tm20`
  - **HTML:** `<h2 itemprop="headline" class="headline t52 tm20" style="">Vil endre jernbaneloven – og få plass til flere tog </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(25) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188534"] > .t19.below.kicker`
  - **HTML:** `<div style="" class="kicker below t19"> Norsk kameraprodusent:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t36.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm21" style="">Venter på eksportlisens: – Provoserer meg helt inn i kjernen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190773"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.33;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190773"] > .t30.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm21" style="">Kraftig olje-dominans i inntektstoppen i energibransjen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(27)`
  - **HTML:** `<div data-element-guid="30b859c5-fbd0-4cfa-88dd-ca80772e9bde" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190595"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190595"] > .t30.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm21" style="">Danske datasentre sliter: – Man kan ikke bygge uten strøm </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7191142"] > .t31`
  - **HTML:** `<h2 itemprop="headline" class="headline t31" style="">Datasentrene sluker mer strøm enn hele Norden produserer </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(29) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190780"] > .t25.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t25 tm23" style="">TU-lesere frykter at KI vil utslette dem – les svarene her </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t21.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t21 tm23" style="">– Man kan ikke lenger utelukke at ikke-fagpersoner utvikler biovåpen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7190125"]`
  - **HTML:** `<article data-element-guid="47a0b052-f166-4481-8a6e-ea2002ea54f5" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="debatt" data-instance="7190125" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(31)`
  - **HTML:** `<div data-element-guid="048383d2-7d32-45fa-860f-571a7a7f49f2" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7190904"] > .tm18.below.kicker`
  - **HTML:** `<div style="" class="kicker below tm18"> Digitaliseringsministeren langt ned på listen: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm31.t34`
  - **HTML:** `<h2 itemprop="headline" class="headline t34 tm31" style="">Dette tjente IT-toppene i offentlig sektor </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="it,karriere"]`
  - **HTML:** `<article data-element-guid="79672e19-30e3-43ee-85ff-9d7dd96c0a87" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="it" data-tag="it,karriere" data-instance="7191118" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t69`
  - **HTML:** `<h2 itemprop="headline" class="headline t69 tm24" style="">Nektet å ta imot radar til under halv pris – ender i retten </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190919"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.33;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190919"] > .t32.tm20`
  - **HTML:** `<h2 itemprop="headline" class="headline t32 tm20" style="">Magasinene i sørvest er under halvfulle: Nå tar NVE kraftgrep&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190812"] > .t37.tm27`
  - **HTML:** `<h2 itemprop="headline" class="headline t37 tm27" style="">Danmark hasteanskaffer Shahed-lignende droner </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t40.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t40 tm21" style="">Lynrask propelldrone skal kunne slå ut russiske jetdroner </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t42.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t42 tm23" style="">Mens datasenterdebatten raser, drysser millionene over toppene </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190844"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.36;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190844"] > .t30.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm21" style="">Disse ti vil drive ny veitunnel i Finnmark </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7190479"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.31;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t34.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t34 tm21" style="">Megafabrikk i Belgia skal bringe Europa nærmere uavhengighet i verdensrommet </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190757"] > .tm30.t26`
  - **HTML:** `<h2 itemprop="headline" class="headline t26 tm30" style="">Easee-gründernes formuer falt med 228 mill. </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t23.tm24`
  - **HTML:** `<h2 itemprop="headline" class="headline t23 tm24" style="">Fersk Cowi-sjef hopper til topps blant rådgiverne </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7190765"] > .t27`
  - **HTML:** `<h2 itemprop="headline" class="headline t27" style="">Dette tjente cybertoppene i 2025 </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190433"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190433"] > .t26.below.kicker`
  - **HTML:** `<div style="" class="kicker below t26">Jernstøperi må kutte produksjonen:</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t109`
  - **HTML:** `<h2 itemprop="headline" class="headline t109 tm37" style="">– På bristepunktet </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(40)`
  - **HTML:** `<div data-element-guid="ceec3b63-ad48-4ade-9395-218705af20b0" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t46.tm29`
  - **HTML:** `<h2 itemprop="headline" class="headline t46 tm29" style="">Bjørvika City: Lagde GTA for konsulentbransjen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm32.t29`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm32" style="">– Omtrent det eneste landet i verden nå som ikke bygger ut ny kraft </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="olje og gass,equinor,energi"]`
  - **HTML:** `<article data-element-guid="d3bce076-fa1f-42ba-8a2c-675577f21ebb" class="column small-12 large-8 small-abs-12 large-abs-8 " data-site-alias="tu" data-section="energi" data-tag="olje og gass,equinor,energi" data-instance="7190633" itemscope…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm31.t33`
  - **HTML:** `<h2 itemprop="headline" class="headline t33 tm31" style="">Dataangrepet har kostet Lørenskog 1,65 millioner </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7190549"]`
  - **HTML:** `<article data-element-guid="f08826a6-4773-403b-93d0-3603e9de630a" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="bygg" data-tag="innenriks,bygg,ntb,oslo kommune" data-instance="7190549" itemsco…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="sikkerhet,utdanning,debatt"]`
  - **HTML:** `<article data-element-guid="9cb2c148-9e1a-4640-a0bf-efee9abcadd1" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="debatt" data-tag="sikkerhet,utdanning,debatt" data-instance="7189983" itemscop…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(44)`
  - **HTML:** `<div data-element-guid="6ca59b05-c3b9-457c-ab08-d18c44ef7bd2" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm22.t30`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm22" style="">Slapp ut ti ganger så mye radioaktiv gass som de har lov til </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t27.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t27 tm25" style="">Svarer Listhaug: Ser ikke at kravene er til hinder for norske verft </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189084"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm33.t29`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm33" style="">Ukraina kan få enda en jagerflytype </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7189876"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Nær halvparten går til krypto: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t39.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t39 tm23" style="">– Bruker for mye av strømmen vår, gir lite tilbake </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `unite-player, #status-container`
  - **HTML:** `<div class="container" id="status-container"> <div class="loading" id="status-message">Initialiserer...</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t29.tm29`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm29" style="">Her lages millioner av liter med julebrus – hvert år&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190390"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190390"] > .t43`
  - **HTML:** `<h2 itemprop="headline" class="headline t43" style="">Rekord: Nye nettanlegg for 21 milliarder </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm29.t38`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm29" style="">Vil straffe togselskapene for fulle tog </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(48)`
  - **HTML:** `<div data-element-guid="0a20af83-a8ba-4b9f-a770-a5b73ca46135" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7190241"]`
  - **HTML:** `<article data-element-guid="ffec841e-f232-4311-98ff-7b5e18f236d1" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="forsvar" data-tag="forsvar" data-instance="7190241" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190080"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190080"] > .t56`
  - **HTML:** `<h2 itemprop="headline" class="headline t56" style="">Luftforsvaret skal delta i svensk juletreflygning </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm36.t38`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm36" style="">Suksessdroner sliter i norsk vinter </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t26.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t26 tm21" style="">Myrseth etter Nussir-saken: Nye sikkerhetstiltak på vei </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185725"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185725"] > .t48`
  - **HTML:** `<h2 itemprop="headline" class="headline t48" style="">Nå kan mobilnettet avsløre droner i lufta </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188912"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t26.tm24`
  - **HTML:** `<h2 itemprop="headline" class="headline t26 tm24" style="">Godkjenning av tre oljefelt er ugyldig – hvorfor produserer de fortsatt olje?</h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7189903"]`
  - **HTML:** `<article data-element-guid="4bfa63dd-84bf-4986-9980-ff59aee78554" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="debatt" data-instance="7189903" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7178802"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7178759"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t45.tm32`
  - **HTML:** `<h2 itemprop="headline" class="headline t45 tm32" style="">Løser vindturbiners plastproblem – lav interesse fra markedet </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188541"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t31.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t31 tm25" style="">Tidligfasedel av strømkøen offentliggjort: 70 prosent er datasenter </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7186789"] > .t32.tm20`
  - **HTML:** `<h2 itemprop="headline" class="headline t32 tm20" style="">Solgte IT-selskap for 400 mill. – så kom millionkravet </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="debatt,kunstig intelligens"]`
  - **HTML:** `<article data-element-guid="fd515f3d-817c-454a-acec-12ef2418879c" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="debatt" data-tag="debatt,kunstig intelligens" data-instance="7188129" itemscop…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="samferdsel,bergensbanen"]`
  - **HTML:** `<article data-element-guid="08f9c5e7-366d-4f0b-a79c-9ef9ac5224ce" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="samferdsel" data-tag="samferdsel,bergensbanen" data-instance="7189850" itemscope…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7186110"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.4;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t37.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t37 tm21" style="">Fra bulkskip til droneplattform i spillet om krillen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="klima,fra forskning"]`
  - **HTML:** `<article data-element-guid="a8924b30-e1ad-4449-948a-cbf7b02941db" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="klima" data-tag="klima,fra forskning" data-instance="7185308" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187518"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.33;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t29.tm26`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm26" style="">Skal rassikre veien med flyttbare moduler </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7189756"]`
  - **HTML:** `<article data-element-guid="7ebb5112-e66e-433c-8df9-c8ba7b5f3b87" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="kunstig intelligens" data-tag="kunstig intelligens,juss og samfunn" data-insta…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187974"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.95;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189540"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Kraftig prisøkning i nord: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189540"] > .t36.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm25" style="">Anbefaler norgespris ut året </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(59)`
  - **HTML:** `<div data-element-guid="9eaf9750-212d-4459-8529-ccaec3a4f439" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(60)`
  - **HTML:** `<div data-element-guid="768d1cd3-0a6f-466e-801e-db4091ab8094" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t46.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t46 tm23" style="">Svenske utfordrer gigantene med ny nettleser: – Vilt </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="gruvedrift,debatt"]`
  - **HTML:** `<article data-element-guid="3e154c8e-c3d1-4d75-9f31-558b58d0177b" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="gruvedrift,debatt" data-instance="7182419" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7187393"]`
  - **HTML:** `<article data-element-guid="026b5419-7bfd-4512-a8b7-086e0075cdf9" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="debatt" data-instance="7187393" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189509"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189509"] > .t28`
  - **HTML:** `<h2 itemprop="headline" class="headline t28" style="">Rørdel på 34 kilo stenger Equinors brasilianske storfelt </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(63)`
  - **HTML:** `<div data-element-guid="7344cdfa-4af2-4234-a66c-e173a4c9870d" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7187904"]`
  - **HTML:** `<article data-element-guid="36d941b0-ddbf-462d-9df4-101511162a1d" class="column small-12 large-8 small-abs-12 large-abs-8 " data-site-alias="tu" data-section="podkast" data-tag="teknisk sett,sintef,podkast,industri,gass" data-instance="718…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189502"] > .t33.tm27`
  - **HTML:** `<h2 itemprop="headline" class="headline t33 tm27" style="">99 nye EU-regler til Norge: Må bygge flere ladestasjoner </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185492"] > .t22.below.kicker`
  - **HTML:** `<div style="" class="kicker below t22"> Slår alarm: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.align-left.mobile_text_align_align-left.t40`
  - **HTML:** `<h2 itemprop="headline" class="headline t40 tm28 color_mobile_no_bg_color align-left mobile_text_align_align-left" style="">– Hele lokalsamfunnet bærer prisen for at partene ikke blir enige </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7188404"]`
  - **HTML:** `<article data-element-guid="ee1df83e-8e1c-44e8-a948-12aa57c3feec" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="samferdsel" data-tag="samferdsel" data-instance="7188404" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="vannkraft,energi"]`
  - **HTML:** `<article data-element-guid="20c51990-1f00-4dc3-9274-be6493c029be" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="energi" data-tag="vannkraft,energi" data-instance="7189303" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7189314"]`
  - **HTML:** `<article data-element-guid="9b24abda-d1e3-49f8-b614-e803dba97ac2" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="forsvar" data-tag="forsvar" data-instance="7189314" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189040"] > .t20.below.kicker`
  - **HTML:** `<div style="" class="kicker below t20"> Bekymret for tunnelsikkerheten: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189040"] > .t34.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t34 tm25" style="">Fikk ingen nye løfter om sikring av brannfarlig skum </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(67)`
  - **HTML:** `<div data-element-guid="c57ddf71-6a12-4ef6-b598-660ba237df39" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(68)`
  - **HTML:** `<div data-element-guid="16018cb6-6b6a-4a1b-992a-9451b35bafb6" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t49.tm26`
  - **HTML:** `<h2 itemprop="headline" class="headline t49 tm26" style="">Techgigantene faller – dette er bransjens nye favoritt </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7189369"]`
  - **HTML:** `<article data-element-guid="d47e6968-43d2-40ed-903d-6ed3fdabf222" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="luftfart" data-tag="luftfart,ntb,innenriks" data-instance="7189369" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t63`
  - **HTML:** `<h2 itemprop="headline" class="headline t63 tm22" style="">Mente konkurrent drev med hærverk – nå må de selv punge ut </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(71)`
  - **HTML:** `<div data-element-guid="90e87ad9-3d7f-4c16-b94c-462415ed72d7" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(72)`
  - **HTML:** `<div data-element-guid="84f0e5fe-076b-4c4e-9cc5-3e43f213a59f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-section="universet"]`
  - **HTML:** `<article data-element-guid="723a6d4d-58cb-4366-a487-c2ee2e4cfc25" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="universet" data-tag="ntb,universet,utenriks" data-instance="7188864" itemscope="…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm27.t38`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm27" style="">NTNU og UiO nekter å innføre omstridt IT-system </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188436"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188436"] > .t38.tm24`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm24" style="">Nok en batterisatsing konkurs </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7188887"]`
  - **HTML:** `<article data-element-guid="e7d7db07-7fc1-444d-8918-db00502d5e60" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="klima" data-tag="klima" data-instance="7188887" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188899"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.3;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t41.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t41 tm21" style="">Ukraina har for første gang skutt ned en jetdrone med laser </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm32.t41`
  - **HTML:** `<h2 itemprop="headline" class="headline t41 tm32" style="">Kripos ber bransjen om hjelp til å blokkere 1200 lovlige nettsteder </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188564"] > .t30.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm21" style="">SV: – Stoler forsvarsministeren på Elon Musk? </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(77)`
  - **HTML:** `<div data-element-guid="a4ba6e63-8dd7-4a6b-aeca-9ee5d4b21417" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7188195"] > .t53.tm29`
  - **HTML:** `<h2 itemprop="headline" class="headline t53 tm29" style="">Microsoft om datasenter-forslag: – Ikke vedta dem </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm17.t26`
  - **HTML:** `<h2 itemprop="headline" class="headline t26 tm17" style="">Aasland lover styrket vindkraftveto – KS mener makt flyttes til staten </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188964"] > .t53.tm29`
  - **HTML:** `<h2 itemprop="headline" class="headline t53 tm29" style="">Thor Medical feilberegnet radioaktive utslipp </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(80)`
  - **HTML:** `<div data-element-guid="e79613d3-c804-410c-ba0b-94e5bb30ef19" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(81)`
  - **HTML:** `<div data-element-guid="fa48e74d-fe3d-4cdc-bae0-f1455112a172" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188247"] > .t22.below.kicker`
  - **HTML:** `<div style="" class="kicker below t22"> Krever svar fra forsvarsministeren: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t36.tm28`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm28" style="">Frykter at kun ett verft vil kunne kvalifisere seg til fartøy-konkurranse </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188622"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.33;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t39.tm27`
  - **HTML:** `<h2 itemprop="headline" class="headline t39 tm27" style="">Det går mot flere politihelikoptre </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(83)`
  - **HTML:** `<div data-element-guid="b2561266-a048-4147-a9fe-1097c774971f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7183537"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7183537"] > .t20.below.kicker`
  - **HTML:** `<div style="" class="kicker below t20"> Ekspert advarer borettslag og sameier: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t42.tm30`
  - **HTML:** `<h2 itemprop="headline" class="headline t42 tm30" style="">Mener krav til lade­-stasjoner er misforstått </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187372"] > .t20.below.kicker`
  - **HTML:** `<div style="" class="kicker below t20"> Ikke informert om russisk kobling: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t38.tm26`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm26" style="">EU vil revurdere Nussir hvis salget gjennomføres </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(85)`
  - **HTML:** `<div data-element-guid="30a4dd46-7c86-4cb0-92da-170ff48faeec" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(86)`
  - **HTML:** `<div data-element-guid="ad31ebc2-af72-47e5-bdbb-11681d4fae13" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7188587"] > .tm18`
  - **HTML:** `<h2 itemprop="headline" class="headline tm18" style="">Tysk politi dropper kontroversiell Palantir-krigsprogramvare </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(88)`
  - **HTML:** `<div data-element-guid="2680749e-17b0-4b69-9b65-d296e7bba680" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185581"] > .t36.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm25" style="">Sårbarhetene eksploderer – advarer mot å droppe menneskelige utviklere </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t52.tm36`
  - **HTML:** `<h2 itemprop="headline" class="headline t52 tm36" style="">Denne beltevognen kjører uten sjåfør </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185405"] > .t22.below.kicker`
  - **HTML:** `<div style="" class="kicker below t22"> Schneiders nye norgessjef: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185405"] > .t40.tm22`
  - **HTML:** `<h2 itemprop="headline" class="headline t40 tm22" style="">– Energieffektivisering kan fort bli glemt i digitaliseringsdebatten </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185195"] > .t23.below.kicker`
  - **HTML:** `<div style="" class="kicker below t23"> Toppøkonom roper varsko: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t50.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t50 tm25" style="">Europa er en digital koloni – og Norge er enda verre </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185340"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t27.tm22`
  - **HTML:** `<h2 itemprop="headline" class="headline t27 tm22" style="">E-tjenestens overvåkingsmetoder behandles i Høyesterett </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(93)`
  - **HTML:** `<div data-element-guid="8c7e7afd-c67d-4696-a48a-da8699ac7321" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(94)`
  - **HTML:** `<div data-element-guid="5d68d1f7-6b25-4e37-bcb4-219f07f2048a" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm34.t38`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm34" style="">Avviser kritikk mot nye militærskip: Vil styrke norske verft </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="krigen i ukraina,forsvar"]`
  - **HTML:** `<article data-element-guid="729193a6-1b67-4c3e-b7b1-826e9d5b1168" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="forsvar" data-tag="krigen i ukraina,forsvar" data-instance="7187993" data-image-…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7187338"]`
  - **HTML:** `<article data-element-guid="1622e0f3-8467-4f60-b976-6c57b050af5f" class="column small-12 large-8 small-abs-12 large-abs-8 " data-site-alias="tu" data-section="energi" data-tag="aw189,equinor,energi,havtilsynet,helikopterstøy,offshorearbeid…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm30.t35`
  - **HTML:** `<h2 itemprop="headline" class="headline t35 tm30" style="">Bussjåfører sliter med å få tid til toalettbesøk </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185736"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.33;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm19.below.kicker`
  - **HTML:** `<div style="" class="kicker below tm19"> «Løpsk» KI-verktøy: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185736"] > .tm34.t30`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm34" style="">Utfører cyberangrep i enorm skala </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(97)`
  - **HTML:** `<div data-element-guid="9e9ca154-bb21-4922-a3b5-0190c7a4cbf4" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187004"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187004"] > .t23.below.kicker`
  - **HTML:** `<div style="" class="kicker below t23"> Ukraina: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187004"] > .t36`
  - **HTML:** `<h2 itemprop="headline" class="headline t36" style="">Kan finne flere russiske mål raskere </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7178448"]`
  - **HTML:** `<article data-element-guid="8b913d51-28c9-4e70-a57c-e2c3ecf876bf" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="debatt" data-instance="7178448" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm26.t30`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm26" style="">Forsvaret oppretter eget drivstoffkompani </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185681"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Fryserangrep vekker bekyring: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t44.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t44 tm25" style="">Disse kuene er trolig mer avhengig av teknologi enn deg </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187124"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.3;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187124"] > .t35.tm26`
  - **HTML:** `<h2 itemprop="headline" class="headline t35 tm26" style="">Fire av seks svenske kjernekraftverk ute av drift: – Aldri skjedd før </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185621"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="nsm,sikkerhet"]`
  - **HTML:** `<article data-element-guid="858c2259-cc7c-425f-a697-a794bb562b6d" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="sikkerhet" data-tag="nsm,sikkerhet" data-instance="7187208" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7187289"]`
  - **HTML:** `<article data-element-guid="3f83a863-d7c6-4b44-b5da-991aaff744e3" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="klima" data-tag="klima" data-instance="7187289" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7179588"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7183981"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="beredskap,helse"]`
  - **HTML:** `<article data-element-guid="0aa08ff6-efd1-4927-baed-5aee624c5803" class="column small-12 large-3 small-abs-12 large-abs-3 " data-site-alias="tu" data-section="beredskap" data-tag="beredskap,helse" data-instance="7187316" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7186721"] > .t34.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t34 tm25" style="">Derfor er Lærdalstunnelen nattestengt i to år </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(105)`
  - **HTML:** `<div data-element-guid="1f454ae6-795e-4983-8477-ee7bea6b096f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(106)`
  - **HTML:** `<div data-element-guid="35b370b8-8d1c-4c65-936d-3d38c39eec4d" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t43.tm24`
  - **HTML:** `<h2 itemprop="headline" class="headline t43 tm24" style="">Meta om norsk KI-brille-forbud: – Ikke spesielt begeistret </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7186147"]`
  - **HTML:** `<article data-element-guid="2ab08117-1b1f-42b4-abfc-8c0879f6a1fd" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="forsvar" data-tag="flytekniker,p-8a poseidon,forsvar" data-instance="7186147" it…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(108)`
  - **HTML:** `<div data-element-guid="9a32ef2c-1ee4-4e8b-9145-9507942cc25f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185713"] > .tm26`
  - **HTML:** `<h2 itemprop="headline" class="headline tm26" style="">Nye tog har strøm­problemer – må kanskje bygges om </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185304"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Sjøforsvarets nye fartøy:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t36.tm24`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm24" style="">Nesten hele skroget kan bygges i utlandet: <br class="newline newline-desktop">– Helt absurd </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185659"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185659"] > .tm18.t26`
  - **HTML:** `<h2 itemprop="headline" class="headline t26 tm18" style="">Analysesjef vil børste støvet av skrotet utenlandskabel: – Her er det jo en match </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7186667"]`
  - **HTML:** `<article data-element-guid="bd452ec8-b997-4c6a-89cf-29453de99096" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="energi" data-tag="ntb,energi,innenriks,olje og gass" data-instance="7186667" ite…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7186725"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.24;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t39.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t39 tm21" style="">Regjeringen vil kjøpe luftvernmissiler for 22 milliarder </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7186773"] > .t37.tm27`
  - **HTML:** `<h2 itemprop="headline" class="headline t37 tm27" style="">Se listen: Disse vil bli sjef for Finnmarksbrigaden </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7186087"] > .tm18.below.kicker`
  - **HTML:** `<div style="" class="kicker below tm18"> Rapport:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm19.t30.color_mobile_no_bg_color`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm19 color_mobile_no_bg_color" style="">Stor vekst i forsvarsindustrien&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="eu,energi,klima"]`
  - **HTML:** `<article data-element-guid="ce3d18d2-cdb6-4462-8895-574fe53e7b2b" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="klima" data-tag="eu,energi,klima" data-instance="7186423" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t36.tm18`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm18" style="">Trodde de var skuls – nå slipper kunden regningen fra konsulenthuset </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7183863"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Bulk Infrastructure: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7183863"] > .t32`
  - **HTML:** `<h2 itemprop="headline" class="headline t32" style="">Mener datasenterfrys kunne vært unngått </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="innenriks,ntb,it"]`
  - **HTML:** `<article data-element-guid="854b8095-8f6d-4481-ad35-dceac06cb31b" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="it" data-tag="innenriks,ntb,it" data-instance="7186530" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7186345"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Raser etter ny jernbanerapport: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t71`
  - **HTML:** `<h2 itemprop="headline" class="headline t71" style="">– En skandale </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185375"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185375"] > .tm18.t26`
  - **HTML:** `<h2 itemprop="headline" class="headline t26 tm18" style="">Norske Olivia synker på listen over verdens kraftigste superdatamaskiner </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185358"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Ife-rådgiver: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t34.tm25.color_mobile_no_bg_color`
  - **HTML:** `<h2 itemprop="headline" class="headline t34 tm25 color_mobile_no_bg_color" style="">Kan ikke utelukke atomulykke i Tsjernobyl-skala </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185997"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.33;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t19.tm19`
  - **HTML:** `<h2 itemprop="headline" class="headline t19 tm19" style="">Flere tog ute av drift på Østlandet:&nbsp;Leverandør varslet om bremsefeil på flere av dem </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7186089"]`
  - **HTML:** `<article data-element-guid="3078eefb-9426-4c26-add1-64805d1cf178" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="samferdsel" data-tag="innenriks,samferdsel,jernbane,ntb" data-instance="7186089"…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7182506"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Fire år forsinket og flere mrd. dyrere: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm37.t56`
  - **HTML:** `<h2 itemprop="headline" class="headline t56 tm37" style="">– Vi får et anlegg i verdensklasse </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7143482"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Kinesisk batterigigant satser i Norge: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t45.tm19`
  - **HTML:** `<h2 itemprop="headline" class="headline t45 tm19" style="">– Vi har arbeidet under radaren </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm23.t34.color_mobile_no_bg_color`
  - **HTML:** `<h2 itemprop="headline" class="headline t34 tm23 color_mobile_no_bg_color" style="">Kranen holdt på å kollapse – nå er årsaken funnet&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7180122"] > .t44`
  - **HTML:** `<h2 itemprop="headline" class="headline t44" style="">Bygger programvare uten utviklere </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185677"] > .t22.below.kicker`
  - **HTML:** `<div style="" class="kicker below t22"> 13 års ventetid er over: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185677"] > .t38.tm24`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm24" style="">– Setter en helt ny standard for hva det er mulig å få til i spill </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(120)`
  - **HTML:** `<div data-element-guid="0efef053-eb57-4e10-853e-0376f8f53e45" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185356"] > .t26.below.kicker`
  - **HTML:** `<div style="" class="kicker below t26"> Fornebubanen: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm37.t36`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm37" style="">– Det er ikke kontroll i det hele tatt </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7185567"]`
  - **HTML:** `<article data-element-guid="fe3be54c-5df9-4e30-9857-7c5cc4ac87e3" class="column small-12 large-5 small-abs-12 large-abs-5 " data-site-alias="tu" data-section="luftfart" data-tag="luftfart,ntb,innenriks" data-instance="7185567" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(122)`
  - **HTML:** `<div data-element-guid="29706c31-019e-42f6-8f70-5e06f5b54166" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7185360"]`
  - **HTML:** `<article data-element-guid="151e5ede-b50e-411a-bbcb-f20c305496ac" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="samferdsel" data-tag="ntb,innenriks,samferdsel,fornebubanen" data-instance="7185…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7184775"] > .t35.tm26`
  - **HTML:** `<h2 itemprop="headline" class="headline t35 tm26" style="">Disse datasentrene rammes av Statnett-frysen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t58.tm30`
  - **HTML:** `<h2 itemprop="headline" class="headline t58 tm30" style="">Microsoft: Kaskadefeil slo ut Outlook </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185269"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185269"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> USA: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185269"] > .t28`
  - **HTML:** `<h2 itemprop="headline" class="headline t28" style="">Kongsberg leverte systemer til tankskipet som krasjet i turistskip </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7184923"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7184923"] > .t26.below.kicker`
  - **HTML:** `<div style="" class="kicker below t26"> Krever 79 millioner fra Ruter: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t48.tm26`
  - **HTML:** `<h2 itemprop="headline" class="headline t48 tm26" style="">Mener bussene har kjørt 100.000 timer uten betaling </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="romfart"]`
  - **HTML:** `<article data-element-guid="9ddad457-83ef-440e-8f44-279f110bf668" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="romfart" data-tag="romfart" data-instance="7185417" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7184225"] > .t28`
  - **HTML:** `<h2 itemprop="headline" class="headline t28" style="">Her røk pendel-lageret på Strömsundsbron </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7185107"]`
  - **HTML:** `<article data-element-guid="629294a8-cf17-46ae-b2f0-da832cfc0d83" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="samferdsel" data-tag="ntb,tunnel,samferdsel,innenriks" data-instance="7185107" i…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t25.below.kicker`
  - **HTML:** `<div style="" class="kicker below t25"> Skatteetaten: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t36.tm20`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm20" style="">Må bremse store skyplaner grunnet sprengt Microsoft-kapasitet </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185176"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Statfjord A:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7185176"] > .tm17.t24`
  - **HTML:** `<h2 itemprop="headline" class="headline t24 tm17" style="">Denne delen av norsk energihistorie skal hogges opp der den ble bygget&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(128)`
  - **HTML:** `<div data-element-guid="54551631-64e8-4be5-8fa0-a4c94a508805" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185165"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185165"] > .t30`
  - **HTML:** `<h2 itemprop="headline" class="headline t30" style="">Nye amerikanske KI-restriksjoner kan ramme norske datasentre </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="energi,datasenter,ntb,utenriks"]`
  - **HTML:** `<article data-element-guid="1e3398a4-bd14-4989-8051-b624c8a07e15" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="energi" data-tag="energi,datasenter,ntb,utenriks" data-instance="7185122" itemsc…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm19.t32`
  - **HTML:** `<h2 itemprop="headline" class="headline t32 tm19" style="">Vil 3D-printe levende celler – pengene bremser arbeidet&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t46.tm22`
  - **HTML:** `<h2 itemprop="headline" class="headline t46 tm22" style="">Nye tog trolig forsinket igjen – kan gi kutt i togtilbudet </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(131)`
  - **HTML:** `<div data-element-guid="7caf4e13-4807-4a21-b4a9-c5183bcc4b27" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7182335"] > .t46`
  - **HTML:** `<h2 itemprop="headline" class="headline t46" style="">Økende motstand&nbsp; mot datasentre i USA </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.hasTextPadding.mobile-hasTextPadding.t40`
  - **HTML:** `<h2 itemprop="headline" class="headline t40 tm25 tum-green-dark color_mobile_tum-green-dark hasTextPadding mobile-hasTextPadding" style="">Klarte å fange Space X-rakett etter romtur </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.powered-by`
  - **HTML:** `<div class="powered-by "><a href="https://labradorcms.com/" target="_blank">Powered by Labrador CMS</a></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

