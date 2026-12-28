# WCAG Violations Report for Nasjonalt organ for kvalitet i utdanningen Nokut

**Timestamp:** 2026-12-28T12:30:09.116Z
**URL:** [https://www.nokut.no/](https://www.nokut.no/)
**Total Violations:** 3

## Violation Details

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `h1`
  - **HTML:** `<h1></h1>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.col-md-pull-6 > h3`
  - **HTML:** `<h3>Vi bidrar til å sikre, utvikle og informere om utdanningskvalitet gjennom akkreditering og tilsyn, evalueringer, nasjonal deleksamen, kunnskapsdeling og internasjonalt samarbeid.</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.col-sm-6.col-lg-4:nth-child(1) > article > figure > a`
  - **HTML:** `<a href="/nyheter/na-kan-fagskoler-soke-om-institusjonsakkreditering/">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.col-sm-6.col-lg-4:nth-child(2) > article > figure > a`
  - **HTML:** `<a href="/nokut-bloggen/vi-trenger-mer-kunnskap-om-kvaliteten-i-nettbaserte-utdanninger/">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

