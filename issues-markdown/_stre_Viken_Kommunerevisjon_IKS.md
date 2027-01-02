# WCAG Violations Report for Østre Viken Kommunerevisjon IKS

**Timestamp:** 2027-01-02T05:37:00.587Z
**URL:** [https://www.ovkr.no/](https://www.ovkr.no/)
**Total Violations:** 7

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 2

#### Affected Elements:

- **Target:** `a[title=" Nyheter  links"]`
  - **HTML:** `<a title=" Nyheter links" class="dropIco" tabindex="0" aria-expanded="false" style="right: 0px;"></a>`
  - **Failure summary:** Fix all of the following: ARIA attribute is not allowed: aria-expanded="false"

- **Target:** `.hasChildren[role="link"]:nth-child(3) > .dropIco`
  - **HTML:** `<a title=" Ansatte Ledige stillinger links" class="dropIco" tabindex="0" aria-expanded="false" style="right: 0px;"></a>`
  - **Failure summary:** Fix all of the following: ARIA attribute is not allowed: aria-expanded="false"


### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `.active`
  - **HTML:** `<li class="active hasChildren" role="link">`
  - **Failure summary:** Fix any of the following: ARIA role link is not allowed for given element

- **Target:** `.hasChildren[role="link"]:nth-child(3)`
  - **HTML:** `<li class="hasChildren" role="link">`
  - **Failure summary:** Fix any of the following: ARIA role link is not allowed for given element


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 6

#### Affected Elements:

- **Target:** `iframe[powrindex="0"], div[data-approved-index="5"] > div > .postBody > .postCaption.fitText`
  - **HTML:** `<div class="postCaption fitText" style="font-size: 14px;">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.66 (foreground color: #7f8693, background color: #ffffff, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `iframe[powrindex="0"], div[data-approved-index="5"] > div > .postBody > .postCaption.fitText > .postCaptionDate`
  - **HTML:** `<div class="postCaptionDate" style="font-size: 14px;"> 18.12.2026 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.66 (foreground color: #7f8693, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `iframe[powrindex="1"], div[data-approved-index="4"] > div > .postBody > .postCaption.fitText`
  - **HTML:** `<div class="postCaption fitText" style="font-size: 14px;">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.21 (foreground color: #737c8a, background color: #ffffff, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `iframe[powrindex="1"], div[data-approved-index="4"] > div > .postBody > .postCaption.fitText > .postCaptionDate`
  - **HTML:** `<div class="postCaptionDate" style="font-size: 14px;"> 01.01.2027 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.21 (foreground color: #737c8a, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `iframe[powrindex="1"], div[data-approved-index="5"] > div > .postBody > .postCaption.fitText`
  - **HTML:** `<div class="postCaption fitText" style="font-size: 14px;">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.98 (foreground color: #8f96a1, background color: #ffffff, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `iframe[powrindex="1"], div[data-approved-index="5"] > div > .postBody > .postCaption.fitText > .postCaptionDate`
  - **HTML:** `<div class="postCaptionDate" style="font-size: 14px;"> 23.12.2026 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.98 (foreground color: #8f96a1, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1


### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 3

#### Affected Elements:

- **Target:** `iframe[powrindex="0"], h2`
  - **HTML:** `<h2 class="feed-title"> </h2>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `iframe[powrindex="1"], h2`
  - **HTML:** `<h2 class="feed-title"> </h2>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `iframe[powrindex="2"], h2`
  - **HTML:** `<h2 class="feed-title"> </h2>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 2

#### Affected Elements:

- **Target:** `.skipNavigationLink`
  - **HTML:** `<a class="skipNavigationLink" aria-label="Hopp over navigasjon" title="" href="javascript:void(0)">Gå til innhold</a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#m2211`
  - **HTML:** `<a id="m2211" class="module button duration-1000 delay-200 animated animationDone" href="/tjenester" title="Gå til tjenester" aria-label="Gå til tjenester" data-animate="fadeInUp" role="button" data-track-event="click" data-track-action="i…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.navContainer`
  - **HTML:** `<ul class="navContainer">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: [role=link]


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.skipNavigation`
  - **HTML:** `<div class="skipNavigation"> <a class="skipNavigationLink" aria-label="Hopp over navigasjon" title="" href="javascript:void(0)">Gå til innhold</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

