# WCAG Violations Report for Dagbladet AS

**Timestamp:** 2026-12-03T00:21:42.639Z
**URL:** [https://www.dagbladet.no/](https://www.dagbladet.no/)
**Total Violations:** 5

## Violation Details

### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Source:** Embedded code from Annonser
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 3

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, iframe`
  - **HTML:** `<iframe frameborder="0" scrolling="no" marginheight="0" marginwidth="0" topmargin="0" leftmargin="0" allowtransparency="true" width="980" height="300"></iframe>`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, iframe, iframe:nth-child(3)`
  - **HTML:** `<iframe src="https://delivery.adn..." scrolling="no" frameborder="0" width="1" height="1" style="position:absolute;to...">`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, iframe, iframe:nth-child(4)`
  - **HTML:** `<iframe src="https://dressmann.com/no/klar/gensere/strikkede-gensere/?cb=0.9839082494972724" scrolling="no" frameborder="0" width="1" height="1" style="position:absolute;top:-10000px;left:-100000px;"></iframe>`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `._topnav_yqcm2_46`
  - **HTML:** `<nav class="_topnav_yqcm2_46">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Embedded code from Annonser
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, iframe, a`
  - **HTML:** `<a id="adn-id-1788850937" rel="nofollow" target="_blank" href="https://delivery.adn...">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 5

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-no" data-ads-defer="true" data-ads="true" data-rv-fonts-ready="">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, html`
  - **HTML:** `<html>`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, iframe, html`
  - **HTML:** `<html>`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, iframe, iframe:nth-child(3), html`
  - **HTML:** `<html lang="en"><head><meta charset="utf-8"> <title>Adnuntius</title></head><body></body></html>`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, iframe, iframe:nth-child(4), html`
  - **HTML:** `<html dir="ltr" lang="en" subframe="">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `._skiplink_yqcm2_13`
  - **HTML:** `<div class="_skiplink_yqcm2_13"><a href="#main" aria-label="Hopp til hovedinnholdet">Hopp til hovedinnholdet</a></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#am-branding > p`
  - **HTML:** `<p> Dagbladet er en del av Aller Media. Aller Media er ansvarlig for dine data på denne nettsiden. &nbsp;<a href="https://personvern.aller.no/personvern">Les mer</a> </p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

