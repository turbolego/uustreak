# WCAG Violations Report for Elverum kommune

**Timestamp:** 2027-01-02T05:16:57.120Z
**URL:** [https://www.elverum.kommune.no/](https://www.elverum.kommune.no/)
**Total Violations:** 5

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

- **Target:** `img[alt="Elverum kommune"]`
  - **HTML:** `<img alt="Elverum kommune" src="/handlers/bv.ashx/i7babd701-4678-42e3-86d2-949f14a1b527/dafeclogo.png">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `a[href$="#contentInnhold"]`
  - **HTML:** `<a class="il-skip-to-link" href="#contentInnhold" role="navigation">Hopp til innhold</a>`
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
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.global-bottom-container`
  - **HTML:** `<div class="global-bottom-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

