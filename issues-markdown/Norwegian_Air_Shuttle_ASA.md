# WCAG Violations Report for Norwegian Air Shuttle ASA

**Timestamp:** 2026-12-28T10:03:33.956Z
**URL:** [https://www.norwegian.com/](https://www.norwegian.com/)
**Total Violations:** 3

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

