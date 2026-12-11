# WCAG Violations Report for Averøy kommune

**Timestamp:** 2026-12-11T17:41:45.753Z
**URL:** [https://www.averoy.kommune.no/](https://www.averoy.kommune.no/)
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

- **Target:** `.bc-content-button--secondary.button-module__status--secondary_9343_6XEH4.bc-content-button--appearance-default:nth-child(1) > span`
  - **HTML:** `<span>Kun nødvendige</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.33 (foreground color: #0080c0, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.bc-content-button--secondary.button-module__status--secondary_9343_6XEH4.bc-content-button--appearance-default:nth-child(2) > span`
  - **HTML:** `<span>Godta alle</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.33 (foreground color: #0080c0, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

