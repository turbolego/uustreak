# WCAG Violations Report for Riksteatret

**Timestamp:** 2026-12-03T00:21:32.856Z
**URL:** [https://www.riksteatret.no/](https://www.riksteatret.no/)
**Total Violations:** 3

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 7

#### Affected Elements:

- **Target:** `#feature_1 > .module__grid > .module__content > .module__body > h4`
  - **HTML:** `<h4 style="color:inherit"> Når barna får styre showet! | Av Gunnar Eiriksson </h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#feature_2 > .module__grid > .module__content > .module__body > h4`
  - **HTML:** `<h4 style="color:inherit"> Kunsten å overvåke (seg selv) | Av Tore Vagn Lid, fritt etter George Orwell. </h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#feature_3 > .module__grid > .module__content > .module__body > h4`
  - **HTML:** `<h4 style="color:inherit"> Tenk å plutselig få en gorilla som mamma! | Av Frida Nilsson. Dramatisert av Jenny Svensson. </h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#feature_4 > .module__grid > .module__content > .module__body > h4`
  - **HTML:** `<h4 style="color:inherit"> En sci-fi-komedie | Av Amar Jašarević. Regi Farnaz Arbabi. </h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#feature_5 > .module__grid > .module__content > .module__body > h4`
  - **HTML:** `<h4 style="color:inherit"> Hun som var uovervinnelig, kjemper nå sitt livs største kamp | Av Suzie Miller. Oversatt av Agnes Banach. </h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#feature_6 > .module__grid > .module__content > .module__body > h4`
  - **HTML:** `<h4 style="color:inherit"> Av Tore Vagn Lid </h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#feature_7 > .module__grid > .module__content > .module__body > h4`
  - **HTML:** `<h4 style="color:inherit"> Idé, visuelt konsept og regi: Bashar Murkus </h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.listItem__link-wrapper[data-content-reference="1173629"][data-epi-block-id="1170785"] > img`
  - **HTML:** `<img src="https://v.imgi.no/6xk3yr6kq6-square/400/Julesnutter.webp">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.listItem__link-wrapper[data-content-reference="1173320"][data-epi-block-id="1170785"] > img`
  - **HTML:** `<img src="https://v.imgi.no/qbaznzrjux-square/400/Tore-Vagn-Lid.webp">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.listItem__link-wrapper[data-content-reference="1168970"][data-epi-block-id="1170785"] > img`
  - **HTML:** `<img src="https://v.imgi.no/78ndbh23tb-square/400/Mio-min-Mio.webp">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.site-footer__column[aria-label="Lenker"]:nth-child(1)`
  - **HTML:** `<nav class="site-footer__column" aria-label="Lenker">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

