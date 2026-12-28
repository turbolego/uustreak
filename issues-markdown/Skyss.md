# WCAG Violations Report for Skyss

**Timestamp:** 2026-12-28T07:45:10.655Z
**URL:** [https://www.skyss.no/](https://www.skyss.no/)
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

- **Target:** `h4`
  - **HTML:** `<h4 class="faq__subtitle"></h4>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `h4`
  - **HTML:** `<h4 class="faq__subtitle"></h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 5

#### Affected Elements:

- **Target:** `.routechange-card.routechange-card--compact:nth-child(1) > .routechange-card__link`
  - **HTML:** `<a href="/reise/aktuelt/ruteendringar2/justering-i-avgangstid-p%C3%A5-l400/" class="routechange-card__link" aria-label="Les mer om Justering i avgangstid på L400">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.routechange-card.routechange-card--compact:nth-child(2) > .routechange-card__link`
  - **HTML:** `<a href="/reise/aktuelt/ruteendringar2/dal%C3%B8y--haldorsneset-ferdig-27.-nov.-2026" class="routechange-card__link" aria-label="Les mer om Daløy–Haldorsneset avvikla 27.11.2026">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.routechange-card.routechange-card--compact:nth-child(3) > .routechange-card__link`
  - **HTML:** `<a href="/reise/aktuelt/ruteendringar2/l%C3%A6rdalstunnellen-stengd-p%C3%A5-kveldstid-fr%C3%A5-16.11" class="routechange-card__link" aria-label="Les mer om Lærdalstunnellen stengd på kveldstid frå 16.11">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.routechange-card.routechange-card--compact:nth-child(4) > .routechange-card__link`
  - **HTML:** `<a href="/reise/aktuelt/ruteendringar2/endra-avgangstid-for-skyss-bestilling-natt/" class="routechange-card__link" aria-label="Les mer om Endra avgangstid for Skyss Bestilling natt">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.routechange-card.routechange-card--compact:nth-child(5) > .routechange-card__link`
  - **HTML:** `<a href="/reise/aktuelt/ruteendringar2/angedalsvegen-14.-sept" class="routechange-card__link" aria-label="Les mer om Angedalsvegen 14. sept">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

