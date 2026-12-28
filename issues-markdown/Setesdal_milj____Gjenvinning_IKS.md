# WCAG Violations Report for Setesdal miljø & Gjenvinning IKS

**Timestamp:** 2026-12-28T12:23:56.805Z
**URL:** [https://www.smg-iks.no/](https://www.smg-iks.no/)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.searchsubmit`
  - **HTML:** `<input class="searchsubmit dib" value="Søk" type="submit">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.13 (foreground color: #ffffff, background color: #8bc063, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="no" xml:lang="no">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `a[href$="#mainmenu"]`
  - **HTML:** `<a class="show-for-sr show-on-focus" href="#mainmenu">Hopp til hovedmenyen på siden</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#notification6736329 > .expanded.row`
  - **HTML:** `<div class="row expanded">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#notification6705303 > .expanded.row`
  - **HTML:** `<div class="row expanded">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

