# WCAG Violations Report for Steigen kommune

**Timestamp:** 2026-12-28T12:26:13.716Z
**URL:** [https://www.steigen.kommune.no/](https://www.steigen.kommune.no/)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.client-content-widget > iframe, .col-sm-6.col-md-4.col-lg-3:nth-child(1) > article > a > .g-pa-10 > table > tbody > tr:nth-child(4) > .g-color-primary`
  - **HTML:** `<td class="g-color-primary">Dyping Grendelag</td>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.09 (foreground color: #4fa369, background color: #ffffff, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `.client-content-widget > iframe, .col-sm-6.col-md-4.col-lg-3:nth-child(2) > article > a > .g-pa-10 > table > tbody > tr:nth-child(4) > .g-color-primary`
  - **HTML:** `<td class="g-color-primary">Steigen kultursal</td>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.09 (foreground color: #4fa369, background color: #ffffff, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1


### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Source:** Embedded code from steigen.foreningsportal.no
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.client-content-widget > iframe`
  - **HTML:** `<iframe src="https://steigen.foreningsportal.no/kalender/iframe?Top=8" style="width:100%; height:950px; border:none; overflow:hidden;"></iframe>`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `img[alt="Steigen kommune"]`
  - **HTML:** `<img alt="Steigen kommune" src="/handlers/bv.ashx/ib3023fb1-61fa-41dc-a53b-fecc78be652b/steigenlogo1.png">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

