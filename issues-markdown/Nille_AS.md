# WCAG Violations Report for Nille AS

**Timestamp:** 2026-12-21T04:56:04.444Z
**URL:** [https://www.nille.no/](https://www.nille.no/)
**Total Violations:** 7

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#declineButton`
  - **HTML:** `<button tabindex="0" onclick="CookieInformation.declineAllCategories()" aria-label="Avvis alle" id="declineButton" class="coi-banner__decline" role="alert" aria-atomic="true" style="display: flex;">Avvis alle</button>`
  - **Failure summary:** Fix any of the following: ARIA role alert is not allowed for given element


### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 12

#### Affected Elements:

- **Target:** `.swiper-slide-next.swiper-slide > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.swiper-slide:nth-child(3) > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.swiper-slide:nth-child(4) > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.swiper-slide:nth-child(5) > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.swiper-slide:nth-child(6) > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.swiper-slide:nth-child(8) > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.swiper-slide:nth-child(9) > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.swiper-slide:nth-child(10) > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.swiper-slide:nth-child(11) > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.swiper-slide:nth-child(12) > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.swiper-slide:nth-child(13) > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.swiper-slide:nth-child(14) > .itemCard--fAqEIsz > .content--TOIX07K > .cardFooter--i51evOt > .priceBlock--bKZeERY > .primary--BWNWw5X.sizeSmall--WWaw80h[type="button"]`
  - **HTML:** `<button class="button--BYZIOh3 primary--BWNWw5X sizeSmall--WWaw80h shapeCircle--kmXa7Wq" type="button" aria-label=""><i class="fa-regular fa-bag-shopping"></i></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `span:nth-child(4)`
  - **HTML:** `<span>Kjøkkenutstyr</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.12 (foreground color: #8b8b8b, background color: #f5f5f5, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1


### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#coiOverlay`
  - **HTML:** `<div id="coiOverlay" role="banner" aria-hidden="false" style="display: flex;">`
  - **Failure summary:** Fix any of the following: Document has more than one banner landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#coiOverlay`
  - **HTML:** `<div id="coiOverlay" role="banner" aria-hidden="false" style="display: flex;">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `a[href$="jul/"][title=""][data-discover="true"]`
  - **HTML:** `<a class="" title="" aria-label="" href="/category/jul/" data-discover="true">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[data-swiper-slide-index="1"] > a[title=""][data-discover="true"][aria-label=""]`
  - **HTML:** `<a class="" title="" aria-label="" href="/produkter/kjokken/borddekking/servise-glass-og-bestikk/" data-discover="true">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[href$="baking/"]`
  - **HTML:** `<a class="" title="" aria-label="" href="/category/jul/baking/" data-discover="true">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.topBar--hOWYROG`
  - **HTML:** `<div class="topBar--hOWYROG" style="background: rgba(105, 140, 151, 0.2); color: rgb(0, 0, 0);">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

