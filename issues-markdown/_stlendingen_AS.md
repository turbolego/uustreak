# WCAG Violations Report for Østlendingen AS

**Timestamp:** 2026-12-28T07:53:42.988Z
**URL:** [https://www.ostlendingen.no/](https://www.ostlendingen.no/)
**Total Violations:** 9

## Violation Details

### ARIA commands must have an accessible name

- **Impact:** serious
- **Description:** Ensure every ARIA button, link and menuitem has an accessible name
- **Source:** Embedded code from Annonser
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-command-name?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/56257416\/www\.ostlendingen\.no\/takeover_0, #cbb`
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

- **Target:** `#eaframe, #topTextRight`
  - **HTML:** `<a id="topTextRight" class="shoutlink" href="javascript:void(0)" onclick="doEAClick('/vis/eiendomtilsalgs', '', '', 'classified.property.carousel.see_all')">Eiendommer</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.88 (foreground color: #f76d53, background color: #ffffff, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.swiper-slide-active > .tivoli-job-ad.fokus[target="_blank"] > .jobad-wrapper > .ad-text > .ad-text_location`
  - **HTML:** `<span class="ad-text_location">Dovre</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.54 (foreground color: #888888, background color: #ffffff, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.swiper-slide-next > .tivoli-job-ad.fokus[target="_blank"] > .jobad-wrapper > .ad-text > .ad-text_location`
  - **HTML:** `<span class="ad-text_location">Hamar</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.54 (foreground color: #888888, background color: #ffffff, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div[data-swiper-slide-index="2"] > .tivoli-job-ad.fokus[target="_blank"] > .jobad-wrapper > .ad-text > .ad-text_location`
  - **HTML:** `<span class="ad-text_location">Hamar</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.54 (foreground color: #888888, background color: #ffffff, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1


### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 3

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/56257416\/www\.ostlendingen\.no\/takeover_0, #cmxom81f6000u199hgpwo8umg`
  - **HTML:** `<iframe name="cmxom81f6000u199hgpw..." id="cmxom81f6000u199hgpw..." srcdoc="<!DOCTYPE html> <htm..." style="width: 100vw; height...">`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…

- **Target:** `#google_ads_iframe_\/56257416\/www\.ostlendingen\.no\/toppbanner_0, iframe`
  - **HTML:** `<iframe src="https://b.asmb.no/?p..." width="980" height="300" seamless="seamless" frameborder="0">`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…

- **Target:** `#eaframe`
  - **HTML:** `<iframe frameborder="no" id="eaframe" name="eaframe" width="980" height="350" scrolling="no" src="javascript:window[&quot;contents&quot;]" style="height: 350px; width: 100%;"></iframe>`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Embedded code from Annonser
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/56257416\/www\.ostlendingen\.no\/takeover_0, #cmxom81f6000u199hgpwo8umg, img[border="0"]`
  - **HTML:** `<img src="https://track.adform.net/adfserve/?bn=92093165;1x1inv=1;srctype=3;gdpr=${GDPR};gdpr_consent=${GDPR_CONSENT_50};ord=2270641139187746" border="0" width="1" height="1">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 8

#### Affected Elements:

- **Target:** `a[aria-labelledby="titleId-wiappgrosje"]`
  - **HTML:** `<a href="/vis/reels/reels?selected=80-69-390097" class="brick-c-mlprt reels-teaser" aria-labelledby="titleId-wiappgrosje" data-adp-clicklabel="brick-teaser-reels" data-adp-clickvalue="open-reel">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-labelledby="titleId-951sgsfva9g"]`
  - **HTML:** `<a href="/vis/reels/reels?selected=80-69-388099" class="brick-c-mlprt reels-teaser" aria-labelledby="titleId-951sgsfva9g" data-adp-clicklabel="brick-teaser-reels" data-adp-clickvalue="open-reel">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-labelledby="titleId-jtorqtuhlzb"]`
  - **HTML:** `<a href="/vis/reels/reels?selected=80-69-387202" class="brick-c-mlprt reels-teaser" aria-labelledby="titleId-jtorqtuhlzb" data-adp-clicklabel="brick-teaser-reels" data-adp-clickvalue="open-reel">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-labelledby="titleId-td8b416invg"]`
  - **HTML:** `<a href="/vis/reels/reels?selected=80-69-385141" class="brick-c-mlprt reels-teaser" aria-labelledby="titleId-td8b416invg" data-adp-clicklabel="brick-teaser-reels" data-adp-clickvalue="open-reel">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-labelledby="titleId-pbxiec28nui"]`
  - **HTML:** `<a href="/vis/reels/reels?selected=80-69-379328" class="brick-c-mlprt reels-teaser" aria-labelledby="titleId-pbxiec28nui" data-adp-clicklabel="brick-teaser-reels" data-adp-clickvalue="open-reel">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.swiper-slide-active > .tivoli-job-ad.fokus[target="_blank"]`
  - **HTML:** `<a href="https://www.ostlendingen.no/vis/stillingledig/4586891?ref=jobcarousel" class="tivoli-job-ad fokus" tabindex="0" aria-label="Ledig stilling: Kommunalsjef plan- og samfunnsutvikling" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.swiper-slide-next > .tivoli-job-ad.fokus[target="_blank"]`
  - **HTML:** `<a href="https://www.ostlendingen.no/vis/stillingledig/4587037?ref=jobcarousel" class="tivoli-job-ad fokus" tabindex="0" aria-label="Ledig stilling: Leder Samfunn og Gaver" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div[data-swiper-slide-index="2"] > .tivoli-job-ad.fokus[target="_blank"]`
  - **HTML:** `<a href="https://www.ostlendingen.no/vis/stillingledig/4587194?ref=jobcarousel" class="tivoli-job-ad fokus" tabindex="0" aria-label="Ledig stilling: Produksjons- og forsyningskjedesjef" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.lp_header`
  - **HTML:** `<header class="lp_header amedia-header ">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Embedded code from Annonser
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/56257416\/www\.ostlendingen\.no\/toppbanner_0, iframe, section[data-banner-id="bannercampaign_56450"] > a`
  - **HTML:** `<a href="https://adclick.g.do...">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#google_ads_iframe_\/56257416\/www\.ostlendingen\.no\/toppbanner_0, iframe, section[data-banner-id="bannercampaign_57534"] > a`
  - **HTML:** `<a href="https://adclick.g.do...">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#google_ads_iframe_\/56257416\/www\.ostlendingen\.no\/toppbanner_0, iframe, section[data-banner-id="bannercampaign_57012"] > a`
  - **HTML:** `<a href="https://adclick.g.do...">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### Elements marked as presentational should be consistently ignored

- **Impact:** minor
- **Description:** Ensure elements marked as presentational do not have global ARIA or tabindex so that all screen readers ignore them
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/presentation-role-conflict?application=playwright
- **Tags:** cat.aria, best-practice, ACT
- **Count:** 1

#### Affected Elements:

- **Target:** `img[height="80"]`
  - **HTML:** `<img tabindex="-1" src="//assets.acdn.no/local/v3/publications/www.ostlendingen.no/gfx/small.svg" alt="" loading="eager" height="80" width="auto">`
  - **Failure summary:** Fix all of the following: Element is not focusable.


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 7

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/56257416\/www\.ostlendingen\.no\/takeover_0, #cmxom81f6000u199hgpwo8umg, .layer-v87yimv2a-slide-slide-1797250180583-layer-3`
  - **HTML:** `<div class="layer layer-v87yimv2a-slide-slide-1797250180583-layer-3" data-layer-id="v87yimv2a-slide-slide-1797250180583-layer-3">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#google_ads_iframe_\/56257416\/www\.ostlendingen\.no\/takeover_0, #cmxom81f6000u199hgpwo8umg, .layer-price-banner-1797325908338-17yakrfbgx4-jrd54g64f8-layer-3`
  - **HTML:** `<div class="layer layer-price-banner-1797325908338-17yakrfbgx4-jrd54g64f8-layer-3" data-layer-id="price-banner-1797325908338-17yakrfbgx4-jrd54g64f8-layer-3">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#google_ads_iframe_\/56257416\/www\.ostlendingen\.no\/takeover_0, #cmxom81f6000u199hgpwo8umg, .layer-price-banner-1797325908338-17yakrfbgx4-jrd54g64f8-layer-5`
  - **HTML:** `<div class="layer layer-price-banner-1797325908338-17yakrfbgx4-jrd54g64f8-layer-5" data-layer-id="price-banner-1797325908338-17yakrfbgx4-jrd54g64f8-layer-5">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#google_ads_iframe_\/56257416\/www\.ostlendingen\.no\/takeover_0, #cmxom81f6000u199hgpwo8umg, img[border="0"]`
  - **HTML:** `<img src="https://track.adform.net/adfserve/?bn=92093165;1x1inv=1;srctype=3;gdpr=${GDPR};gdpr_consent=${GDPR_CONSENT_50};ord=2270641139187746" border="0" width="1" height="1">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.takeover-close`
  - **HTML:** `<div class="takeover-close">Lukk annonsen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `amedia-username`
  - **HTML:** `<amedia-username orderpage="//www.ostlendingen.no/tilbud" subscription-platform="amedia" publication="www.ostlendingen.no" subscription-text="Bli abonnent" subscription-link="true" links="" locale="nb-NO" theme="alfa">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#toppbanner-1`
  - **HTML:** `<bazaar-ad data-component-layou...="commercial" position="toppbanner" class="am-bazaar-ad lp_topp..." labeled="true" display-config="" aria-labelledby="toppbanner-1-label" ad-index="1" id="toppbanner-1" data-id="toppbanner-1" tag-id="www.o…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

