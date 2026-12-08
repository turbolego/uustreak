# WCAG Violations Report for Handel og Kontor i Norge

**Timestamp:** 2026-12-08T10:20:32.692Z
**URL:** [https://hk.no/](https://hk.no/)
**Total Violations:** 5

## Violation Details

### ARIA hidden element must not be focusable or contain focusable elements

- **Impact:** serious
- **Description:** Ensure aria-hidden elements are not focusable nor contain focusable elements
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-hidden-focus?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-10.8.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#bai-open-chat-btn`
  - **HTML:** `<button id="bai-open-chat-btn" aria-hidden="true" class="tooltiped-element" title="Spør Sidsel om spørsmål om ditt medlemskap" type="button" onclick="javascript:openChat()"> &nbsp; </button>`
  - **Failure summary:** Fix all of the following: Focusable content should be disabled, be removed from the DOM, or not be hidden with aria-hidden


### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.arrangementPage__info__months--previous`
  - **HTML:** `<button class="arrangementPage__info__months--previous" disabled=""></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.arrangementPage__info__months--next`
  - **HTML:** `<button class="arrangementPage__info__months--next"></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `#slick-slide01 > div > .uagb-post__inner-wrap > h5`
  - **HTML:** `<h5 class="uagb-post__title uagb-post__text"> <a href="https://hk.no/2026/11/du-har-fortsatt-norges-beste-innboforsikring-i-medlemskapet-2/" target="_self" rel="bookmark noopener noreferrer" tabindex="0">Du har fortsatt Norges beste innbof…`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#slick-slide11 > div > .uagb-post__inner-wrap > h5`
  - **HTML:** `<h5 class="uagb-post__title uagb-post__text"> <a href="https://hk.no/bransjer/media-samferdsel-og-administrasjon/" target="_self" rel="bookmark noopener noreferrer" tabindex="0">Media, samferdsel og administrasjon</a> </h5>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 5

#### Affected Elements:

- **Target:** `#slick-slide01 > div > .uagb-post__inner-wrap > .uagb-post__image > a[rel="bookmark noopener noreferrer"][target="_self"]`
  - **HTML:** `<a href="https://hk.no/2026/11/du-har-fortsatt-norges-beste-innboforsikring-i-medlemskapet-2/" target="_self" rel="bookmark noopener noreferrer" tabindex="0">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#slick-slide02 > div > .uagb-post__inner-wrap > .uagb-post__image > a[rel="bookmark noopener noreferrer"][target="_self"]`
  - **HTML:** `<a href="https://hk.no/2026/11/temu-shein-og-uregulert-netthandel/" target="_self" rel="bookmark noopener noreferrer" tabindex="0">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#slick-slide03 > div > .uagb-post__inner-wrap > .uagb-post__image > a[rel="bookmark noopener noreferrer"][target="_self"]`
  - **HTML:** `<a href="https://hk.no/2026/11/resultatet-for-ansatte-i-norsk-sykepleierforbund-er-klart/" target="_self" rel="bookmark noopener noreferrer" tabindex="0">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#slick-slide11 > div > .uagb-post__inner-wrap > .uagb-post__image > a[rel="bookmark noopener noreferrer"][target="_self"]`
  - **HTML:** `<a href="https://hk.no/bransjer/media-samferdsel-og-administrasjon/" target="_self" rel="bookmark noopener noreferrer" tabindex="0">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#slick-slide13 > div > .uagb-post__inner-wrap > .uagb-post__image > a[rel="bookmark noopener noreferrer"][target="_self"]`
  - **HTML:** `<a href="https://hk.no/bransjer/finans-og-eiendom/" target="_self" rel="bookmark noopener noreferrer" tabindex="0">`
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
  - **HTML:** `<a class="skip-link screen-reader-text" href="#content"> Hopp rett til innholdet</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#bounceText`
  - **HTML:** `<div id="bounceText" class="animated bounceInRight">Hei, jeg heter Sidsel. Hva kan jeg hjelpe med? </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

