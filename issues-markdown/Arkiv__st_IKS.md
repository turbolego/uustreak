# WCAG Violations Report for Arkiv Øst IKS

**Timestamp:** 2027-01-02T08:47:53.787Z
**URL:** [https://www.arkivo.no/](https://www.arkivo.no/)
**Total Violations:** 2

## Violation Details

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#comp-maazaefk`
  - **HTML:** `<nav id="comp-maazaefk" aria-label="Site" class="NrAGTT VmfSNX comp-maazaefk wixui-vertical-menu" tabindex="-1">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 5

#### Affected Elements:

- **Target:** `#comp-maazaefg6 > .IT88M3[data-testid="linkElement"][target="_self"]`
  - **HTML:** `<a data-testid="linkElement" href="https://www.arkivo.no/for-publikum" target="_self" class="IT88M3">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#comp-maazaefh1 > .IT88M3[data-testid="linkElement"][target="_self"]`
  - **HTML:** `<a data-testid="linkElement" href="https://www.arkivo.no/for-publikum" target="_self" class="IT88M3">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#comp-maazaefn6 > .IT88M3[data-testid="linkElement"][target="_self"]`
  - **HTML:** `<a data-testid="linkElement" href="https://www.arkivo.no/for-eierkommuner" target="_self" class="IT88M3">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#comp-maazaefo6 > .IT88M3[data-testid="linkElement"][target="_self"]`
  - **HTML:** `<a data-testid="linkElement" href="https://www.arkivo.no/for-eierkommuner" target="_self" class="IT88M3">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `#comp-maazaefw > .IT88M3[data-testid="linkElement"][target="_self"]`
  - **HTML:** `<a data-testid="linkElement" href="https://www.arkivo.no/om-arkiv-øst" target="_self" class="IT88M3">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

