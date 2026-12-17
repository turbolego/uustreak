# WCAG Violations Report for Dagbladet AS

**Timestamp:** 2026-12-17T08:18:38.542Z
**URL:** [https://www.dagbladet.no/](https://www.dagbladet.no/)
**Total Violations:** 5

## Violation Details

### ARIA commands must have an accessible name

- **Impact:** serious
- **Description:** Ensure every ARIA button, link and menuitem has an accessible name
- **Source:** Embedded code from Annonser
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-command-name?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, #cbb`
  - **HTML:** `<div id="cbb" class="cbb" tabindex="0" role="button">`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 4

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, #impression1`
  - **HTML:** `<img id="impression1" border="0" width="1" height="1">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, #impression2`
  - **HTML:** `<img id="impression2" border="0" width="1" height="1">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, #impression3`
  - **HTML:** `<img id="impression3" border="0" width="1" height="1">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `img[itemprop="image"]`
  - **HTML:** `<img itemprop="image" src="https://image.dagbladet.no/?imageId=60136885&amp;y=0.75&amp;cropw=100&amp;whRatio=0.67&amp;bbRatio=0.14&amp;croph=50&amp;width=90&amp;height=90">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Embedded code from Annonser
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, .GoogleActiveViewElement > div > a`
  - **HTML:** `<a href="https://adclick.g.do..." target="_blank">`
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
  - **HTML:** `<html lang="nb-no" class="design-variant" data-ads-defer="true" data-ads="true" data-rv-fonts-ready="" style="--viewport-width: 1280px; --header-transition: 220ms cubic-bezier(0.25, 1, 0.5, 1); --size-headerHeight: 0px;">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `#horseshoe-ad-background-top, html`
  - **HTML:** `<html><head></head><body style="border: 0px; margin: 0px;"><img src="https://tpc.googlesyndication.com/simgad/11540489453476721712?" width="100%" height="100%" alt="Top ad background" style="object-fit: none; object-position: center top;">…`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `#google_ads_iframe_\/8578\/dagbladet\.no\/forside_0, html`
  - **HTML:** `<html>`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `#horseshoe-ad-background-left, html`
  - **HTML:** `<html><head></head><body style="border: 0px; margin: 0px;"><img src="https://tpc.googlesyndication.com/simgad/11540489453476721712?" width="100%" height="100%" alt="Left ad background" style="object-fit: none; object-position: left top;"><…`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `#horseshoe-ad-background-right, html`
  - **HTML:** `<html><head></head><body style="border: 0px; margin: 0px;"><img src="https://tpc.googlesyndication.com/simgad/11540489453476721712?" width="100%" height="100%" alt="Right ad background" style="object-fit: none; object-position: right top;"…`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#am-branding > p`
  - **HTML:** `<p> Dagbladet er en del av Aller Media. Aller Media er ansvarlig for dine data på denne nettsiden. &nbsp;<a href="https://personvern.aller.no/personvern">Les mer</a> </p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

