# WCAG Violations Report for Høgskulen i Volda

**Timestamp:** 2027-01-02T05:23:41.550Z
**URL:** [https://www.hivolda.no/](https://www.hivolda.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Embedded code from Usercentrics
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#usercentrics-cmp-ui, #save`
  - **HTML:** `<button data-action="consent" data-action-type="save" class="save uc-save-button" id="save" aria-label="Lagre innstillinger" tabindex="0"> Lagre innstillinger </button>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.06 (foreground color: #ffffff, background color: #a0b8c8, font size: 11.2pt (14.994px), font weight: normal). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `nav:nth-child(2) > .nav-title.collapsable`
  - **HTML:** `<h4 class="nav-title collapsable visually-hidden">Høgskulen i Volda</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.wp-block-hivolda-preview-article > div > .preview > a > figure > img[loading="lazy"][width="796"][height="448"]`
  - **HTML:** `<img loading="lazy" src="/sites/default/files/styles/teaser/public/2026-08/HiVolda_2024_Campus_web-1159-1.jpg?h=5feec6c1&amp;itok=66iGpezK" width="796" height="448">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.slick-current > .preview > a > figure > img[loading="lazy"][width="796"][height="448"]`
  - **HTML:** `<img loading="lazy" src="/sites/default/files/styles/teaser/public/2026-12/7S6A7202.JPG?h=a141e9ea&amp;itok=kM4xKN9N" width="796" height="448">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `div[data-slick-index="1"] > .preview > a > figure > img[loading="lazy"][width="796"][height="448"]`
  - **HTML:** `<img loading="lazy" src="/sites/default/files/styles/teaser/public/2026-12/DKS1.jpg?h=c0cc7ab4&amp;itok=abTMZxBn" width="796" height="448">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.js-hide-on-search`
  - **HTML:** `<nav class="menu-primary js-hide-on-search">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

