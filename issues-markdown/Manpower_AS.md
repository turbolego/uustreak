# WCAG Violations Report for Manpower AS

**Timestamp:** 2026-12-10T13:47:05.508Z
**URL:** [https://www.manpower.no/nb](https://www.manpower.no/nb)
**Total Violations:** 2

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `a[aria-label="LES MER OM MANPOWER ACADEMY"]`
  - **HTML:** `<a class="primary-button " aria-label="LES MER OM MANPOWER ACADEMY" href="/nb/jobbsoker/manpower-academy">LES MER OM MANPOWER ACADEMY</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.06 (foreground color: #c25700, background color: #f3f3f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.hubspot-render > div > .d-flex.justify-content-center`
  - **HTML:** `<div class="d-flex justify-content-center">loading</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.23 (foreground color: #8d8f93, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 7

#### Affected Elements:

- **Target:** `.col > .country-links > .lang-nav > .language-wrapper > .country[role="button"][aria-label="(Manpower-Global) pop up opens"]`
  - **HTML:** `<div role="button" tabindex="0" class="country" aria-label="(Manpower-Global) pop up opens"><div class="title">Norway</div>(Norsk)</div>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="#"]`
  - **HTML:** `<a href="#" tabindex="0" aria-label="User Login" aria-expanded="false"><span><div class="user-icon"></div><div class="login__text">Logg inn/Registrer deg</div></span></a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `button[aria-label="Slide1"]`
  - **HTML:** `<button aria-label="Slide1" aria-current="true">1</button>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `button[aria-label="Slide2"]`
  - **HTML:** `<button aria-label="Slide2" aria-current="false">2</button>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `button[aria-label="Slide3"]`
  - **HTML:** `<button aria-label="Slide3" aria-current="false">3</button>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `button[aria-label="Slide4"]`
  - **HTML:** `<button aria-label="Slide4" aria-current="false">4</button>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.sub-footer-disclaimer-inner > .country-links > .lang-nav > .language-wrapper > .country[role="button"][aria-label="(Manpower-Global) pop up opens"]`
  - **HTML:** `<div role="button" tabindex="0" class="country" aria-label="(Manpower-Global) pop up opens"><div class="title">Norway</div>(Norsk)</div>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

