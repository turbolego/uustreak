# WCAG Violations Report for Reno-Vest produksjon AS

**Timestamp:** 2026-12-28T07:42:58.789Z
**URL:** [https://www.reno-vest.no/](https://www.reno-vest.no/)
**Total Violations:** 3

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.nav__hours__button`
  - **HTML:** `<button class="nav__hours__button" type="button" aria-controls="hoursdropdown" x-on:click.prevent="expanded = ! expanded" x-bind:aria-expanded="expanded" aria-label="Åpne/lukk" aria-expanded="false">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Links must be distinguishable without relying on color

- **Impact:** serious
- **Description:** Ensure links are distinguished from surrounding text in a way that does not rely on color
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright
- **Tags:** cat.color, wcag2a, wcag141, TTv5, TT13.a, EN-301-549, EN-9.1.4.1, RGAAv4, RGAA-10.6.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.section__content-text > p > a`
  - **HTML:** `<a href="https://www.reno-vest.no/om-reno-vest/kontakt-oss/">ta kontakt</a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 1.36:1 with the surrounding text. (Minimum contrast is 3:1, link text: #003f30, surrounding text: #231f20) The link has no styling (such as underline) to distinguish it …


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.campaign`
  - **HTML:** `<div class="campaign">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

