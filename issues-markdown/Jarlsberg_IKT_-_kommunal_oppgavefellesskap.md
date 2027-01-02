# WCAG Violations Report for Jarlsberg IKT - kommunal oppgavefellesskap

**Timestamp:** 2027-01-02T08:50:24.869Z
**URL:** [https://www.jarlsberg-ikt.no/](https://www.jarlsberg-ikt.no/)
**Total Violations:** 5

## Violation Details

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.slick-prev`
  - **HTML:** `<button class="slick-prev slick-arrow" style=""><em class="icon zmdi zmdi-chevron-left zmdi-hc-2x"></em></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.slick-next`
  - **HTML:** `<button class="slick-next slick-arrow" style=""><em class="icon zmdi zmdi-chevron-right zmdi-hc-2x"></em></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…


### Documents must have <title> element to aid in navigation

- **Impact:** serious
- **Description:** Ensure each HTML document contains a non-empty <title> element
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/document-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag242, TTv5, TT12.a, EN-301-549, EN-9.2.4.2, ACT, RGAAv4, RGAA-8.5.1
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-NO">`
  - **Failure summary:** Fix any of the following: Document does not have a non-empty <title> element


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#navigation-top`
  - **HTML:** `<nav id="navigation-top">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-NO">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.privacy-policy-link`
  - **HTML:** `<a class="privacy-policy-link" href="https://www.jarlsberg-ikt.no/personvern-og-informasjonskapsler/" rel="privacy-policy">Personvern og informasjonskapsler</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href$="coretrek.no/"]`
  - **HTML:** `<a href="https://www.coretrek.no/">Levert av: CoreTrek AS | CMS: WordPress</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

