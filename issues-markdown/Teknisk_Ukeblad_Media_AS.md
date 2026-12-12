# WCAG Violations Report for Teknisk Ukeblad Media AS

**Timestamp:** 2026-12-12T17:07:59.076Z
**URL:** [https://www.tu.no/](https://www.tu.no/)
**Total Violations:** 5

## Violation Details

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

- **Target:** `#google_ads_iframe_\/33423651\/tu_f_toppbanner_0, #celtra-external-content`
  - **HTML:** `<iframe id="celtra-external-content" src="about:blank" frameborder="0" scrolling="no" allowfullscreen="" width="1000px" height="300px" class="notranslate" style="position: relative; border: 0px; display: block; margin: 0px auto;"></iframe>`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 4

#### Affected Elements:

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192436"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"][pinger-seen="true"]`
  - **HTML:** `<img itemprop="image" src="https://image.tu.no/?imageId=7142457&amp;y=11.52&amp;cropw=62&amp;whRatio=0.67&amp;x=20.1&amp;bbRatio=1&amp;croph=61.92&amp;width=90&amp;height=90" pinger-seen="true">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190800"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"][pinger-seen="true"]`
  - **HTML:** `<img itemprop="image" src="https://image.tu.no/?imageId=222933&amp;whRatio=1&amp;width=90&amp;height=90" pinger-seen="true">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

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


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 280

#### Affected Elements:

- **Target:** `h1`
  - **HTML:** `<h1 class="hidden-heading"> Teknisk Ukeblad – daglige teknologinyheter </h1>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.placement-top > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193000"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Livsvitenskapsbygningen: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t55.tm19`
  - **HTML:** `<h2 itemprop="headline" class="headline t55 tm19" style="">Kilometervis med kabler og rør skal sikre forskning i verdensklasse </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(2)`
  - **HTML:** `<div data-element-guid="e64bd2d5-cd53-4a36-beab-f9d55ef6c7de" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="debatt,samferdsel"]`
  - **HTML:** `<article data-element-guid="0179ac32-cbb4-4237-b35c-ba75b4f97c94" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="debatt,samferdsel" data-instance="7192750" data-image-float="f…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193762"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193762"] > .t35`
  - **HTML:** `<h2 itemprop="headline" class="headline t35" style="">Det var ingen sprinkler i hallen som brant ned </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192963"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192963"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Theta: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t30.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm25" style="">Slik er det danske Facebook-alternativet bygget opp </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(5)`
  - **HTML:** `<div data-element-guid="19291c11-e210-4bd5-a1c8-ce23ece14959" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7194003"]`
  - **HTML:** `<article data-element-guid="5e213514-0507-4af9-9c46-958000de4d9e" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="industri" data-tag="datasenter,politikk,ntb,innenriks,industri" data-instance="7…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193140"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t19.tm22`
  - **HTML:** `<h2 itemprop="headline" class="headline t19 tm22" style="">Kontrollkomiteen krever innsyn i Morrows milliardlån </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(7) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193078"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Alstom avviser produktfeil: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t48.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t48 tm23" style="">Walkietalkie kan slå ut førerskjermen på norske tog </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7193943"]`
  - **HTML:** `<article data-element-guid="350e822f-004b-4cb2-b181-5832a3c7043f" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="bygg" data-tag="bygg,brann" data-instance="7193943" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7193564"] > h2`
  - **HTML:** `<h2 itemprop="headline" class="headline " style=""> Meta Muse kan kjenne deg uten at du vet det </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193447"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Forbereder ny arkitekturpolitikk: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t40.tm34`
  - **HTML:** `<h2 itemprop="headline" class="headline t40 tm34" style="">Dette mener statsråden er stilig arkitektur </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t48.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t48 tm25" style="">Ukraina-portal mister øremerkede Nansen-midler </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193634"] > .t22.below.kicker`
  - **HTML:** `<div style="" class="kicker below t22"> Togkrisen på Østlandet: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7193634"] > .t39`
  - **HTML:** `<h2 itemprop="headline" class="headline t39" style="">Kan bli buss for tog i nesten ett år </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7192436"]`
  - **HTML:** `<article data-element-guid="c8b7cb14-6783-4192-8fd0-114577e334d0" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="kommentar" data-tag="kommentar" data-instance="7192436" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7193667"]`
  - **HTML:** `<article data-element-guid="d6eaeb65-627e-4958-ac35-107ca213100f" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="bygg" data-tag="innenriks,bygg,brann,trondheim,ntb" data-instance="7193667" item…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(14) > .google-ad.display-label.disable-initial-load > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(15)`
  - **HTML:** `<div data-element-guid="033d3d63-4a12-4008-959d-3e4b2faabfb8" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t50.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t50 tm23" style="">Borer 2000 meter dyp energibrønn på Rennesøy </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.adZone-parallax > .ad-label`
  - **HTML:** `<span class="ad-label">Annonse</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(19)`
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

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192277"] > .t38.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm23" style="">Russland vil ikke si hva slags satellitter de skyter opp </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192198"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Ife: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t39.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t39 tm21" style="">Gammel idé kan endre aluminiums-produksjon slik vi kjenner den </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7193533"]`
  - **HTML:** `<article data-element-guid="949c143f-414d-4826-9943-54db2efd1960" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="energi" data-tag="energi,olje og gass" data-instance="7193533" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187492"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187492"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Vil skille dronekjøp fra programvare: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187492"] > .t46`
  - **HTML:** `<h2 itemprop="headline" class="headline t46" style="">&nbsp;– Det du kjøper i dag, kan bli bedre i morgen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191204"] > .t38.tm27`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm27" style="">Slår alarm om nye fartøy: <br class="newline newline-mobile"><br class="newline newline-desktop">– Ganske hjelpeløst </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t36.tm20`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm20" style="">Nscale stanser arbeid på gigantisk datasenter i USA </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t35.tm29`
  - **HTML:** `<h2 itemprop="headline" class="headline t35 tm29" style="">Open AI sier modell viste tegn på «bevissthet» </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7193285"]`
  - **HTML:** `<article data-element-guid="00acb7bf-6906-4408-8991-df6c8c9f4a9e" class="column small-12 large-3 small-abs-12 large-abs-3 " data-site-alias="digi" data-section="telekom" data-tag="ntb,lyse,innenriks,telekom,telia" data-instance="7193285" i…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192708"] > .t24.below.kicker`
  - **HTML:** `<div style="" class="kicker below t24"> Møttes i retten: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192708"] > .t28.tm20`
  - **HTML:** `<h2 itemprop="headline" class="headline t28 tm20" style="">– Watchbird står igjen med 32.879 masker som er produsert for Ukraina </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(28)`
  - **HTML:** `<div data-element-guid="eca42e71-5225-4606-8a6d-be8130bd77d7" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="debatt,energi,datasenter"]`
  - **HTML:** `<article data-element-guid="c6986b65-be23-4032-9367-573be6652c1a" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="debatt" data-tag="debatt,energi,datasenter" data-instance="7192353" data-image-f…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t27.tm20`
  - **HTML:** `<h2 itemprop="headline" class="headline t27 tm20" style="">Tieto danket ut norsk konkurrent på IT-system for 32 kommuner </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `span[data-lab-text_size_mobile="20"]`
  - **HTML:** `<span data-lab-text_size_mobile="20" class="tm20">Vard og Kongsberg-samarbeid:</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `span[data-lab-text_size_mobile="26"]`
  - **HTML:** `<span data-lab-text_size_mobile="26" class="t45 tm26" data-lab-text_size_desktop="45">– Et sterkt utgangspunkt for å levere moderne militærfartøy</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7189159"] > .t63.tm22`
  - **HTML:** `<h2 itemprop="headline" class="headline t63 tm22" style="">Rykende uenighet i verftsmiljøet om de nye forsvarsfartøyene </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192725"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192725"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Studie: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192725"] > .t38.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm23" style="">KI-bruken økte arbeidsmengden i stedet for å redusere den </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t46.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t46 tm25" style="">Norge kjøper artilleri-simulatorer til halv milliard&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="forsvar,sikkerhet,elbil"]`
  - **HTML:** `<article data-element-guid="d62f05c5-a724-4ce3-8c1f-64adc97b46dd" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="elbil" data-tag="forsvar,sikkerhet,elbil" data-instance="7193162" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192695"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> NSM varslet om kritisk sårbarhet: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192695"] > .t37.tm26`
  - **HTML:** `<h2 itemprop="headline" class="headline t37 tm26" style="">Nesten ingen følger rådene </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7192909"]`
  - **HTML:** `<article data-element-guid="f6e9da0b-f0ae-4e69-b058-1918b9fc036c" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="industri" data-tag="innenriks,industri,datasenter,ntb" data-instance="7192909" i…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t51.tm22`
  - **HTML:** `<h2 itemprop="headline" class="headline t51 tm22" style="">Staten overtar styringen av rombasen på Andøya </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="arktis,energi"]`
  - **HTML:** `<article data-element-guid="8ae121c6-bb44-48a4-a055-44c0d6e6e043" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="energi" data-tag="arktis,energi" data-instance="7192699" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192926"] > .t22.below.kicker`
  - **HTML:** `<div style="" class="kicker below t22"> Romeriksporten:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192926"] > .t32.tm22`
  - **HTML:** `<h2 itemprop="headline" class="headline t32 tm22" style="">Stenges igjen: Skal bytte 26 km kontaktledning på 16 døgn </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192882"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Greenpeace: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm19.t37`
  - **HTML:** `<h2 itemprop="headline" class="headline t37 tm19" style="">Varsler klimasøksmål mot Equinor </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192737"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Sokkeldirektoratet: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t39.tm28`
  - **HTML:** `<h2 itemprop="headline" class="headline t39 tm28" style="">Det er nesten fire ganger mer kobber på sokkelen enn man har trodd </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191467"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t60`
  - **HTML:** `<h2 itemprop="headline" class="headline t60 tm37" style="">Fusjonskraft kan gi atombombeproblem </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192776"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.34;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192776"] > .t28`
  - **HTML:** `<h2 itemprop="headline" class="headline t28" style="">Norsk leverandør-eksport mot ny rekord </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192332"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t21.below.kicker`
  - **HTML:** `<div style="" class="kicker below t21"> Sikkerhetsorganisasjon: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7192332"] > .t27`
  - **HTML:** `<h2 itemprop="headline" class="headline t27" style="">– KI-modellene blir vanskeligere å overvåke </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(40)`
  - **HTML:** `<div data-element-guid="f8e81058-f854-4c54-b21e-ec74be75a18f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192705"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm18.t29`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm18" style="">Fensfeltet blir strategisk prosjekt i EU:&nbsp;– Dette er en kjempenyhet </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7192741"]`
  - **HTML:** `<article data-element-guid="d5b667cb-0678-4fce-8570-01712baabca5" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="forsvar" data-tag="riksrevisjonen,forsvar,ntb,innenriks,luftfart,krigen i ukrain…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t30.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm23" style="">Vil utrede milliardplan for overskuddsvarme fra datasentre&nbsp; </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7190800"]`
  - **HTML:** `<article data-element-guid="2b627f70-fcd3-4faf-831a-20a9ca8c678c" class="column small-12 large-8 small-abs-12 large-abs-8 " data-site-alias="tu" data-section="kommentar" data-tag="sikkerhet,kommentar,juss og samfunn,forsvar,arktis,svalbard…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t43.tm22.color_mobile_no_bg_color`
  - **HTML:** `<h2 itemprop="headline" class="headline t43 tm22 color_mobile_no_bg_color" style="">Oslo-togene kom oftere til riktig tid – fordi togtilbudet ble dårligere </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7192394"]`
  - **HTML:** `<article data-element-guid="085d1cb0-6c96-486a-934e-0459a7bfaa42" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="debatt,nettverk og infrastruktur,strøm,energi" data-instance="…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm31.t27.color_mobile_no_bg_color`
  - **HTML:** `<h2 itemprop="headline" class="headline t27 tm31 color_mobile_no_bg_color" style="">Dropper millionkrav mot statlig IT-leverandør </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="industri,equinor,ntb,innenriks"]`
  - **HTML:** `<article data-element-guid="1506546c-74f3-4216-a1c5-ca3046a04014" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="industri" data-tag="industri,equinor,ntb,innenriks" data-instance="7192608" item…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191396"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191396"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Betaler 40 mill. mer for strøm enn i 2021:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t43.tm24`
  - **HTML:** `<h2 itemprop="headline" class="headline t43 tm24" style="">– Realiteten er jo at flere må gå under for at noe skal skje </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-section="politikk"]`
  - **HTML:** `<article data-element-guid="cb132851-b524-479f-8d9b-a157e2434bce" class="column small-12 large-5 small-abs-12 large-abs-5 " data-site-alias="tu" data-section="politikk" data-tag="innenriks,strømpris,politikk,ntb,kraft" data-instance="71925…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192310"] > .below.kicker`
  - **HTML:** `<div style="" class="kicker below "> Bane Nor:&nbsp; </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192310"] > .tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline tm21" style="">Vil utbedre over 50 tunneler med brannfarlig skum innen 2030 </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t27.tm21.below`
  - **HTML:** `<div style="" class="kicker below t27 tm21"> Alstom: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190395"] > .t52.tm34`
  - **HTML:** `<h2 itemprop="headline" class="headline t52 tm34" style="">Risikerer milliardbøter for forsinkede tog </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191702"] > .desktop-floatLeft.media`
  - **HTML:** `<div class="media desktop-floatLeft" style="--lab-aligned-ratio-desktop:0.37;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t51.tm27`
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

- **Target:** `.t54.tm24`
  - **HTML:** `<h2 itemprop="headline" class="headline t54 tm24" style="">– Dette er direkte useriøst </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t45.tm28`
  - **HTML:** `<h2 itemprop="headline" class="headline t45 tm28" style="">Stø skrur opp tempoet for kvantesikker BankID </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="krigen i ukraina,energi"]`
  - **HTML:** `<article data-element-guid="f31950b2-5c02-47e0-a04a-0356e0d8352d" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="energi" data-tag="krigen i ukraina,energi" data-instance="7192407" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192084"] > .t29`
  - **HTML:** `<h2 itemprop="headline" class="headline t29" style="">Sverige sier stopp til store nettilknytninger </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7192072"]`
  - **HTML:** `<article data-element-guid="85c2abc7-be3b-4c18-a88f-9ab716f938ce" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="energi" data-tag="ntb,vindturbin,vindkraft,vestas,utenriks,energi" data-instance…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7192118"] > .tm19`
  - **HTML:** `<h2 itemprop="headline" class="headline tm19" style="">Tomt for penger – stanser arbeidet med Ringeriksbanen og E16 </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(53)`
  - **HTML:** `<div data-element-guid="6bf0deda-ef86-456d-870d-bbf5b12d9f78" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(54)`
  - **HTML:** `<div data-element-guid="316be40a-bc60-4adb-a8eb-f762d727643c" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190828"] > .tm17.t22.below`
  - **HTML:** `<div style="" class="kicker below t22 tm17"> Lege om bedragerierklært blodprøveteknologi: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm45`
  - **HTML:** `<h2 itemprop="headline" class="headline t51 tm45" style="">– Det er ikke ren science fiction </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="elbil,industri,mercedes benz"]`
  - **HTML:** `<article data-element-guid="de31dfe9-9428-457a-bf44-210d78330d0a" class="column small-12 large-3 small-abs-12 large-abs-3 " data-site-alias="tu" data-section="industri" data-tag="elbil,industri,mercedes benz" data-instance="7191976" itemsc…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(56)`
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

- **Target:** `.tm33.t38`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm33" style="">Gjør det ulovlig å betale løsepenger etter utpressings-virus </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(59)`
  - **HTML:** `<div data-element-guid="a2caf3a3-6b07-4f13-a259-4cb413cd405f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7191632"] > .mobile-floatLeft.media`
  - **HTML:** `<div class="media mobile-floatLeft" style="--lab-aligned-ratio-mobile:0.94;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm33.t45`
  - **HTML:** `<h2 itemprop="headline" class="headline t45 tm33" style="">Endelig får de over 60 år gamle bombeflyene helt nye motorer </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188994"] > .t31.tm28`
  - **HTML:** `<h2 itemprop="headline" class="headline t31 tm28" style="">Nye skip får plass til 24.000 containere </h2>`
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

- **Target:** `article[data-instance="7191024"]`
  - **HTML:** `<article data-element-guid="8197d0e4-d336-4f41-bfa1-4490723c0353" class="column small-12 large-12 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="kommentar" data-tag="kommentar" data-instance="7191024" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t24.tm28`
  - **HTML:** `<h2 itemprop="headline" class="headline t24 tm28" style="">Hackere truer Vestlandets største kraftselskap </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(64)`
  - **HTML:** `<div data-element-guid="1d9a218e-e79f-48ee-862f-e3c8117bf1ad" class="row small-12 large-12" style="">`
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

- **Target:** `.row.large-12.small-12:nth-child(67)`
  - **HTML:** `<div data-element-guid="0e1bee53-d0ed-4af2-a73c-c52a23ba99b4" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7190806"]`
  - **HTML:** `<article data-element-guid="7fd82220-000f-421e-bdf9-dad83d58c116" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="podkast" data-tag="kina,huawei,bilteknologi,podkast,teknisk sett" data-instance=…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm19.t28`
  - **HTML:** `<h2 itemprop="headline" class="headline t28 tm19" style="">Sopra Steria innrømmer KI-feil: Ga ansatte Claude-tilgang uten en plan </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t52.tm20`
  - **HTML:** `<h2 itemprop="headline" class="headline t52 tm20" style="">Vil endre jernbaneloven – og få plass til flere tog </h2>`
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

- **Target:** `.row.large-12.small-12:nth-child(71)`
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

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190780"] > .t25.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t25 tm23" style="">TU-lesere frykter at KI vil utslette dem – les svarene her </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t21.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t21 tm23" style="">– Man kan ikke lenger utelukke at ikke-fagpersoner utvikler biovåpen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7190125"]`
  - **HTML:** `<article data-element-guid="47a0b052-f166-4481-8a6e-ea2002ea54f5" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="debatt" data-instance="7190125" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(74)`
  - **HTML:** `<div data-element-guid="048383d2-7d32-45fa-860f-571a7a7f49f2" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm18.below.kicker`
  - **HTML:** `<div style="" class="kicker below tm18"> Digitaliseringsministeren langt ned på listen: </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm31.t34`
  - **HTML:** `<h2 itemprop="headline" class="headline t34 tm31" style="">Dette tjente IT-toppene i offentlig sektor </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-section="it"]`
  - **HTML:** `<article data-element-guid="79672e19-30e3-43ee-85ff-9d7dd96c0a87" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="it" data-tag="karriere,it" data-instance="7191118" itemscope="">`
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

- **Target:** `.t26.below.kicker`
  - **HTML:** `<div style="" class="kicker below t26">Jernstøperi må kutte produksjonen:</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t109`
  - **HTML:** `<h2 itemprop="headline" class="headline t109 tm37" style="">– På bristepunktet </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(83)`
  - **HTML:** `<div data-element-guid="ceec3b63-ad48-4ade-9395-218705af20b0" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t46.tm29`
  - **HTML:** `<h2 itemprop="headline" class="headline t46 tm29" style="">Bjørvika City: Lagde GTA for konsulentbransjen </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm32.t29`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm32" style="">– Omtrent det eneste landet i verden nå som ikke bygger ut ny kraft </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="energi,equinor,olje og gass"]`
  - **HTML:** `<article data-element-guid="d3bce076-fa1f-42ba-8a2c-675577f21ebb" class="column small-12 large-8 small-abs-12 large-abs-8 " data-site-alias="tu" data-section="energi" data-tag="energi,equinor,olje og gass" data-instance="7190633" itemscope…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm31.t33`
  - **HTML:** `<h2 itemprop="headline" class="headline t33 tm31" style="">Dataangrepet har kostet Lørenskog 1,65 millioner </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7190549"]`
  - **HTML:** `<article data-element-guid="f08826a6-4773-403b-93d0-3603e9de630a" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="bygg" data-tag="innenriks,bygg,oslo kommune,ntb" data-instance="7190549" itemsco…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="debatt,utdanning,sikkerhet"]`
  - **HTML:** `<article data-element-guid="9cb2c148-9e1a-4640-a0bf-efee9abcadd1" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="debatt" data-tag="debatt,utdanning,sikkerhet" data-instance="7189983" itemscop…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(87)`
  - **HTML:** `<div data-element-guid="6ca59b05-c3b9-457c-ab08-d18c44ef7bd2" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t30.tm22`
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

- **Target:** `.t38.tm29`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm29" style="">Vil straffe togselskapene for fulle tog </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(91)`
  - **HTML:** `<div data-element-guid="0a20af83-a8ba-4b9f-a770-a5b73ca46135" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7190241"]`
  - **HTML:** `<article data-element-guid="ffec841e-f232-4311-98ff-7b5e18f236d1" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="forsvar" data-tag="forsvar" data-instance="7190241" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7190080"] > .media`
  - **HTML:** `<div class="media ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t56`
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

- **Target:** `.tm32.t45`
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

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7187518"] > .tm26.t29`
  - **HTML:** `<h2 itemprop="headline" class="headline t29 tm26" style="">Skal rassikre veien med flyttbare moduler </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7189756"]`
  - **HTML:** `<article data-element-guid="7ebb5112-e66e-433c-8df9-c8ba7b5f3b87" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="digi" data-section="kunstig intelligens" data-tag="juss og samfunn,kunstig intelligens" data-insta…`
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

- **Target:** `.row.large-12.small-12:nth-child(102)`
  - **HTML:** `<div data-element-guid="9eaf9750-212d-4459-8529-ccaec3a4f439" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(103)`
  - **HTML:** `<div data-element-guid="768d1cd3-0a6f-466e-801e-db4091ab8094" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t46.tm23`
  - **HTML:** `<h2 itemprop="headline" class="headline t46 tm23" style="">Svenske utfordrer gigantene med ny nettleser: – Vilt </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="debatt,gruvedrift"]`
  - **HTML:** `<article data-element-guid="3e154c8e-c3d1-4d75-9f31-558b58d0177b" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="debatt" data-tag="debatt,gruvedrift" data-instance="7182419" itemscope="">`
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

- **Target:** `.row.large-12.small-12:nth-child(106)`
  - **HTML:** `<div data-element-guid="7344cdfa-4af2-4234-a66c-e173a4c9870d" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-instance="7187904"]`
  - **HTML:** `<article data-element-guid="36d941b0-ddbf-462d-9df4-101511162a1d" class="column small-12 large-8 small-abs-12 large-abs-8 " data-site-alias="tu" data-section="podkast" data-tag="sintef,gass,industri,teknisk sett,podkast" data-instance="718…`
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

- **Target:** `.row.large-12.small-12:nth-child(110)`
  - **HTML:** `<div data-element-guid="c57ddf71-6a12-4ef6-b598-660ba237df39" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(111)`
  - **HTML:** `<div data-element-guid="16018cb6-6b6a-4a1b-992a-9451b35bafb6" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.t49.tm26`
  - **HTML:** `<h2 itemprop="headline" class="headline t49 tm26" style="">Techgigantene faller – dette er bransjens nye favoritt </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-tag="ntb,luftfart,innenriks"]`
  - **HTML:** `<article data-element-guid="d47e6968-43d2-40ed-903d-6ed3fdabf222" class="column small-12 large-4 small-abs-12 large-abs-4 " data-site-alias="tu" data-section="luftfart" data-tag="ntb,luftfart,innenriks" data-instance="7189369" itemscope="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7188503"] > .t63.tm22`
  - **HTML:** `<h2 itemprop="headline" class="headline t63 tm22" style="">Mente konkurrent drev med hærverk – nå må de selv punge ut </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(114)`
  - **HTML:** `<div data-element-guid="90e87ad9-3d7f-4c16-b94c-462415ed72d7" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(115)`
  - **HTML:** `<div data-element-guid="84f0e5fe-076b-4c4e-9cc5-3e43f213a59f" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-section="universet"]`
  - **HTML:** `<article data-element-guid="723a6d4d-58cb-4366-a487-c2ee2e4cfc25" class="column small-12 large-6 small-abs-12 large-abs-6 " data-site-alias="tu" data-section="universet" data-tag="universet,utenriks,ntb" data-instance="7188864" itemscope="…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7189053"] > .t38.tm27`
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

- **Target:** `.t41.tm32`
  - **HTML:** `<h2 itemprop="headline" class="headline t41 tm32" style="">Kripos ber bransjen om hjelp til å blokkere 1200 lovlige nettsteder </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188564"] > .t30.tm21`
  - **HTML:** `<h2 itemprop="headline" class="headline t30 tm21" style="">SV: – Stoler forsvarsministeren på Elon Musk? </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(120)`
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

- **Target:** `.row.large-12.small-12:nth-child(123)`
  - **HTML:** `<div data-element-guid="e79613d3-c804-410c-ba0b-94e5bb30ef19" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(124)`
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

- **Target:** `a[data-k5a-url="https://www.tu.no/a/7188622"] > .t39.tm27`
  - **HTML:** `<h2 itemprop="headline" class="headline t39 tm27" style="">Det går mot flere politihelikoptre </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(126)`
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

- **Target:** `.tm26.t38`
  - **HTML:** `<h2 itemprop="headline" class="headline t38 tm26" style="">EU vil revurdere Nussir hvis salget gjennomføres </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(128)`
  - **HTML:** `<div data-element-guid="30a4dd46-7c86-4cb0-92da-170ff48faeec" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(129)`
  - **HTML:** `<div data-element-guid="ad31ebc2-af72-47e5-bdbb-11681d4fae13" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7188587"] > .tm18`
  - **HTML:** `<h2 itemprop="headline" class="headline tm18" style="">Tysk politi dropper kontroversiell Palantir-krigsprogramvare </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(131)`
  - **HTML:** `<div data-element-guid="2680749e-17b0-4b69-9b65-d296e7bba680" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-k5a-url="https://www.digi.no/a/7185581"] > .t36.tm25`
  - **HTML:** `<h2 itemprop="headline" class="headline t36 tm25" style="">Sårbarhetene eksploderer – advarer mot å droppe menneskelige utviklere </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tm36.t52`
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

- **Target:** `.row.large-12.small-12:nth-child(136)`
  - **HTML:** `<div data-element-guid="8c7e7afd-c67d-4696-a48a-da8699ac7321" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.row.large-12.small-12:nth-child(137)`
  - **HTML:** `<div data-element-guid="5d68d1f7-6b25-4e37-bcb4-219f07f2048a" class="row small-12 large-12" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.powered-by`
  - **HTML:** `<div class="powered-by "><a href="https://labradorcms.com/" target="_blank">Powered by Labrador CMS</a></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

