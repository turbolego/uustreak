# WCAG Violations Report for Gudbrandsdal Krisesenter interkommunalt selskap

**Timestamp:** 2026-12-28T08:10:41.338Z
**URL:** [https://gudbrandsdal-krisesenter.no/](https://gudbrandsdal-krisesenter.no/)
**Total Violations:** 6

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 4

#### Affected Elements:

- **Target:** `.hasChildren[role="link"]:nth-child(2)`
  - **HTML:** `<li class="hasChildren" role="link">`
  - **Failure summary:** Fix any of the following: ARIA role link is not allowed for given element

- **Target:** `.hasChildren[role="link"]:nth-child(3)`
  - **HTML:** `<li class="hasChildren" role="link">`
  - **Failure summary:** Fix any of the following: ARIA role link is not allowed for given element

- **Target:** `.hasChildren[role="link"]:nth-child(4)`
  - **HTML:** `<li class="hasChildren" role="link">`
  - **Failure summary:** Fix any of the following: ARIA role link is not allowed for given element

- **Target:** `.hasChildren[role="link"]:nth-child(6)`
  - **HTML:** `<li class="hasChildren" role="link">`
  - **Failure summary:** Fix any of the following: ARIA role link is not allowed for given element


### ARIA hidden element must not be focusable or contain focusable elements

- **Impact:** serious
- **Description:** Ensure aria-hidden elements are not focusable nor contain focusable elements
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-hidden-focus?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-10.8.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.slide[data-firstslide="true"][aria-hidden="true"]`
  - **HTML:** `<div class="slide" data-firstslide="true" aria-hidden="true" tabindex="-1">`
  - **Failure summary:** Fix all of the following: Focusable content should have tabindex="-1", be removed from the DOM, or not be hidden with aria-hidden

- **Target:** `.slide[aria-hidden="true"]:nth-child(4)`
  - **HTML:** `<div class="slide" aria-hidden="true" tabindex="-1">`
  - **Failure summary:** Fix all of the following: Focusable content should have tabindex="-1", be removed from the DOM, or not be hidden with aria-hidden

- **Target:** `.slide[aria-hidden="true"]:nth-child(5)`
  - **HTML:** `<div class="slide" aria-hidden="true" tabindex="-1">`
  - **Failure summary:** Fix all of the following: Focusable content should have tabindex="-1", be removed from the DOM, or not be hidden with aria-hidden


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 8

#### Affected Elements:

- **Target:** `a[href="tel:+4741481220"]`
  - **HTML:** `<a href="tel:+4741481220" data-track-event="click" data-track-action="phone_link">41 48 12 20</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.97 (foreground color: #7aa300, background color: #ffffff, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.bodytext:nth-child(5) > a[rel="noopener"][data-track-action="link_clicked"][target="_blank"]`
  - **HTML:** `<a href="https://lovdata.no/dokument/NL/lov/2009-06-19-44" target="_blank" rel="noopener" data-track-event="click" data-track-action="link_clicked">https://lovdata.no/dokument/NL/lov/2009-06-19-44</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.97 (foreground color: #7aa300, background color: #ffffff, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href$="dinutvei.no/"]`
  - **HTML:** `<a href="https://dinutvei.no/" target="_blank" rel="noopener" data-track-event="click" data-track-action="link_clicked">https://dinutvei.no/</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.97 (foreground color: #7aa300, background color: #ffffff, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.bodytext:nth-child(7) > a[data-track-action="file_download"][data-track-event="click"]`
  - **HTML:** `<a href="/uploads/OmQv5rLW/rsmelding2024.pdf" data-track-event="click" data-track-action="file_download">Årsmelding 2024</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.97 (foreground color: #7aa300, background color: #ffffff, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `span:nth-child(2) > a[data-track-action="file_download"][data-track-event="click"]`
  - **HTML:** `<a href="/uploads/Xf3wE2uf/GDPR-hjemmesideon.docx" data-track-event="click" data-track-action="file_download">Personvernerklæring&nbsp;</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.97 (foreground color: #7aa300, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href$="Ukraina.pdf"]`
  - **HTML:** `<a href="/uploads/U8QgLZ9Y/Ukraina.pdf" data-track-event="click" data-track-action="file_download">Україна&nbsp;&nbsp;</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.97 (foreground color: #7aa300, background color: #ffffff, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `h1 > a[data-track-action="link_clicked"][data-track-event="click"] > span`
  - **HTML:** `<span style="font-size: 12px;">Tilgjengelighetserklæring for nettsiden</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.97 (foreground color: #7aa300, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href$="hjemmesidehuset.no/"]`
  - **HTML:** `<a href="https://hjemmesidehuset.no/" target="_blank" rel="noopener" data-track-event="click" data-track-action="link_clicked">Hjemmesidehuset</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.74 (foreground color: #443adf, background color: #0a0a0a, font size: 9.0pt (12px), font weight: bold). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `h5`
  - **HTML:** `<h5 class="bodytext"><span style="font-weight: bold; font-family: 'Times New Roman';"><a href="/uploads/U8QgLZ9Y/Ukraina.pdf" data-track-event="click" data-track-action="file_download">Україна&nbsp;&nbsp;</a></span></h5>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#m7514 > h3`
  - **HTML:** `<h3 class="companyname"><span style="font-size: 14px;">Gudbrandsdal Krisesenter IKS</span></h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#m2211`
  - **HTML:** `<img id="m2211" class="module image" src="/uploads/NoMZSOsy/320x0_320x0/1474968615760.png" alt=" " data-author="[company_name]" width="1200" height="1200" data-req="" data-settings="enablehover=false,showelement=none,hovertransition=slowFa…`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers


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

