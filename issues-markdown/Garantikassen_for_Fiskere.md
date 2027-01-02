# WCAG Violations Report for Garantikassen for Fiskere

**Timestamp:** 2027-01-02T05:19:13.235Z
**URL:** [https://www.garantikassen.no/](https://www.garantikassen.no/)
**Total Violations:** 5

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `article[data-articleid="369"] > .card-body > a[target="_self"]:nth-child(1) > h3`
  - **HTML:** `<h3 itemprop="headline">Midlertidig tilskudd for fiskenæringen i Oslofjorden for konvensjonelle kystfartøy</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="no" prefix="dcterms: http://purl.org/dc/terms/#; og: http://ogp.me/ns/website#">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.navbar-nav`
  - **HTML:** `<nav class="tile-common standard-menu d-print-none nav-inline navbar-nav d-none d-lg-block quick-mode">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.col-5 > .tile-content > a[href$="garantikassen.no/"]`
  - **HTML:** `<a href="https://www.garantikassen.no/"> <svg data-fileid="547" shape-rendering="auto" aria-hidden="true" role="presentation" xmlns="http://www.w3.org/2000/svg"><use xlink:href="#logo_garantikassen"></use></svg> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[href="#placeholder-collapse-top-1"]`
  - **HTML:** `<a href="#placeholder-collapse-top-1" data-toggle="collapse" class="search toggler collapsed" aria-expanded="false" onclick="setTimeout(function() { document.getElementById('searchBar').focus(); });">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.pt-0 > .tile-content > a[href$="garantikassen.no/"]`
  - **HTML:** `<a href="https://www.garantikassen.no/"> <svg data-fileid="549" shape-rendering="auto" aria-hidden="true" role="presentation" xmlns="http://www.w3.org/2000/svg"><use xlink:href="#logo_garantikassen_footer"></use></svg> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 5

#### Affected Elements:

- **Target:** `#placeholder-content-1`
  - **HTML:** `<div id="placeholder-content-1" class="bg-white p-0">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#placeholder-content-3`
  - **HTML:** `<div id="placeholder-content-3">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.main-content-only.stripped-design.article-banner:nth-child(2)`
  - **HTML:** `<div class="main-content-only tile-common article-banner col-12 col-lg-4 stripped-design ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.main-content-only.stripped-design.article-banner:nth-child(3)`
  - **HTML:** `<div class="main-content-only tile-common article-banner col-12 col-lg-4 stripped-design ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#coretrek-footer`
  - **HTML:** `<div id="coretrek-footer" class="d-print-none bg-dark-secondary">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

