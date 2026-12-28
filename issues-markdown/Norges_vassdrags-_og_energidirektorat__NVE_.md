# WCAG Violations Report for Norges vassdrags- og energidirektorat (NVE)

**Timestamp:** 2026-12-28T07:52:06.693Z
**URL:** [https://www.nve.no/](https://www.nve.no/)
**Total Violations:** 4

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#-\31 _1065_2287_2288_79051`
  - **HTML:** `<h4 id="-1_1065_2287_2288_79051"> Vassmagasinstatistikk veke 51 2026 </h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 3

#### Affected Elements:

- **Target:** `a[aria-labelledby="-1_1065_2287_2288_79051"] > .n-card-image > img[data-slimmage="true"][data-pixel-width="320"]`
  - **HTML:** `<img data-src="/media/14894/des-202..." data-slimmage="true" src="/media/14894/des-202..." data-pixel-width="320">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[aria-labelledby="-1_1065_2287_10381_79050"] > .n-card-image > img[data-slimmage="true"][data-pixel-width="320"]`
  - **HTML:** `<img data-src="/media/19010/radiato..." data-slimmage="true" src="/media/19010/radiato..." data-pixel-width="320">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[aria-labelledby="-1_1080_40925_10383_79043"] > .n-card-image > img[data-slimmage="true"][data-pixel-width="320"]`
  - **HTML:** `<img data-src="/media/14402/energib..." data-slimmage="true" src="/media/14402/energib..." data-pixel-width="320">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 3

#### Affected Elements:

- **Target:** `a[aria-labelledby="-1_1065_2287_2288_79051"]`
  - **HTML:** `<a href="/nytt-fra-nve/rapporter-vassmagasinstatistikk/vassmagasinstatistikk-veke-51-2026/" class="n-card" aria-labelledby="-1_1065_2287_2288_79051">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-labelledby="-1_1065_2287_10381_79050"]`
  - **HTML:** `<a href="/nytt-fra-nve/nyheter-energi/paamelding-for-norgespris-fjernvarme-aapner-5-januar/" class="n-card" aria-labelledby="-1_1065_2287_10381_79050">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-labelledby="-1_1080_40925_10383_79043"]`
  - **HTML:** `<a href="/reguleringsmyndigheten/nytt-fra-rme/nyheter-reguleringsmyndigheten-for-energi/oppdatert-informasjonsmateriell-om-norgespris-for-2027/" class="n-card" aria-labelledby="-1_1080_40925_10383_79043">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

