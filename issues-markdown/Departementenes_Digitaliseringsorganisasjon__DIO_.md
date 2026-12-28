# WCAG Violations Report for Departementenes Digitaliseringsorganisasjon (DIO)

**Timestamp:** 2026-12-28T08:00:35.238Z
**URL:** [https://nettsteder.regjeringen.no/](https://nettsteder.regjeringen.no/)
**Total Violations:** 1

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.site-header--search--toggle > span`
  - **HTML:** `<span> Søk </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.07 (foreground color: #777777, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.wp-block-column.wp-block-column-is-layout-flow.is-layout-flow:nth-child(1) > .wp-block-buttons.wp-block-buttons-is-layout-flex.is-layout-flex > .is-style-default.wp-block-button.has-custom-width > .wp-block-button__link.wp-element-button.has-background`
  - **HTML:** `<a class="wp-block-button__link has-background wp-element-button" href="https://nettsteder.regjeringen.no/kom-i-gang/" style="--border-color:#07a7e3;border-radius:10px;background-color:#07a7e3;text-transform:none">Kom i gang</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.74 (foreground color: #ffffff, background color: #07a7e3, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

