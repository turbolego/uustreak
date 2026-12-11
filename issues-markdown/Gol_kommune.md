# WCAG Violations Report for Gol kommune

**Timestamp:** 2026-12-11T18:08:52.238Z
**URL:** [https://gol.kommune.no/](https://gol.kommune.no/)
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

- **Target:** `#corner_text`
  - **HTML:** `<span class="animated bounceOutRight" id="corner_text" aria-label="Hva kan jeg hjelpe deg med?">Kva kan eg hjelpe deg med?</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.46 (foreground color: #ffeeee, background color: #fb6f6d, font size: 14.3pt (19px), font weight: bold). Expected contrast ratio of 3:1


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `#cornered_kari`
  - **HTML:** `<button class="bai-open-chat medium" id="cornered_kari" aria-label="Hva kan jeg hjelpe deg med?" data-filter="generativ">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

