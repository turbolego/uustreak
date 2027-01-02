# WCAG Violations Report for Den norske Opera & Ballett AS

**Timestamp:** 2027-01-02T05:14:35.107Z
**URL:** [https://www.operaen.no/](https://www.operaen.no/)
**Total Violations:** 2

## Violation Details

### Links must be distinguishable without relying on color

- **Impact:** serious
- **Description:** Ensure links are distinguished from surrounding text in a way that does not rely on color
- **Source:** Embedded code from Cookie Script
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright
- **Tags:** cat.color, wcag2a, wcag141, TTv5, TT13.a, EN-301-549, EN-9.1.4.1, RGAAv4, RGAA-10.6.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#cookiescript_readmore`
  - **HTML:** `<a id="cookiescript_readmore" data-cs-i18n-text="{"no":"Les mer","en":"Read more"}" data-cs-i18n-url="{"no":"\/personvern","en":"\/en\/artikler\/personvern"}" target="_blank" aria-label="Les mer, opens a new window" href="/personvern">`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 1.09:1 with the surrounding text. (Minimum contrast is 3:1, link text: #333333, surrounding text: #2d2d2d) The link has no styling (such as underline) to distinguish it …


### Elements should not have tabindex greater than zero

- **Impact:** serious
- **Description:** Ensure tabindex attribute values are not greater than 0
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/tabindex?application=playwright
- **Tags:** cat.keyboard, best-practice
- **Count:** 6

#### Affected Elements:

- **Target:** `#skipToMainContent`
  - **HTML:** `<a href="#content" id="skipToMainContent" tabindex="1">Hopp til hovedinnhold</a>`
  - **Failure summary:** Fix any of the following: Element has a tabindex greater than 0

- **Target:** `.logo`
  - **HTML:** `<a class="logo animateDown" href="/" tabindex="1" aria-label="Gå til forsiden">`
  - **Failure summary:** Fix any of the following: Element has a tabindex greater than 0

- **Target:** `.myPageLink`
  - **HTML:** `<a class="myPageLink" href="https://billett.operaen.no/nb/login/" tabindex="1" aria-label="Gå til Min side"> <span id="profileName"></span> <img src="/Images/Icons/MyPage.svg" alt="Min side"> </a>`
  - **Failure summary:** Fix any of the following: Element has a tabindex greater than 0

- **Target:** `#basketLink`
  - **HTML:** `<a class="basketLink" href="https://billett.operaen.no/nb/buyingflow/order/" id="basketLink" tabindex="1" aria-label="Gå til Handlekurv"> <img src="/Images/Icons/ShoppingBasket.svg" alt="Handlekurv"> <span id="basketSizeIndicator"></span> …`
  - **Failure summary:** Fix any of the following: Element has a tabindex greater than 0

- **Target:** `.openSearchIcon`
  - **HTML:** `<button class="openSearchIcon button--noDefaultStyles" type="button" aria-label="Åpne søk" tabindex="1">`
  - **Failure summary:** Fix any of the following: Element has a tabindex greater than 0

- **Target:** `.button-icon`
  - **HTML:** `<button aria-label="Veksle visning av hovedmeny" class="button-icon hamburgerIcon hamburger hamburger--spring" aria-expanded="false" type="button" tabindex="1"> <span class="hamburger-box"> <span class="hamburger-inner"></span> </span> </b…`
  - **Failure summary:** Fix any of the following: Element has a tabindex greater than 0

