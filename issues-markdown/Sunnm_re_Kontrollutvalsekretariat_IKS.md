# WCAG Violations Report for Sunnmøre Kontrollutvalsekretariat IKS

**Timestamp:** 2026-12-28T07:48:16.274Z
**URL:** [https://kontrollutval.no/](https://kontrollutval.no/)
**Total Violations:** 2

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `#menu-item-750 > a[href="#"]`
  - **HTML:** `<a href="#">Om kontrollutvala<span role="presentation" class="dropdown-menu-toggle"></span></a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.35 (foreground color: #ffffff, background color: #87acd9, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `p:nth-child(4) > a`
  - **HTML:** `<a href="https://www.regjeringen.no/no/dokumenter/kontrollutvalsboka/id2893214/">Kontrollutvalsboka</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.93 (foreground color: #1aa0e0, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `p:nth-child(5) > a`
  - **HTML:** `<a href="https://kontrollutval.no/selskapet-iks/">Om selskapet.</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.93 (foreground color: #1aa0e0, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-NO" data-uw-w-loader="">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

