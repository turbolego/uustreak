# WCAG Violations Report for Teknisk Ukeblad Media AS

**Timestamp:** 2026-12-28T12:28:30.208Z
**URL:** [https://www.tu.no/](https://www.tu.no/)
**Total Violations:** 7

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
- **Count:** 4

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


### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Source:** Embedded code from Annonser
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/33423651\/tu_f_toppbanner_0, #\32 00_268_dfa7banner_html_inpage_0\.if`
  - **HTML:** `<iframe id="200_268_dfa7banner_html_inpage_0.if" src="//s0.2mdn.net/dfp/360371/5302991425/1773919220915/index.html" width="1000" height="300" frameborder="0" scrolling="no" allowfullscreen="true" style="width: 1000px; height: 300px;"></ifr…`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 5

#### Affected Elements:

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189548"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"]`
  - **HTML:** `<img itemprop="image" src="https://image.tu.no/?imageId=222933&amp;whRatio=1&amp;width=90&amp;height=90">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192436"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"]`
  - **HTML:** `<img itemprop="image" src="https://image.tu.no/?imageId=7142457&amp;y=11.52&amp;cropw=62&amp;whRatio=0.67&amp;x=20.1&amp;bbRatio=1&amp;croph=61.92&amp;width=90&amp;height=90">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190800"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"]`
  - **HTML:** `<img itemprop="image" src="https://image.tu.no/?imageId=222933&amp;whRatio=1&amp;width=90&amp;height=90">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `img[width="80"]`
  - **HTML:** `<img src="https://beta.tu.no/files/2026/09/01/TU-logo-RGB-gul.svg" width="80" height="56">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `img[width="128"]`
  - **HTML:** `<img src="https://beta.tu.no/files/2026/09/01/TUM-logo-RGB-hvit.svg" width="128" height="28">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 4

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-NO" dir="ltr" class="resp_fonts" data-hostpath="index" data-unite-user-state="not-authenticated not-subscribed" style="--lab-scrollbar-width: 0px;">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark

- **Target:** `#google_ads_iframe_\/33423651\/tu_f_toppbanner_0, html`
  - **HTML:** `<html>`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark

- **Target:** `#google_ads_iframe_\/33423651\/tu_f_toppbanner_0, #\32 00_268_dfa7banner_html_inpage_0\.if, html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark

- **Target:** `iframe[title="Tekjobb carousel"], html`
  - **HTML:** `<html><head></head><body></body></html>`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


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


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 316

#### Affected Elements:

- **Target:** `h1`
  - **HTML:** `<h1 class="hidden-heading"> Teknisk Ukeblad – daglige teknologinyheter </h1>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.placement-top > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#google_ads_iframe_\/33423651\/tu_f_toppbanner_0, #\32 00_268_dfa7banner_html_inpage_0\.if, .left`
  - **HTML:** `<div class="left">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#google_ads_iframe_\/33423651\/tu_f_toppbanner_0, #\32 00_268_dfa7banner_html_inpage_0\.if, #ctaLink`
  - **HTML:** `<a class="cta-btn" id="ctaLink" href="https://tekjobb.no"> <span class="cta-arrow">→</span> Se alle ledige stillinger </a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195830"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> NVE-sjefen om nettleieregningen: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195830"] > .t60.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t60" style="">– Lykke til med å fase inn titalls milliarder i statsbudsjettet </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7183434"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm20.t22.below`
  - **HTML:** `<div style="" class="kicker below t22 tm20"> KS etterlyser tilskuddsordninger: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7183434"] > .t37.tm25.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t37 tm25" style="">Uklart hvor lenge kommunene kan holde kritiske tjenester i gang uten strøm </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192287"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192287"] > .t22.below.kicker`
  - **HTML:** `<div style="" class="kicker below t22"> Ville ha mer ut av solcellene: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm37.t51.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t51 tm37" style="">Bygget sitt eget sandbatteri </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(4)`
  - **HTML:** `<div data-element-guid="0ed6543b-3797-4b7f-827e-8f818758d7fb" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(5)`
  - **HTML:** `<div data-element-guid="d44cc627-5f5b-4dfa-8435-13a0b2c23d06" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(6)`
  - **HTML:** `<div data-element-guid="d489aad9-07c7-43ea-ac5e-49b4815376b8" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(7) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7196683"]`
  - **HTML:** `<article data-element-guid="51bcf105-4f98-4541-b402-98da2cdb7656" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="analyse" data-tag="spåkula 2027,spåkula,analyse,spåkule" data-instance="7196683"…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193380"] > .t46.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t46" style="">Den myldrende maurtua under fjorden </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="økonomi,drivstoff,energi"]`
  - **HTML:** `<article data-element-guid="1496127a-b67d-4b08-b60f-8fe6851f9087" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="energi" data-tag="økonomi,drivstoff,energi" data-instance="7194694" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/5703105"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(12)`
  - **HTML:** `<div data-element-guid="f9bbb295-cb7f-4529-b8bb-361c15cfb28f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(13)`
  - **HTML:** `<div data-element-guid="7ef90d12-dd7d-40d6-aa0c-95f58c4b570f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(14) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(15)`
  - **HTML:** `<div data-element-guid="033d3d63-4a12-4008-959d-3e4b2faabfb8" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t59`
  - **HTML:** `<h2 itemprop="headline" class="headline t59 tm30" style="">Advarer mot hodeløs bruk av KI-agenter </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.adZone-parallax > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t49.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t49 tm23" style="">KI-agentene skulle hacke, men ble opptatt med retrospill </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7197947"]`
  - **HTML:** `<article data-element-guid="adc949ce-91c6-4c6b-bfae-a4cb449e9077" class="column small-12 large-3 small-abs-12 large-abs-3 " data-site-alias="tu" data-section="forsvar" data-tag="forsvar,krigen i ukraina,sikkerhet" data-instance="7197947" i…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7197771"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7197771"] > .t33.tm26.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t33 tm26" style="">Testet angrep på Kertsjbroen med identiske kopier </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7196739"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Studenter får unike KI-data i flytende lab: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7196739"] > .tm33.t45.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t45 tm33" style="">– Det er kostbart utstyr, du kan ikke gjøre feil </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7197634"]`
  - **HTML:** `<article data-element-guid="daf8facb-ed27-419f-9723-7f75295dab56" class="column small-12 large-5 small-abs-12 large-abs-5 " data-site-alias="tu" data-section="forsvar" data-tag="sjøforsvaret,forsvar,forsvarsmateriell,verft,maritim" data-in…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7197506"] > .t22.below.kicker`
  - **HTML:** `<div style="" class="kicker below t22"> NSM advarte om julerush av cyberangrep: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t49.tm31.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t49 tm31" style="">– Ganske drøyt at de ber folk dra ut kontakten </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(23)`
  - **HTML:** `<div data-element-guid="85c225bf-ea84-4b3d-b2b5-f63f12c46dfb" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195226"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.34;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t67`
  - **HTML:** `<h2 itemprop="headline" class="headline t67 tm32" style="">Spår nytt mønster for strømprisene </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7197591"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:1;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7197591"] > .t41.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t41" style="">Ukraina kjøper lette jagerfly fra Tsjekkia </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7186033"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.27;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7186033"] > .t36.tm25.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm25" style="">Nye krav til datasikkerhet for hackbart utstyr er fortsatt langt unna </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7197803"] > .t18.below.kicker`
  - **HTML:** `<div style="" class="kicker below t18"> Hafslund: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t23.tm25.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t23 tm25" style="">Har funnet fukt på tre steder etter fjernvarmebruddet&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7196346"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t18.tm19.below`
  - **HTML:** `<div style="" class="kicker below t18 tm19"> E-tjenestens overvåkingsmetoder: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm35`
  - **HTML:** `<h2 itemprop="headline" class="headline t31 tm35" style="">– Staten har tapt på alle viktige punkter </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="ccs,bygg,klima,debatt,co2"]`
  - **HTML:** `<article data-element-guid="be959d51-c5f2-490a-b344-1e096a6d6e4e" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="ccs,bygg,klima,debatt,co2" data-instance="7195387" itemscope="…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(28)`
  - **HTML:** `<div data-element-guid="74ad92b2-3adc-4d8d-877f-176afe49778a" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192400"] > .t21.below.kicker`
  - **HTML:** `<div style="" class="kicker below t21"> Oslofjorden: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t48.tm26.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t48 tm26" style="">Sprenger miner fra krigen: – Sprengstoffet fungerer fortsatt ganske bra </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(31)`
  - **HTML:** `<div data-element-guid="378d1b94-1dea-4004-ac75-ee042c35546f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7196961"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7196961"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Medier: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7196961"] > .t37.tm25.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t37 tm25" style="">Flere land vil vedlikeholde ukrainske F-16-fly </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7196878"]`
  - **HTML:** `<article data-element-guid="ae7ae360-fe59-4b31-a598-63f31a56e9d6" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="helse" data-tag="fra forskning,helse" data-instance="7196878" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t65`
  - **HTML:** `<h2 itemprop="headline" class="headline t65 tm23" style="">Slik sviktet fjernvarmerørene </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t21.tm20.below`
  - **HTML:** `<div style="" class="kicker below t21 tm20"> Vi tillate enda mindre dagslys: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t50.tm26.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t50 tm26" style="">– Det blir ikke flere boliger av dette. Det er bare fantasi </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7197007"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(35)`
  - **HTML:** `<div data-element-guid="c25a4601-d490-47bc-85ea-492d3a7ad25d" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(36)`
  - **HTML:** `<div data-element-guid="4ac946d2-ccb6-4b45-b53d-03531ed1fcce" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t39.tm20.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t39 tm20" style="">Fant punkt med fukt i isolasjonen under kontroll av fjernvarmerør&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7197332"]`
  - **HTML:** `<article data-element-guid="10ac254c-76bc-47ba-8319-29a3c4515a47" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="samferdsel" data-tag="samferdsel,sørlandsbanen,ntb,innenriks,bergensbanen,vy" da…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(38)`
  - **HTML:** `<div data-element-guid="c50b694d-3426-4b46-9989-5c7022db4844" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm19.t29.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm19" style="">Ife tester ny aluminiums-teknologi med råstoff fra Grønland </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7190339"] > .t50.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t50" style="">Slipper KI løs på svært sensitive data </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(40)`
  - **HTML:** `<div data-element-guid="5c99134b-421b-4e42-b64f-6378d9b6d640" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7196854"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.33;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7196854"] > .t25.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t25 tm23" style="">Satte KI-agenter til å arbeide – begynte å skrive poesi og fødte en «datter» </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195153"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Forsvarsdepartementet mot gründere: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195153"] > .t38.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t38" style="">Krever å få utlevert radar-prototyp </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(42)`
  - **HTML:** `<div data-element-guid="c30669a1-e48a-42e1-94f2-17d6a7a4d62d" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195553"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t31.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t31 tm23" style="">Har tapt over en halv milliard – nå kan Beyonder få nye eiere </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm19.t27.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t27 tm19" style="">Norsk KI-verktøy skal effektivisere planleggingen av ny infrastruktur </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(44)`
  - **HTML:** `<div data-element-guid="4410ef0a-39d2-4f7f-a893-15c40fb44331" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm16`
  - **HTML:** `<div style="" class="kicker below tm16"> Mener Micaelsen kaster dem under bussen: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm37.t36.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm37" style="">– IT-avdelingene holdes som gissel </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7196259"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm31.t29.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm31" style="">Første nye radar løftet på plass på Vågsøy </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(46)`
  - **HTML:** `<div data-element-guid="56de449a-296e-4628-97c7-cbbf4d36f030" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(47)`
  - **HTML:** `<div data-element-guid="9334d0a5-0b3c-495b-8446-bace9c964963" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(48)`
  - **HTML:** `<div data-element-guid="c273e796-971f-4e81-9c41-03cd6d7b29f4" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(49)`
  - **HTML:** `<div data-element-guid="e39d7536-9489-45a5-96fc-fcda9d2d7901" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187260"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="elbil"]`
  - **HTML:** `<article data-element-guid="85f8a7d8-7194-4fd2-a1a0-895932ef34a0" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="elbil" data-tag="elbil" data-instance="7193662" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="industri,luftfart,brann"]`
  - **HTML:** `<article data-element-guid="5aef0479-4f65-4b5c-b27b-8f952fe55d53" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="industri" data-tag="industri,luftfart,brann" data-instance="7196527" itemscope="…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7196049"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t43.tm26.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t43 tm26" style="">Her fant Hafslund årsaken til fjernvarme-lekkasjene </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195696"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195696"] > .t45.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t45" style="">Krafttilgangen kan avgjøre Morrow-salget </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="samferdsel,infrastruktur"]`
  - **HTML:** `<article data-element-guid="d3fd3ec9-32d8-4482-a8fb-560f14fb22a8" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="samferdsel" data-tag="samferdsel,infrastruktur" data-instance="7196378" itemscop…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7196325"] > .t41.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t41" style="">Storinnkjøp av russisk LNG til EU rett før forbud: – Det er naturlig </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-section="it"]`
  - **HTML:** `<article data-element-guid="b5efe23d-4ecc-4e42-844d-37cea89fadd9" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="it" data-tag="energi,alpint,skianlegg,it" data-instance="7195643" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(54)`
  - **HTML:** `<div data-element-guid="efe8e46d-3198-45a6-b653-d509f03f25fd" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t45.tm22.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t45 tm22" style="">NVE kaller Hafslund inn på teppet etter fjernvarmebrudd </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t27.tm25.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t27 tm25" style="">Vil produsere langtrekkende luftvern-missiler i Danmark </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195948"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.42;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm33.t43.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t43 tm33" style="">Mener rustne rør er årsaken </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t45.tm20.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t45 tm20" style="">Finland skroter den nye nordiske uniformen – Norge fortsetter&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7196095"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Equinor: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t41.tm20.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t41 tm20" style="">Vil bygge ut Wisting-feltet med produksjonsskip og gassturbin </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7195542"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Store navn på listen: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7195542"] > .t34.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t34" style="">Disse 600 virksomhetene meldte avvik i rekordmåneden </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t30.tm25.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm25" style="">Vil vrake dagens strømkø og innføre ny datasenteravgift </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195955"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195955"] > .t38.tm27.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm27" style="">Usikkerhet om busstilgang når 12.000 togpendlere må bytte reisemåte </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="gruvedrift,industri"]`
  - **HTML:** `<article data-element-guid="bcf75869-e5d6-4336-88d0-4065f29cb0f6" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="industri" data-tag="gruvedrift,industri" data-instance="7195985" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195700"] > .t34.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t34" style="">Dansk etterretning: Russland har planlagt likvideringer </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="energi,olje og gass,arktis"]`
  - **HTML:** `<article data-element-guid="8b3abcc4-1852-4aec-8a3d-5ad3217ae943" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="energi" data-tag="energi,olje og gass,arktis" data-instance="7195937" itemscope=…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195628"] > .t20.below.kicker`
  - **HTML:** `<div style="" class="kicker below t20"> Celsio-sjefen om fjernvarmebrudd: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t41.tm28.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t41 tm28" style="">– Sjekker nå alle rør fra samme tidsperiode </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195458"] > .t20.below.kicker`
  - **HTML:** `<div style="" class="kicker below t20"> Synlig damp i forkant av hendelsene:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t41.tm29.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t41 tm29" style="">– Naturlig å se dem i sammenheng </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm24.t32.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t32 tm24" style="">Etter dramaet: Har satt opp ny kran midt på byggetomten </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195540"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.36;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195540"] > .t43.tm22.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t43 tm22" style="">Norske bedrifter får milliardkontrakter på nye CV90 </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t31.tm24.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t31 tm24" style="">Anklager regjeringen for å lure endringer inn bakveien: – Kan skade norsk forsvarsindustri </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="debatt,samferdsel"]`
  - **HTML:** `<article data-element-guid="78e111dd-7dd8-41c1-986a-56d696b64c44" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="debatt,samferdsel" data-instance="7193540" data-image-float="f…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t56`
  - **HTML:** `<h2 itemprop="headline" class="headline t56 tm21" style="">Krabbeselskap dropper datasenterplaner </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(65)`
  - **HTML:** `<div data-element-guid="2127f325-c8a0-4f8f-b6d7-61332c31c118" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t42.tm25.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t42 tm25" style="">Hæren fikk nye overvåkingsdroner på rekordtid </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t26.tm29.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t26 tm29" style="">Utviklingen av skip med kjernekraft bremses av saltmangel – og Google </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195255"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195255"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Morrow-salget: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195255"] > .t30.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t30" style="">Ber om hastemøte med Aasland </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7195271"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.26;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t45.tm27.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t45 tm27" style="">Danmark kjøper norske missiler til F-35-flyene </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7195027"]`
  - **HTML:** `<article data-element-guid="e34b22ef-57c0-4e77-a191-f9e2511715b2" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="samferdsel" data-tag="jernbane,samferdsel" data-instance="7195027" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7194615"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.4;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm28.t30.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm28" style="">F-35-familien kan snart bli utvidet med to land </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="strøm,energi"]`
  - **HTML:** `<article data-element-guid="702ee50f-fa1c-43b2-a194-f76f80e9f91b" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="energi" data-tag="strøm,energi" data-instance="7195036" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7194883"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.32;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7194883"] > .t53.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t53" style="">Nettleien skal opp – det skal også prisforskjellene </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="debatt,elbil,energi"]`
  - **HTML:** `<article data-element-guid="c560f100-dd88-4672-8e6d-fc07a44fef77" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="debatt,elbil,energi" data-instance="7193423" data-image-float=…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7194485"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7194485"] > .t23.tm26.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t23 tm26" style="">Nettleia skal opp 70 prosent: <br class="newline newline-desktop">– En stor bekymring </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7192424"]`
  - **HTML:** `<article data-element-guid="b58daa47-feaf-4ed8-a291-0aca74ab1b2b" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="kommentar" data-tag="kommentar" data-instance="7192424" data-image-float="floatL…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7194826"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.26;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7194826"] > .t51.tm22.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t51 tm22" style="">110 millioner til forskning på datasenter-spillvarme </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.color_mobile_no_bg_color.fullwidthTarget.content > unite-player, #status-container`
  - **HTML:** `<div class="container" id="status-container"> <div class="loading" id="status-message">Initialiserer...</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.text_multiline`
  - **HTML:** `<div data-element-guid="4900701b-af54-429b-bb20-a73e5b0a6c7d" class="column text_multiline small-12 large-12 small-abs-12 large-abs-6">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="selvkjørende biler,elbil"]`
  - **HTML:** `<article data-element-guid="aef15dfd-bbd8-4236-8a4e-076561633dc6" class="column small-12 large-12 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="elbil" data-tag="selvkjørende biler,elbil" data-instance="7194855" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t31.tm27.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t31 tm27" style="">Data fra Forskningsrådet på avveie: – Vi er dypt fortvilet&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7194617"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm39`
  - **HTML:** `<h2 itemprop="headline" class="headline t47 tm39" style="">Sverige har fått en helt ny stridsbåt </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="energi,hacking,sikkerhet"]`
  - **HTML:** `<article data-element-guid="4a59c509-bd72-4265-85f0-7cc800c73832" class="column small-12 large-9 small-abs-12 large-abs-9 " data-site-alias="tu" data-section="energi" data-tag="energi,hacking,sikkerhet" data-instance="7194805" data-image-f…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7194531"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7194531"] > .t40.tm21.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t40 tm21" style="">USA vil trolig åpne for supersonisk sivilflyging over land </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7194459"]`
  - **HTML:** `<article data-element-guid="28c556ca-f763-4ebc-85a1-c090792c9df7" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="forsvar" data-tag="forsvarsmateriell,sjøforsvaret,forsvar" data-instance="719445…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="energi,atomkraft"]`
  - **HTML:** `<article data-element-guid="891c3d7e-23ac-44f9-aad5-9c33049d2faa" class="column small-12 large-3 small-abs-12 large-abs-3 " data-site-alias="tu" data-section="energi" data-tag="energi,atomkraft" data-instance="7194712" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191392"] > .t22.below.kicker`
  - **HTML:** `<div style="" class="kicker below t22"> Titalls milliarder kroner i spill: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191392"] > .t52.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t52" style="">Equinor-oljefelt står fortsatt uten tillatelse til oppstart </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7193729"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.34;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7193729"] > .t38.tm29.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm29" style="">Sverige har øvd på fiberreparasjon i krise i 21 år – Norge har ikke hatt sin første øvelse </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7194692"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7194692"] > .t22.below.kicker`
  - **HTML:** `<div style="" class="kicker below t22"> Regjeringen: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm31.t32.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t32 tm31" style="">Alle skal være på vei til kvantesikker kryptografi i løpet av 2027 </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7179968"] > .t27.below.kicker`
  - **HTML:** `<div style="" class="kicker below t27"> Ingeniørstudiet:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7179968"] > .t48.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t48 tm23" style="">Professor vil holde studentene lenger på skolen – på grunn av KI </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(79)`
  - **HTML:** `<div data-element-guid="5253ee95-ae3c-45ed-858f-c7c6ea3dd80f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193447"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193634"] > .t38.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t38" style="">Kan bli buss for tog i nesten ett år </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(81)`
  - **HTML:** `<div data-element-guid="39c55f70-e2d5-43eb-b9d1-7a29fa85af5f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193741"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Krever 38 mill. etter verkstednekt: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t63.tm32.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t63 tm32" style="">Jernbaneselskapene peker på hverandre </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="bakterier,fra forskning,helse"]`
  - **HTML:** `<article data-element-guid="9ad62bb6-8eee-409c-9485-9eae0635e109" class="column small-12 large-12 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="helse" data-tag="bakterier,fra forskning,helse" data-instance="7192632" itemsco…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193000"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t38.tm26.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm26" style="">Vil opprette egen innsatsstyrke for teknologi </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="luftfart"]`
  - **HTML:** `<article data-element-guid="4838b7fe-8795-4c92-b67b-dc88d3640312" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="luftfart" data-tag="luftfart" data-instance="7194121" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(84)`
  - **HTML:** `<div data-element-guid="5f4d8b9f-217f-4cd6-9023-9fbeee45d1e3" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(85)`
  - **HTML:** `<div data-element-guid="0c86df87-726c-409d-9642-3e08f876e4fb" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(86)`
  - **HTML:** `<div data-element-guid="0869c404-1a20-47af-b2ad-e96cb455b496" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="samferdsel,debatt"]`
  - **HTML:** `<article data-element-guid="0179ac32-cbb4-4237-b35c-ba75b4f97c94" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="samferdsel,debatt" data-instance="7192750" data-image-float="f…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193762"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193762"] > .t35.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t35" style="">Det var ingen sprinkler i hallen som brant ned </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192963"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192963"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Theta: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t24.tm25.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t24 tm25" style="">Slik er det danske Facebook-alternativet bygget opp </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(88)`
  - **HTML:** `<div data-element-guid="19291c11-e210-4bd5-a1c8-ce23ece14959" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7194003"]`
  - **HTML:** `<article data-element-guid="5e213514-0507-4af9-9c46-958000de4d9e" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="industri" data-tag="innenriks,industri,politikk,datasenter,ntb" data-instance="7…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193140"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t33.tm22.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t33 tm22" style="">Kontrollkomiteen krever innsyn i Morrows milliardlån </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193078"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Alstom avviser produktfeil: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193078"] > .t48.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t48 tm23" style="">Walkietalkie kan slå ut førerskjermen på norske tog </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="brann,bygg"]`
  - **HTML:** `<article data-element-guid="350e822f-004b-4cb2-b181-5832a3c7043f" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="bygg" data-tag="brann,bygg" data-instance="7193943" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t48.tm25.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t48 tm25" style="">Ukraina-portal mister øremerkede Nansen-midler </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7193564"] > .t39.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t39" style=""> Meta Muse kan kjenne deg uten at du vet det </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7192436"]`
  - **HTML:** `<article data-element-guid="c8b7cb14-6783-4192-8fd0-114577e334d0" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="kommentar" data-tag="kommentar" data-instance="7192436" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7193667"]`
  - **HTML:** `<article data-element-guid="d6eaeb65-627e-4958-ac35-107ca213100f" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="bygg" data-tag="bygg,brann,trondheim,ntb,innenriks" data-instance="7193667" item…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t50.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t50 tm23" style="">Borer 2000 meter dyp energibrønn på Rennesøy </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(94)`
  - **HTML:** `<div data-element-guid="602aa47f-7326-4f27-81de-4f6098c580c4" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193290"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Watchbird i retten:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t53.tm29.color_mobile_no_bg_color`
  - **HTML:** `<h2 itemprop="headline" class="headline t53 tm29 color_mobile_no_bg_color" style="">&nbsp;– Vi føler oss spedalske </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192277"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192277"] > .t23.below.kicker`
  - **HTML:** `<div style="" class="kicker below t23"> Frykt for atomvåpen i rommet: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192277"] > .t38.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm23" style="">Russland vil ikke si hva slags satellitter de skyter opp </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192198"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Ife: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t39.tm21.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t39 tm21" style="">Gammel idé kan endre aluminiums-produksjon slik vi kjenner den </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="olje og gass,energi"]`
  - **HTML:** `<article data-element-guid="949c143f-414d-4826-9943-54db2efd1960" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="energi" data-tag="olje og gass,energi" data-instance="7193533" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187492"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187492"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Vil skille dronekjøp fra programvare: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187492"] > .t46.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t46" style="">&nbsp;– Det du kjøper i dag, kan bli bedre i morgen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191204"] > .t38.tm27.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm27" style="">Slår alarm om nye fartøy: <br class="newline newline-mobile"><br class="newline newline-desktop">– Ganske hjelpeløst </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t36.tm20.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm20" style="">Nscale stanser arbeid på gigantisk datasenter i USA </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7193060"] > .t35.tm29.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t35 tm29" style="">Open AI sier modell viste tegn på «bevissthet» </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7193285"]`
  - **HTML:** `<article data-element-guid="00acb7bf-6906-4408-8991-df6c8c9f4a9e" class="column small-12 large-3 small-abs-12 large-abs-3 " data-site-alias="digi" data-section="telekom" data-tag="ntb,lyse,innenriks,telia,telekom" data-instance="7193285" i…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192708"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Møttes i retten: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t28.tm20.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t28 tm20" style="">– Watchbird står igjen med 32.879 masker som er produsert for Ukraina </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(101)`
  - **HTML:** `<div data-element-guid="eca42e71-5225-4606-8a6d-be8130bd77d7" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="datasenter,energi,debatt"]`
  - **HTML:** `<article data-element-guid="c6986b65-be23-4032-9367-573be6652c1a" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="debatt" data-tag="datasenter,energi,debatt" data-instance="7192353" data-image-f…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t27.tm20.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t27 tm20" style="">Tieto danket ut norsk konkurrent på IT-system for 32 kommuner </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `span[data-lab-text_size_mobile="20"]`
  - **HTML:** `<span data-lab-text_size_mobile="20" class="tm20">Vard og Kongsberg-samarbeid:</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `span[data-lab-text_size_mobile="26"]`
  - **HTML:** `<span data-lab-text_size_mobile="26" class="t45 tm26" data-lab-text_size_desktop="45">– Et sterkt utgangspunkt for å levere moderne militærfartøy</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t63.tm22.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t63 tm22" style="">Rykende uenighet i verftsmiljøet om de nye forsvarsfartøyene </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192725"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192725"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Studie: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192725"] > .t38.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm23" style="">KI-bruken økte arbeidsmengden i stedet for å redusere den </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t46.tm25.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t46 tm25" style="">Norge kjøper artilleri-simulatorer til halv milliard&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="elbil,forsvar,sikkerhet"]`
  - **HTML:** `<article data-element-guid="d62f05c5-a724-4ce3-8c1f-64adc97b46dd" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="elbil" data-tag="elbil,forsvar,sikkerhet" data-instance="7193162" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192695"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> NSM varslet om kritisk sårbarhet: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t37.tm26.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t37 tm26" style="">Nesten ingen følger rådene </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7192909"]`
  - **HTML:** `<article data-element-guid="f6e9da0b-f0ae-4e69-b058-1918b9fc036c" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="industri" data-tag="industri,datasenter,ntb,innenriks" data-instance="7192909" i…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192917"] > .t51.tm22.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t51 tm22" style="">Staten overtar styringen av rombasen på Andøya </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="arktis,energi"]`
  - **HTML:** `<article data-element-guid="8ae121c6-bb44-48a4-a055-44c0d6e6e043" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="energi" data-tag="arktis,energi" data-instance="7192699" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192926"] > .t22.below.kicker`
  - **HTML:** `<div style="" class="kicker below t22"> Romeriksporten:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192926"] > .t32.tm22.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t32 tm22" style="">Stenges igjen: Skal bytte 26 km kontaktledning på 16 døgn </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192882"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Greenpeace: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t37.tm19.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t37 tm19" style="">Varsler klimasøksmål mot Equinor </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192737"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Sokkeldirektoratet: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t39.tm28.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t39 tm28" style="">Det er nesten fire ganger mer kobber på sokkelen enn man har trodd </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191467"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t60.tm37.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t60 tm37" style="">Fusjonskraft kan gi atombombeproblem </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192776"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.34;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192776"] > .t28.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t28" style="">Norsk leverandør-eksport mot ny rekord </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192332"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192332"] > .t21.below.kicker`
  - **HTML:** `<div style="" class="kicker below t21"> Sikkerhetsorganisasjon: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192332"] > .t27.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t27" style="">– KI-modellene blir vanskeligere å overvåke </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(112)`
  - **HTML:** `<div data-element-guid="f8e81058-f854-4c54-b21e-ec74be75a18f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192705"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm18.t29.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm18" style="">Fensfeltet blir strategisk prosjekt i EU:&nbsp;– Dette er en kjempenyhet </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7192741"]`
  - **HTML:** `<article data-element-guid="d5b667cb-0678-4fce-8570-01712baabca5" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="forsvar" data-tag="forsvar,luftfart,innenriks,krigen i ukraina,ntb,riksrevisjone…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192576"] > .t30.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm23" style="">Vil utrede milliardplan for overskuddsvarme fra datasentre&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7190800"]`
  - **HTML:** `<article data-element-guid="2b627f70-fcd3-4faf-831a-20a9ca8c678c" class="column small-12 large-8 small-abs-12 large-abs-8 " data-site-alias="tu" data-section="kommentar" data-tag="arktis,juss og samfunn,forsvar,kommentar,svalbard,sikkerhet…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t43.tm22.color_mobile_no_bg_color`
  - **HTML:** `<h2 itemprop="headline" class="headline t43 tm22 color_mobile_no_bg_color" style="">Oslo-togene kom oftere til riktig tid – fordi togtilbudet ble dårligere </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7192394"]`
  - **HTML:** `<article data-element-guid="085d1cb0-6c96-486a-934e-0459a7bfaa42" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="strøm,nettverk og infrastruktur,energi,debatt" data-instance="…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm31.t27.color_mobile_no_bg_color`
  - **HTML:** `<h2 itemprop="headline" class="headline t27 tm31 color_mobile_no_bg_color" style="">Dropper millionkrav mot statlig IT-leverandør </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="industri,ntb,innenriks,equinor"]`
  - **HTML:** `<article data-element-guid="1506546c-74f3-4216-a1c5-ca3046a04014" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="industri" data-tag="industri,ntb,innenriks,equinor" data-instance="7192608" item…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191396"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191396"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Betaler 40 mill. mer for strøm enn i 2021:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t43.tm24.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t43 tm24" style="">– Realiteten er jo at flere må gå under for at noe skal skje </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-section="politikk"]`
  - **HTML:** `<article data-element-guid="cb132851-b524-479f-8d9b-a157e2434bce" class="column small-12 large-5 small-abs-12 large-abs-5 " data-site-alias="tu" data-section="politikk" data-tag="ntb,kraft,innenriks,politikk,strømpris" data-instance="71925…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192310"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Bane Nor:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192310"] > .tm21.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline tm21" style="">Vil utbedre over 50 tunneler med brannfarlig skum innen 2030 </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t27.tm21.below`
  - **HTML:** `<div style="" class="kicker below t27 tm21"> Alstom: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm34.t52.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t52 tm34" style="">Risikerer milliardbøter for forsinkede tog </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191702"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.37;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t51.tm27.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t51 tm27" style="">Verner 100 oljeblokker i Arktis: Dette er iskanten </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192134"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Enighet om statsbudsjettet:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t54.tm33.color_mobile_no_bg_color`
  - **HTML:** `<h2 itemprop="headline" class="headline t54 tm33 color_mobile_no_bg_color" style="">Dette fikk MDG gjennomslag for&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192295"] > .t20.below.kicker`
  - **HTML:** `<div style="" class="kicker below t20"> Offshore Norge: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t54.tm24.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t54 tm24" style="">– Dette er direkte useriøst </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t45.tm28.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t45 tm28" style="">Stø skrur opp tempoet for kvantesikker BankID </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="energi,krigen i ukraina"]`
  - **HTML:** `<article data-element-guid="f31950b2-5c02-47e0-a04a-0356e0d8352d" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="energi" data-tag="energi,krigen i ukraina" data-instance="7192407" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192084"] > .t29.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline t29" style="">Sverige sier stopp til store nettilknytninger </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7192072"]`
  - **HTML:** `<article data-element-guid="85c2abc7-be3b-4c18-a88f-9ab716f938ce" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="energi" data-tag="vindturbin,vestas,utenriks,ntb,energi,vindkraft" data-instance…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192118"] > .tm19.headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline tm19" style="">Tomt for penger – stanser arbeidet med Ringeriksbanen og E16 </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(125)`
  - **HTML:** `<div data-element-guid="6bf0deda-ef86-456d-870d-bbf5b12d9f78" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(126)`
  - **HTML:** `<div data-element-guid="316be40a-bc60-4adb-a8eb-f762d727643c" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190828"] > .tm17.t22.below`
  - **HTML:** `<div style="" class="kicker below t22 tm17"> Lege om bedragerierklært blodprøveteknologi: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm45`
  - **HTML:** `<h2 itemprop="headline" class="headline t51 tm45" style="">– Det er ikke ren science fiction </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="elbil,mercedes benz,industri"]`
  - **HTML:** `<article data-element-guid="de31dfe9-9428-457a-bf44-210d78330d0a" class="column small-12 large-3 small-abs-12 large-abs-3 " data-site-alias="tu" data-section="industri" data-tag="elbil,mercedes benz,industri" data-instance="7191976" itemsc…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(128)`
  - **HTML:** `<div data-element-guid="e0617bbe-af51-4c1b-a4bc-1e6506215175" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/historie/atomkanonen/7185814"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7191948"]`
  - **HTML:** `<article data-element-guid="589f30d4-c84d-4efb-b7aa-ee5162456cba" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="energi" data-tag="energi,batteri,energilagring,scatec" data-instance="7191948" i…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7191519"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Første land i verden: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm33.t38.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm33" style="">Gjør det ulovlig å betale løsepenger etter utpressings-virus </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(131)`
  - **HTML:** `<div data-element-guid="a2caf3a3-6b07-4f13-a259-4cb413cd405f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191632"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.94;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191632"] > .tm33.t45.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t45 tm33" style="">Endelig får de over 60 år gamle bombeflyene helt nye motorer </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188994"] > .t31.tm28.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t31 tm28" style="">Nye skip får plass til 24.000 containere </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7190629"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7191166"]`
  - **HTML:** `<article data-element-guid="789a56ab-41a7-4bf1-9f95-8f65ef7b01e4" class="column small-12 large-5 small-abs-12 large-abs-5 " data-site-alias="tu" data-section="debatt" data-tag="debatt" data-instance="7191166" data-image-float="floatLeft" i…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191149"] > .headline[itemprop="headline"]`
  - **HTML:** `<h2 itemprop="headline" class="headline " style="">Ap gjør helomvending i omstridt plan for ingeniørutdanningen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t50.tm27.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t50 tm27" style="">Appgründere får 3,5 mill. fra Forsvarsdepartementet&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7191024"]`
  - **HTML:** `<article data-element-guid="8197d0e4-d336-4f41-bfa1-4490723c0353" class="column small-12 large-12 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="kommentar" data-tag="kommentar" data-instance="7191024" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm28.t24.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t24 tm28" style="">Hackere truer Vestlandets største kraftselskap </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(136)`
  - **HTML:** `<div data-element-guid="1d9a218e-e79f-48ee-862f-e3c8117bf1ad" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm34.t42.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t42 tm34" style="">De nye fregattenes forlengede arm i kamp mot ubåter </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7189418"] > .tm20.below.kicker`
  - **HTML:** `<div style="" class="kicker below tm20"> Sårbar avhengighet: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7189418"] > .t23.tm26.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t23 tm26" style="">– Alle i Norge stoler på Microsoft. Ingen snakker om alternative programmer </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="sikkerhet,nsm,kryptering"]`
  - **HTML:** `<article data-element-guid="6ebbafa1-fbec-4190-9ff2-bd6515df3c0a" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="sikkerhet" data-tag="sikkerhet,nsm,kryptering" data-instance="7191527" itemsco…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189096"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t55.tm27.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t55 tm27" style="">Sjefens inntekt økte med 3,4 mill før konkursen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-section="podkast"]`
  - **HTML:** `<article data-element-guid="7fd82220-000f-421e-bdf9-dad83d58c116" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="podkast" data-tag="huawei,kina,podkast,teknisk sett,bilteknologi" data-instance=…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t28.tm19.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t28 tm19" style="">Sopra Steria innrømmer KI-feil: Ga ansatte Claude-tilgang uten en plan </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t52.tm20.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t52 tm20" style="">Vil endre jernbaneloven – og få plass til flere tog </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t19`
  - **HTML:** `<div style="" class="kicker below t19"> Norsk kameraprodusent:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t36.tm21.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm21" style="">Venter på eksportlisens: – Provoserer meg helt inn i kjernen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190773"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.33;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190773"] > .t30.tm21.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm21" style="">Kraftig olje-dominans i inntektstoppen i energibransjen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(142)`
  - **HTML:** `<div data-element-guid="30b859c5-fbd0-4cfa-88dd-ca80772e9bde" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190780"] > .t25.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t25 tm23" style="">TU-lesere frykter at KI vil utslette dem – les svarene her </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7190303"] > .t21.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t21 tm23" style="">– Man kan ikke lenger utelukke at ikke-fagpersoner utvikler biovåpen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7190125"]`
  - **HTML:** `<article data-element-guid="47a0b052-f166-4481-8a6e-ea2002ea54f5" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="debatt" data-instance="7190125" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t69`
  - **HTML:** `<h2 itemprop="headline" class="headline t69 tm24" style="">Nektet å ta imot radar til under halv pris – ender i retten </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189552"] > .t40.tm21.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t40 tm21" style="">Lynrask propelldrone skal kunne slå ut russiske jetdroner </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t46.tm29.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t46 tm29" style="">Bjørvika City: Lagde GTA for konsulentbransjen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189084"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm33.t29.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm33" style="">Ukraina kan få enda en jagerflytype </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7189876"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Nær halvparten går til krypto: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t39.tm23.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t39 tm23" style="">– Bruker for mye av strømmen vår, gir lite tilbake </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#markup_7190540 > .fullwidthTarget.content > unite-player, #status-container`
  - **HTML:** `<div class="container" id="status-container"> <div class="loading" id="status-message">Initialiserer...</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t29.tm29.headline`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm29" style="">Her lages millioner av liter med julebrus – hvert år&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.powered-by`
  - **HTML:** `<div class="powered-by "><a href="https://labradorcms.com/" target="_blank">Powered by Labrador CMS</a></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

