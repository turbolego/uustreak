# WCAG Violations Report for Sør-Fron kommune

**Timestamp:** 2026-12-28T12:25:08.525Z
**URL:** [https://www.sor-fron.kommune.no/](https://www.sor-fron.kommune.no/)
**Total Violations:** 6

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 3

#### Affected Elements:

- **Target:** `a[href$="#contentInnhold"]`
  - **HTML:** `<a class="il-skip-to-link" href="#contentInnhold" role="navigation">Hopp til innhold</a>`
  - **Failure summary:** Fix any of the following: ARIA role navigation is not allowed for given element

- **Target:** `a[href$="#contentHovedmeny"]`
  - **HTML:** `<a class="il-skip-to-link" href="#contentHovedmeny" role="navigation">Hopp til meny</a>`
  - **Failure summary:** Fix any of the following: ARIA role navigation is not allowed for given element

- **Target:** `a[href$="#contentSok"]`
  - **HTML:** `<a class="il-skip-to-link" href="#contentSok" role="navigation">Hopp til søk</a>`
  - **Failure summary:** Fix any of the following: ARIA role navigation is not allowed for given element


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `img[alt="Sør-Fron kommune"]`
  - **HTML:** `<img alt="Sør-Fron kommune" src="/handlers/bv.ashx/ic9a545e1-692a-406a-a086-1bb221e1c3d3/e84casor-fron-kommunevapen_farger-positiv-liggende-lang-1.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Document should not have more than one contentinfo landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one contentinfo landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.footer-upper`
  - **HTML:** `<footer class="footer-upper">`
  - **Failure summary:** Fix any of the following: Document has more than one contentinfo landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `a[href$="#contentInnhold"]`
  - **HTML:** `<a class="il-skip-to-link" href="#contentInnhold" role="navigation">Hopp til innhold</a>`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

- **Target:** `.footer-upper`
  - **HTML:** `<footer class="footer-upper">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `a[href$="#contentInnhold"]`
  - **HTML:** `<a class="il-skip-to-link" href="#contentInnhold" role="navigation">Hopp til innhold</a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[href$="#contentHovedmeny"]`
  - **HTML:** `<a class="il-skip-to-link" href="#contentHovedmeny" role="navigation">Hopp til meny</a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[href$="#contentSok"]`
  - **HTML:** `<a class="il-skip-to-link" href="#contentSok" role="navigation">Hopp til søk</a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `#vFact_audioFrame, #vfact_testaudio`
  - **HTML:** `<audio id="vfact_testaudio" controls=""> not supported</audio>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#vFact_audioFrame, h1`
  - **HTML:** `<h1>Her er framen</h1>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

