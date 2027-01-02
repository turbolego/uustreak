# WCAG Violations Report for Follo Ren IKS

**Timestamp:** 2027-01-02T08:57:21.293Z
**URL:** [https://folloren.no/](https://folloren.no/)
**Total Violations:** 4

## Violation Details

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.chatbot-button`
  - **HTML:** `<button class="chatbot-button fixed bottom-6 right-6 w-14 h-14 bg-dark-orange text-white rounded-full flex items-center justify-center !border-transparent">`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.back-to-top`
  - **HTML:** `<a href="#page-title" class="back-to-top">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-NO" class="">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 17

#### Affected Elements:

- **Target:** `.skip-link`
  - **HTML:** `<a class="skip-link screen-reader-text" href="#primary">Skip to content</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.information-wrapper__title`
  - **HTML:** `<h2 class="information-wrapper__title">Gjenvinningsstasjoner</h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(2) > .single-station__link`
  - **HTML:** `<a class="single-station__link" href="https://folloren.no/gjenvinningsstasjonene/?station=bolstad"><h3>Bølstad</h3> </a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(2) > .desktop.single-station__hours`
  - **HTML:** `<div class="single-station__hours desktop"><div class="today">I dag <span class="open">10 - 16</span></div><div class="tomorrow">I morgen <span class="closed">Stengt</span></div></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(2) > .single-station__buttons > .btn-camera.btn-green > span`
  - **HTML:** `<span>Se køen nå</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(2) > .single-station__buttons > .btn-hours.btn.btn-green > span`
  - **HTML:** `<span>Åpningstider Bølstad</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(3) > .single-station__link`
  - **HTML:** `<a class="single-station__link" href="https://folloren.no/gjenvinningsstasjonene/?station=oppegard"><h3>Oppegård</h3> </a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(3) > .desktop.single-station__hours`
  - **HTML:** `<div class="single-station__hours desktop"><div class="today">I dag <span class="open">10 - 16</span></div><div class="tomorrow">I morgen <span class="closed">Stengt</span></div></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(3) > .single-station__buttons > .btn-camera.btn-green > span`
  - **HTML:** `<span>Se køen nå</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(3) > .single-station__buttons > .btn-hours.btn.btn-green > span`
  - **HTML:** `<span>Åpningstider Oppegård</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(4) > .single-station__link`
  - **HTML:** `<a class="single-station__link" href="https://folloren.no/gjenvinningsstasjonene/?station=teigen"><h3>Teigen</h3> </a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(4) > .desktop.single-station__hours`
  - **HTML:** `<div class="single-station__hours desktop"><div class="today">I dag <span class="open">10 - 16</span></div><div class="tomorrow">I morgen <span class="closed">Stengt</span></div></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(4) > .single-station__buttons > .btn-camera.btn-green > span`
  - **HTML:** `<span>Se køen nå</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station:nth-child(4) > .single-station__buttons > .btn-hours.btn.btn-green > span`
  - **HTML:** `<span>Åpningstider Teigen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station__title`
  - **HTML:** `<h3 class="single-station__title">Miljøbilen kjører ikke i dag</h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.single-station__info`
  - **HTML:** `<p class="single-station__info"> Miljøbilen kjører ikke på fredager, lørdager, søndager og høytidsdager. God helg :)</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.btn.btn-green[target=""] > span`
  - **HTML:** `<span>Les mer om Miljøbilen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

