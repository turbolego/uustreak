# WCAG Violations Report for Krisesenter Vest IKS

**Timestamp:** 2026-12-28T12:25:47.254Z
**URL:** [https://krisesentervest.no/](https://krisesentervest.no/)
**Total Violations:** 4

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.dropIco`
  - **HTML:** `<a title=" Kvinner Menn Barn Eldre LHBT-personer links" class="dropIco" tabindex="0" aria-expanded="false" style="right: 15px;"></a>`
  - **Failure summary:** Fix all of the following: ARIA attribute is not allowed: aria-expanded="false"


### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.active`
  - **HTML:** `<li class="active hasChildren" role="link">`
  - **Failure summary:** Fix any of the following: ARIA role link is not allowed for given element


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


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.skipNavigation`
  - **HTML:** `<div class="skipNavigation"> <a class="skipNavigationLink" aria-label="Gå til innhold" title="Gå til innhold" href="javascript:void(0)">Gå til innhold</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

