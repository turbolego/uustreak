# WCAG Violations Report for Norwegian Air Shuttle ASA

**Timestamp:** 2026-12-28T12:33:33.112Z
**URL:** [https://www.norwegian.com/](https://www.norwegian.com/)
**Total Violations:** 6

## Violation Details

### ARIA attributes must be used as specified for the element's role

- **Impact:** serious
- **Description:** Ensure ARIA attributes are used as described in the specification of the element's role
- **Source:** Embedded code from OneTrust
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-conditional-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#ot-bnr-grp-id-C0001`
  - **HTML:** `<input id="ot-bnr-grp-id-C0001" type="checkbox" aria-checked="false" disabled="true" class="category-switch-handler" name="ot-bnr-grp-id-C0001" data-optanongroupid="C0001" checked="" aria-labelledby="ot-bnr-hdr-id-C0001">`
  - **Failure summary:** Fix all of the following: Remove aria-checked, or set it to "true" to match the real checkbox state


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.smartbanner__button__label`
  - **HTML:** `<span class="smartbanner__button__label">View</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.83 (foreground color: #1474fc, background color: #f3f3f3, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#ot-bnr-hdr-id-C0001`
  - **HTML:** `<h4 class="ot-cat-header" id="ot-bnr-hdr-id-C0001">Strictly Necessary Cookies</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 13

#### Affected Elements:

- **Target:** `img[data-src$="dk.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/dk.svg" alt="Danmark (Dansk)" src="/Images/countries-flags/dk.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="de.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/de.svg" alt="Deutschland (Deutsch)" src="/Images/countries-flags/de.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="es.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/es.svg" alt="España (Español)" src="/Images/countries-flags/es.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="fi.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/fi.svg" alt="Finland (Suomi)" src="/Images/countries-flags/fi.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="fr.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/fr.svg" alt="France (Français)" src="/Images/countries-flags/fr.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="it.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/it.svg" alt="Italia (Italiano)" src="/Images/countries-flags/it.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="nl.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/nl.svg" alt="Nederland (English)" src="/Images/countries-flags/nl.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="no.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/no.svg" alt="Norge (Norsk)" src="/Images/countries-flags/no.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="en.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/en.svg" alt="Other countries (English)" src="/Images/countries-flags/en.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="pl.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/pl.svg" alt="Polska (Polski)" src="/Images/countries-flags/pl.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="se.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/se.svg" alt="Sverige (Svenska)" src="/Images/countries-flags/se.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="uk.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/uk.svg" alt="UK (English)" src="/Images/countries-flags/uk.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[data-src$="us.svg"]`
  - **HTML:** `<img class="select-language__flag lazyloaded" data-src="/Images/countries-flags/us.svg" alt="US (English)" src="/Images/countries-flags/us.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.smartbanner__exit`
  - **HTML:** `<a href="javascript:void();" class="smartbanner__exit js_smartbanner__exit"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.smartbanner`
  - **HTML:** `<div class="smartbanner smartbanner--ios js_smartbanner">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

