# WCAG Violations Report for Mjøsanker AS

**Timestamp:** 2027-01-02T05:30:08.415Z
**URL:** [https://mjosanker.no/](https://mjosanker.no/)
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

- **Target:** `.col:nth-child(1) > .card.border-0 > .p-0.card-body > h5`
  - **HTML:** `<h5 class="card-title">Hederspris til administrerende direktør</h5>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 6

#### Affected Elements:

- **Target:** `.col:nth-child(1) > .card.border-0 > .p-0.card-body > .stretched-link > img[decoding="async"]`
  - **HTML:** `<img decoding="async" src="/wp-content/themes/picostrap5-child-base/css-output/img/pilhoyre.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.col:nth-child(2) > .card.border-0 > .p-0.card-body > .stretched-link > img[decoding="async"]`
  - **HTML:** `<img decoding="async" src="/wp-content/themes/picostrap5-child-base/css-output/img/pilhoyre.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.stretched-link[alt="Så hekker vi på Mjøsa"] > img[decoding="async"]`
  - **HTML:** `<img decoding="async" src="/wp-content/themes/picostrap5-child-base/css-output/img/pilhoyre.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.stretched-link[alt="God inkludering på Sirkula"] > img[decoding="async"]`
  - **HTML:** `<img decoding="async" src="/wp-content/themes/picostrap5-child-base/css-output/img/pilhoyre.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.col:nth-child(5) > .card.border-0 > .p-0.card-body > .stretched-link > img[decoding="async"]`
  - **HTML:** `<img decoding="async" src="/wp-content/themes/picostrap5-child-base/css-output/img/pilhoyre.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.col:nth-child(6) > .card.border-0 > .p-0.card-body > .stretched-link > img[decoding="async"]`
  - **HTML:** `<img decoding="async" src="/wp-content/themes/picostrap5-child-base/css-output/img/pilhoyre.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 6

#### Affected Elements:

- **Target:** `.col:nth-child(1) > .card.border-0 > .p-0.card-body > .stretched-link`
  - **HTML:** `<a class="stretched-link" href="https://mjosanker.no/hederspris-til-administrerende-direktor/" alt="Hederspris til administrerende direktør"> <img decoding="async" src="/wp-content/themes/picostrap5-child-base/css-output/img/pilhoyre.svg">…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col:nth-child(2) > .card.border-0 > .p-0.card-body > .stretched-link`
  - **HTML:** `<a class="stretched-link" href="https://mjosanker.no/sosial-baerekraft-blir-en-viktig-faktor-for-bedrifter/" alt="Sosial bærekraft blir en viktig faktor for bedrifter i 2025"> <img decoding="async" src="/wp-content/themes/picostrap5-child-…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.stretched-link[alt="Så hekker vi på Mjøsa"]`
  - **HTML:** `<a class="stretched-link" href="https://mjosanker.no/sa-hekker-vi-pa-mjosa/" alt="Så hekker vi på Mjøsa"> <img decoding="async" src="/wp-content/themes/picostrap5-child-base/css-output/img/pilhoyre.svg"> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.stretched-link[alt="God inkludering på Sirkula"]`
  - **HTML:** `<a class="stretched-link" href="https://mjosanker.no/inkludering-gir-mangfold-og-godt-arbeidsmiljo/" alt="God inkludering på Sirkula"> <img decoding="async" src="/wp-content/themes/picostrap5-child-base/css-output/img/pilhoyre.svg"> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col:nth-child(5) > .card.border-0 > .p-0.card-body > .stretched-link`
  - **HTML:** `<a class="stretched-link" href="https://mjosanker.no/gaming-som-en-vei-til-arbeidslivet/" alt="Gaming som en vei til arbeidslivet"> <img decoding="async" src="/wp-content/themes/picostrap5-child-base/css-output/img/pilhoyre.svg"> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col:nth-child(6) > .card.border-0 > .p-0.card-body > .stretched-link`
  - **HTML:** `<a class="stretched-link" href="https://mjosanker.no/jon-erlend-gikk-fra-gaming-til-full-jobb/" alt="Jon Erlend gikk fra gaming til full jobb"> <img decoding="async" src="/wp-content/themes/picostrap5-child-base/css-output/img/pilhoyre.svg…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.skip-link`
  - **HTML:** `<a class="skip-link visually-hidden-focusable" href="#theme-main">Hopp til innhold</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#wrapper-footer-widgets`
  - **HTML:** `<div class="wrapper bg-info mt-5 py-5" id="wrapper-footer-widgets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

