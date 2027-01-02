# WCAG Violations Report for De samiske videregående skoler, Karasjok og Kautokeino

**Timestamp:** 2027-01-02T05:14:04.123Z
**URL:** [https://samiskvgskarasjok.arena.axiell.com/#/](https://samiskvgskarasjok.arena.axiell.com/#/)
**Total Violations:** 6

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#navigation > ul > .search-link[role="search"]`
  - **HTML:** `<li class="search-link" role="search">`
  - **Failure summary:** Fix any of the following: ARIA role search is not allowed for given element


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 7

#### Affected Elements:

- **Target:** `a[href$="vi-anbefaler"] > .no-gradient.grid-spot-image > .none-white.grid-spot-gradient > .grid-spot-fade > .grid-spot-title`
  - **HTML:** `<h2 class="grid-spot-title">Mii evttohat</h2>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.06 (foreground color: #ffffff, background color: #f8f8f8, font size: 19.5pt (26px), font weight: normal). Expected contrast ratio of 3:1

- **Target:** `.grid-spot-text > span`
  - **HTML:** `<span style="font-size:16px;">Vi anbefaler</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.06 (foreground color: #ffffff, background color: #f8f8f8, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.grid-spot:nth-child(4) > .grid-spot-link[target="_self"] > .no-gradient.grid-spot-image > .none-white.grid-spot-gradient > .grid-spot-fade > .grid-spot-title`
  - **HTML:** `<h2 class="grid-spot-title">Leat go dus dysleksiija vai eara lohkanváttisvuođat?</h2>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.06 (foreground color: #ffffff, background color: #f8f8f8, font size: 19.5pt (26px), font weight: normal). Expected contrast ratio of 3:1

- **Target:** `.none-white.grid-spot-gradient > .grid-spot-fade > .grid-spot-text > p:nth-child(1) > span`
  - **HTML:** `<span style="font-size:16px;">Har du dysleksi eller andre lesevansker?</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.06 (foreground color: #ffffff, background color: #f8f8f8, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.no-gradient.grid-spot-image > .dark.grid-spot-gradient > .grid-spot-fade > .grid-spot-title`
  - **HTML:** `<h2 class="grid-spot-title">BookBites</h2>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.06 (foreground color: #ffffff, background color: #f8f8f8, font size: 19.5pt (26px), font weight: normal). Expected contrast ratio of 3:1

- **Target:** `.dark.grid-spot-gradient > .grid-spot-fade > .grid-spot-text > p:nth-child(1) > span`
  - **HTML:** `<span style="font-size:16px;">Nuvttá e-girjjit ja jietnagirjjit</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.06 (foreground color: #ffffff, background color: #f8f8f8, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `p:nth-child(2) > span`
  - **HTML:** `<span style="font-size:16px;">Gratis e-bøker og lydbøker</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.06 (foreground color: #ffffff, background color: #f8f8f8, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 2

#### Affected Elements:

- **Target:** `img[data-fileentryid="824994"]`
  - **HTML:** `<img data-fileentryid="824994" src="/documents/559269/0/Tibi-logo+%283%29.png/e9fa3a97-b515-e57d-d62e-d4e144da37d9?t=1744120823231">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `img[data-fileentryid="824912"]`
  - **HTML:** `<img data-fileentryid="824912" src="/documents/559269/0/bookbites+white_SMALL+%285%29.png/a6dbe7f8-7495-130c-ec03-fbef854ec13c?t=1744119989297">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#navigation > ul > .search-link[role="search"]`
  - **HTML:** `<li class="search-link" role="search">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.municipal > a[href$="www.sami.vgs.no"]`
  - **HTML:** `<a href="https://www.sami.vgs.no"><img src="/documents/559269/0/logo-footer.png/e7921af6-faf5-dc0a-5ad8-236893ae1c65?t=1739544185991" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#navigation > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: [role=search]

