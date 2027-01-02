# WCAG Violations Report for Direktoratet for samfunnssikkerhet og beredskap (DSB)

**Timestamp:** 2027-01-02T08:53:56.070Z
**URL:** [https://www.dsb.no/](https://www.dsb.no/)
**Total Violations:** 2

## Violation Details

### Form elements must have labels

- **Impact:** critical
- **Description:** Ensure every form element has a label
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label?application=playwright
- **Tags:** cat.forms, wcag2a, wcag412, section508, section508.22.n, TTv5, TT5.c, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.1.1
- **Count:** 3

#### Affected Elements:

- **Target:** `#switch-cookie_cat_functional-slider`
  - **HTML:** `<input type="checkbox" class="coi-consent-banner__switch-checkbox" aria-labelledby="switch-Funksjonelle" name="cookie_cat_functional" id="switch-cookie_cat_functional-slider">`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

- **Target:** `#switch-cookie_cat_statistic-slider`
  - **HTML:** `<input type="checkbox" class="coi-consent-banner__switch-checkbox" aria-labelledby="switch-Statistiske" name="cookie_cat_statistic" id="switch-cookie_cat_statistic-slider">`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

- **Target:** `#switch-cookie_cat_marketing-slider`
  - **HTML:** `<input type="checkbox" class="coi-consent-banner__switch-checkbox" aria-labelledby="switch-Markedsføring" name="cookie_cat_marketing" id="switch-cookie_cat_marketing-slider">`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…


### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#coiConsentBanner`
  - **HTML:** `<div id="coiConsentBanner" role="banner" aria-describedby="coiBannerHeadline" aria-labelledby="cookie_summary" class="coi-consent-banner BannerBottom BannerLeft" lang="nb" dir="ltr" aria-hidden="false" style="display: block;">`
  - **Failure summary:** Fix any of the following: Document has more than one banner landmark

