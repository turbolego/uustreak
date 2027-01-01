# WCAG Violations Report for Medietilsynet

**Timestamp:** 2027-01-01T20:10:57.443Z
**URL:** [https://www.medietilsynet.no/](https://www.medietilsynet.no/)
**Total Violations:** 6

## Violation Details

### Elements must only use permitted ARIA attributes

- **Impact:** serious
- **Description:** Ensure ARIA attributes are not prohibited for an element's role
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 8

#### Affected Elements:

- `.coi-consent-banner__category-container:nth-child(1) > .coi-consent-banner__name-container > label > .ci-arrow[aria-label="navigation arrow"]`
- `.coi-consent-banner__category-container:nth-child(2) > .coi-consent-banner__name-container > label > .ci-arrow[aria-label="navigation arrow"]`
- `div[aria-label="toggle-for-Funksjonelle"]`
- `.coi-consent-banner__category-container:nth-child(3) > .coi-consent-banner__name-container > label > .ci-arrow[aria-label="navigation arrow"]`
- `div[aria-label="toggle-for-Statistiske"]`
- `.coi-consent-banner__category-container:nth-child(4) > .coi-consent-banner__name-container > label > .ci-arrow[aria-label="navigation arrow"]`
- `div[aria-label="toggle-for-Markedsføring"]`
- `.coi-consent-banner__category-container:nth-child(5) > .coi-consent-banner__name-container > label > .ci-arrow[aria-label="navigation arrow"]`

### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 1

#### Affected Elements:

- `#userneeds-unc`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- `.countdown-card`

### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#CI-consent-popup`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- `a[href=""]`

### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `html`
- `#userneeds-unc, html`
