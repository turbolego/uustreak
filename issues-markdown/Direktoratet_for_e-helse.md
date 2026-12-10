# WCAG Violations Report for Direktoratet for e-helse

**Timestamp:** 2026-12-10T13:25:54.313Z
**URL:** [https://www.helsedirektoratet.no/](https://www.helsedirektoratet.no/)
**Total Violations:** 4

## Violation Details

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `div[role="navigation"]`
  - **HTML:** `<div class="row" role="navigation">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `.md\:flex-row > a[href="#"]`
  - **HTML:** `<a href="#"><img src="/_/image/c723bbb4-d035-4a2a-9cdc-4954ed726a48:210e2567d4d8020f7d0d2210b137c75d3535fc9c/block-264-298/hdir_logo_white.svg" alt="" class="h-[34px] w-auto"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.content-center.flex-wrap.flex-row > a:nth-child(2)`
  - **HTML:** `<a href="https://www.facebook.com/helsedirektoratet">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a:nth-child(3)`
  - **HTML:** `<a href="https://www.linkedin.com/company/helsedirektoratet/">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a:nth-child(4)`
  - **HTML:** `<a href="https://www.instagram.com/helsedirektoratet/">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 6

#### Affected Elements:

- **Target:** `.cookie-panel-banner__title`
  - **HTML:** `<h2 class="cookie-panel-banner__title">Informasjonskapsler (cookies)</h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.cookie-panel-banner__description`
  - **HTML:** `<p class="cookie-panel-banner__description">Vi bruker informasjonskapsler for å gjøre nettsiden bedre og for å samle statistikk. Vi lagrer aldri opplysninger som kan identifisere deg som person.</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#skip-to-article-content`
  - **HTML:** `<a data-noindex="true" data-skip-to-content="true" class="b-skip-to-content" href="#main" id="skip-to-article-content">Gå til hovedinnhold</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.max-h-0`
  - **HTML:** `<a data-noindex="true" href="#" class="block w-full text-ce...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `label`
  - **HTML:** `<label class="inline-block mb-md font-lg font-semibold leading-headings text-neutral" for="header-search">Søk i hele nettstedet</label>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#header-search`
  - **HTML:** `<input aria-label="Søkefelt" autocomplete="off" name="header-search" id="header-search" placeholder="Søk" aria-expanded="false" aria-controls="search-listbox" aria-autocomplete="list" class="bg-neutral border-no..." role="combobox" spellch…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks


### The skip-link target should exist and be focusable

- **Impact:** moderate
- **Description:** Ensure all skip links have a focusable target
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/skip-link?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-12.7.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#skip-to-article-content`
  - **HTML:** `<a data-noindex="true" data-skip-to-content="true" class="b-skip-to-content" href="#main" id="skip-to-article-content">Gå til hovedinnhold</a>`
  - **Failure summary:** Fix any of the following: No skip link target

