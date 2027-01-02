# WCAG Violations Report for Østlendingen AS

**Timestamp:** 2027-01-02T09:09:35.030Z
**URL:** [https://www.ostlendingen.no/](https://www.ostlendingen.no/)
**Total Violations:** 6

## Violation Details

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
- **Count:** 1

#### Affected Elements:

- **Target:** `#eaframe`
  - **HTML:** `<iframe frameborder="no" id="eaframe" name="eaframe" width="980" height="350" scrolling="no" src="javascript:window[&quot;contents&quot;]" style="height: 350px; width: 100%;"></iframe>`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 8

#### Affected Elements:

- **Target:** `a[aria-labelledby="titleId-31naxk9ak2s"]`
  - **HTML:** `<a href="/vis/reels/reels?selected=80-69-398024" class="brick-c-mlprt reels-teaser" aria-labelledby="titleId-31naxk9ak2s" data-adp-clicklabel="brick-teaser-reels" data-adp-clickvalue="open-reel">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-labelledby="titleId-gvfmuzfl5c9"]`
  - **HTML:** `<a href="/vis/reels/reels?selected=80-69-397035" class="brick-c-mlprt reels-teaser" aria-labelledby="titleId-gvfmuzfl5c9" data-adp-clicklabel="brick-teaser-reels" data-adp-clickvalue="open-reel">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-labelledby="titleId-5xnspswdr3c"]`
  - **HTML:** `<a href="/vis/reels/reels?selected=80-69-396717" class="brick-c-mlprt reels-teaser" aria-labelledby="titleId-5xnspswdr3c" data-adp-clicklabel="brick-teaser-reels" data-adp-clickvalue="open-reel">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-labelledby="titleId-7uw3j1zb0t"]`
  - **HTML:** `<a href="/vis/reels/reels?selected=80-69-390097" class="brick-c-mlprt reels-teaser" aria-labelledby="titleId-7uw3j1zb0t" data-adp-clicklabel="brick-teaser-reels" data-adp-clickvalue="open-reel">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-labelledby="titleId-f47qf7iofyw"]`
  - **HTML:** `<a href="/vis/reels/reels?selected=80-69-388099" class="brick-c-mlprt reels-teaser" aria-labelledby="titleId-f47qf7iofyw" data-adp-clicklabel="brick-teaser-reels" data-adp-clickvalue="open-reel">`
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


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-NO" data-sitekey="ostlen" data-paywall="false" data-pagemodel="rodimus" data-isfrontpage="true">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `#eaframe, html`
  - **HTML:** `<html xmlns="https://www.w3.org/1999/xhtml" style="margin:0;padding:0;">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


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
- **Count:** 1

#### Affected Elements:

- **Target:** `amedia-username`
  - **HTML:** `<amedia-username orderpage="//www.ostlendingen.no/tilbud" subscription-platform="amedia" publication="www.ostlendingen.no" subscription-text="Bli abonnent" subscription-link="true" links="" locale="nb-NO" theme="alfa">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

