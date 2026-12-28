# WCAG Violations Report for Frogn kommune

**Timestamp:** 2026-12-28T08:08:46.776Z
**URL:** [https://www.frogn.kommune.no/](https://www.frogn.kommune.no/)
**Total Violations:** 2

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.col-md-12 > a`
  - **HTML:** `<a href="/personvernerklaering-og-informasjonskapsler">Personvernerklæring og informasjonskapsler</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.12 (foreground color: #eeeeee, background color: #007aad, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.campaign__item[target="_blank"]`
  - **HTML:** `<a class="campaign__item" href="https://yaabi.io/form/hovedskjema?id=bfd8f6dd-e865-4819bbe3-5be2&form_id=9" aria-label="Ønsker du nyhetsbrev? (Åpner i nytt vindu)" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

