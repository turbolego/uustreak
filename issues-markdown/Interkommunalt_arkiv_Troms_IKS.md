# WCAG Violations Report for Interkommunalt arkiv Troms IKS

**Timestamp:** 2027-01-02T08:49:30.831Z
**URL:** [https://tidsmaskintroms.no/](https://tidsmaskintroms.no/)
**Total Violations:** 6

## Violation Details

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `h4:nth-child(6)`
  - **HTML:** `<h4></h4>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 6

#### Affected Elements:

- **Target:** `#\31 882 > .col-lg-7.col-md-7.col-sm-12 > h4:nth-child(3)`
  - **HTML:** `<h4>Klarer du å se hvilke leker han hadde?</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#\31 917 > .col-lg-7.col-md-7.col-sm-12 > h4`
  - **HTML:** `<h4>Finner du ditt eget navn her?</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#\31 953 > .col-lg-7.col-md-7.col-sm-12 > h4`
  - **HTML:** `<h4>Har du lyst å lage et herbarium?</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#\31 964 > .col-lg-7.col-md-7.col-sm-12 > h4`
  - **HTML:** `<h4><a href="https://tidsmaskintroms.no/elevradet-blir-en-del-av-skolen/">Les her</a></h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#\32 014 > .col-lg-7.col-md-7.col-sm-12 > h4`
  - **HTML:** `<h4><a href="https://utdanning.no/nn/yrker/beskrivelse/arkivar">Les her</a></h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#\32 017 > .col-lg-7.col-md-7.col-sm-12 > h4`
  - **HTML:** `<h4><a href="https://no.wikipedia.org/wiki/Dokument">Les mer om hva et dokument er her</a></h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Document should not have more than one contentinfo landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one contentinfo landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#yellow`
  - **HTML:** `<footer id="yellow" class="">`
  - **Failure summary:** Fix any of the following: Document has more than one contentinfo landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#yellow`
  - **HTML:** `<footer id="yellow" class="">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `#\31 898 > .col-lg-5.col-md-5.ev_image > a[rel="lightbox"]`
  - **HTML:** `<a rel="lightbox" href="https://tidsmaskintroms.no/wp-content/uploads/2022/04/legetoy-forsiden-e1649070021893-1024x614.jpg"><img alt="" title="" src="https://tidsmaskintroms.no/wp-content/uploads/2022/04/legetoy-forsiden-e1649070021893-600…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#\32 014 > .col-lg-5.col-md-5.ev_image > a[rel="lightbox"]`
  - **HTML:** `<a rel="lightbox" href="https://tidsmaskintroms.no/wp-content/uploads/2017/05/ArkivTroms-7669-1024x683.jpg"><img alt="" title="" src="https://tidsmaskintroms.no/wp-content/uploads/2017/05/ArkivTroms-7669-600x350.jpg"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#\32 017 > .col-lg-5.col-md-5.ev_image > a[rel="lightbox"]`
  - **HTML:** `<a rel="lightbox" href="https://tidsmaskintroms.no/wp-content/uploads/2017/05/16252464_1262470513841087_1758258186689039719_o-1024x960.jpg"><img alt="" title="" src="https://tidsmaskintroms.no/wp-content/uploads/2017/05/16252464_1262470513…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.skip-link`
  - **HTML:** `<a class="skip-link screen-reader-text" href="#content">Gå til innhold</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#byline`
  - **HTML:** `<section id="byline"> <div class="wrap row"> <div class="col-lg-12"> <p><a id="gnist-copyright" href="http://gnistdesign.no/" rel="author" target="_blank"> Gnist - Web som funkler </a></p> </div> </div> </section>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

