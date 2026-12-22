# WCAG Violations Report for Ivar IKS

**Timestamp:** 2026-12-22T09:24:52.027Z
**URL:** [https://www.ivar.no/](https://www.ivar.no/)
**Total Violations:** 6

## Violation Details

### Certain ARIA roles must be contained by particular parents

- **Impact:** critical
- **Description:** Ensure elements with an ARIA role that require parent roles are contained by them
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-required-parent?application=playwright
- **Tags:** cat.aria, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 5

#### Affected Elements:

- **Target:** `#tabItem-vann-tab`
  - **HTML:** `<button class="nav-link" id="tabItem-vann-tab" data-toggle="tab" data-target="#tabItem-vann" type="button" role="tab" aria-controls="tabItem-vann" aria-selected="false">`
  - **Failure summary:** Fix any of the following: Required ARIA parent role not present: tablist

- **Target:** `#tabItem-avlop-tab`
  - **HTML:** `<button class="nav-link" id="tabItem-avlop-tab" data-toggle="tab" data-target="#tabItem-avlop" type="button" role="tab" aria-controls="tabItem-avlop" aria-selected="false">`
  - **Failure summary:** Fix any of the following: Required ARIA parent role not present: tablist

- **Target:** `#tabItem-gjenvinning-tab`
  - **HTML:** `<button class="nav-link" id="tabItem-gjenvinning-tab" data-toggle="tab" data-target="#tabItem-gjenvinning" type="button" role="tab" aria-controls="tabItem-gjenvinning" aria-selected="false">`
  - **Failure summary:** Fix any of the following: Required ARIA parent role not present: tablist

- **Target:** `#tabItem-r-elsk-tab`
  - **HTML:** `<button class="nav-link" id="tabItem-r-elsk-tab" data-toggle="tab" data-target="#tabItem-r-elsk" type="button" role="tab" aria-controls="tabItem-r-elsk" aria-selected="false">`
  - **Failure summary:** Fix any of the following: Required ARIA parent role not present: tablist

- **Target:** `#tabItem-ryfylke-tab`
  - **HTML:** `<button class="nav-link" id="tabItem-ryfylke-tab" data-toggle="tab" data-target="#tabItem-ryfylke" type="button" role="tab" aria-controls="tabItem-ryfylke" aria-selected="false">`
  - **Failure summary:** Fix any of the following: Required ARIA parent role not present: tablist


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `article[data-articleid="1120"] > a[target="_self"] > div > h3[itemprop="headline"]`
  - **HTML:** `<h3 itemprop="headline">Åpningstider jul og nyttår 2026</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `#element_b23acaac_2`
  - **HTML:** `<a href="#placeholder-collapse-top-1" id="element_b23acaac_2" data-toggle="collapse" class="search toggler collapsed" aria-label="Åpne søkefelt" aria-expanded="false">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.language-selector > nav`
  - **HTML:** `<nav class="tile-content ">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.nav-tabs`
  - **HTML:** `<ul class="nav nav-tabs">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: [role=presentation]


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 5

#### Affected Elements:

- **Target:** `.info-message-header`
  - **HTML:** `<div class="info-message-header">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.info-message-content`
  - **HTML:** `<div class="info-message-content">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.article-content > .text-content`
  - **HTML:** `<div class="text-content">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.article-image`
  - **HTML:** `<div class="article-image image-content d-print-none duotone-wrapper base-green-lightest foreground-blue-dark">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#coretrek-footer`
  - **HTML:** `<div id="coretrek-footer" class="d-print-none">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

