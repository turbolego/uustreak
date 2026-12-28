# WCAG Violations Report for Veterinærinstituttet

**Timestamp:** 2026-12-28T07:52:28.679Z
**URL:** [https://www.vetinst.no/](https://www.vetinst.no/)
**Total Violations:** 6

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `h4`
  - **HTML:** `<h4>Har du funnet syke eller døde dyr?</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 6

#### Affected Elements:

- **Target:** `img[alt="Sykdom A - Å"]`
  - **HTML:** `<img src="/_/image/3fb33c38-a9fa-43d3-bc0a-9ab555431c3f:6ac9e2e6dea6a64b1441a0c34ecf72c01ed118d4/square-48/Sykdom%2048px.svg.svg" alt="Sykdom A - Å" data-svg-injectable="" loading="lazy" width="48" height="48">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Prøvetaking "]`
  - **HTML:** `<img src="/_/image/f4af6349-ac1e-4de9-a333-7a0ebae283e4:e633daa967ec1bd86178e907a0148fa01c4d412e/square-48/Pr%C3%B8vetaking%2048px.svg.svg" alt="Prøvetaking " data-svg-injectable="" loading="lazy" width="48" height="48">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Helsestatus dyr"]`
  - **HTML:** `<img src="/_/image/94f6b384-e6c4-459a-b5c2-26e3baa1ff5b:3f161c5e23c09cf1bcd6d0ba2cd45857d708d457/square-48/Dyr%2048px.svg.svg" alt="Helsestatus dyr" data-svg-injectable="" loading="lazy" width="49" height="49">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Internasjonalt samarbeid"][width="48"][height="48"]`
  - **HTML:** `<img src="/_/image/5d48d6cc-22c9-410c-be4e-0e137916814a:ec86bd2da807553ddd14ea8ea9589295e652492a/square-48/Earth-1--Streamline-Core.svg-48.svg" alt="Internasjonalt samarbeid" data-svg-injectable="" loading="lazy" width="48" height="48">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Forskning "]`
  - **HTML:** `<img src="/_/image/faa2f1f2-d147-40e1-961d-e5e5e44690f5:9883de014cc2aaef73e7733e67f33e6b595771ce/square-48/Forsking%2048px.svg.svg" alt="Forskning " data-svg-injectable="" loading="lazy" width="49" height="49">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Rapporter"]`
  - **HTML:** `<img src="/_/image/8acc0efb-505f-4d08-ba41-c7033ee6c289:d2ae327c476ad86baeed141f0664b24f75e977b6/square-48/Rapporter%2048px.svg.svg" alt="Rapporter" data-svg-injectable="" loading="lazy" width="49" height="49">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Contentinfo landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the contentinfo landmark is at top level
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-contentinfo-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.main-footer`
  - **HTML:** `<footer data-portal-component-type="part" class="main-footer">`
  - **Failure summary:** Fix any of the following: The contentinfo landmark is contained in another landmark.


### Document should not have more than one contentinfo landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one contentinfo landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.footer`
  - **HTML:** `<footer class="footer" data-portal-region="footer">`
  - **Failure summary:** Fix any of the following: Document has more than one contentinfo landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.footer`
  - **HTML:** `<footer class="footer" data-portal-region="footer">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `a[data-target="mega-menu"]`
  - **HTML:** `<a data-target="mega-menu" aria-expanded="false" aria-controls="mega-menu" href="javascript:void(0)" data-opened-text="Lukk" data-closed-text="Meny"><span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

