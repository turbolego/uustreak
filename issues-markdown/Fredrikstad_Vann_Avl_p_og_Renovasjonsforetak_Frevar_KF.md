# WCAG Violations Report for Fredrikstad Vann Avløp og Renovasjonsforetak Frevar KF

**Timestamp:** 2026-12-28T08:08:33.046Z
**URL:** [https://frevar.no/](https://frevar.no/)
**Total Violations:** 8

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.closed-day:nth-child(4) > .day-time`
  - **HTML:** `<span class="day-time">Stengt</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.62 (foreground color: #ff0000, background color: #edf6f0, font size: 13.8pt (18.4px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `.closed-day:nth-child(5) > .day-time`
  - **HTML:** `<span class="day-time">Stengt</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.62 (foreground color: #ff0000, background color: #edf6f0, font size: 13.8pt (18.4px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `.closed-day:nth-child(7) > .day-time`
  - **HTML:** `<span class="day-time">Stengt</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.62 (foreground color: #ff0000, background color: #edf6f0, font size: 13.8pt (18.4px), font weight: bold). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- **Target:** `#text-3970670595 > h4`
  - **HTML:** `<h4><strong>VIKTIG INFO</strong></h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `li > h3`
  - **HTML:** `<h3>Åpningstider:<span class="time"><b>Åpen nå</b></span></h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `.post-item.col:nth-child(1) > .col-inner > .plain > .box.box-normal.box-text-bottom > .box-text.text-left > .box-text-inner.blog-post-inner > h5`
  - **HTML:** `<h5 class="post-title is-larger ">Derfor skal julepapiret i den røde sekken</h5>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Main landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the main landmark is at top level
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-main-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#content`
  - **HTML:** `<div id="content" role="main" class="content-area">`
  - **Failure summary:** Fix any of the following: The main landmark is contained in another landmark.


### Document should not have more than one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#main`
  - **HTML:** `<main id="main" class="">`
  - **Failure summary:** Fix any of the following: Document has more than one main landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#main`
  - **HTML:** `<main id="main" class="">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `#image_1399266575 > a[rel="noopener noreferrer"][target="_blank"]`
  - **HTML:** `<a class="" href="https://play.google.com/store/apps/details?id=no.vsp.frevar&hl=no" target="_blank" rel="noopener noreferrer">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#image_605275283 > a[rel="noopener noreferrer"][target="_blank"]`
  - **HTML:** `<a class="" href="https://apps.apple.com/no/app/frevar/id6747027847?l=nb" target="_blank" rel="noopener noreferrer">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#opening-times`
  - **HTML:** `<ul id="opening-times">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: div


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.skip-link`
  - **HTML:** `<a class="skip-link screen-reader-text" href="#main">Hopp til innhold</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

