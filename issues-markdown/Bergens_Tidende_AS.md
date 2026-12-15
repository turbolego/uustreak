# WCAG Violations Report for Bergens Tidende AS

**Timestamp:** 2026-12-15T21:20:14.878Z
**URL:** [https://www.bt.no/](https://www.bt.no/)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `iframe[title="widget"], span`
  - **HTML:** `<span> Podkast</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.83 (foreground color: #1c7eff, background color: #ffffff, font size: 11.3pt (15px), font weight: bold). Expected contrast ratio of 4.5:1


### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `smart-frame[data-pulse-provider-id="bt"]:nth-child(22) > iframe[allowtransparency=""][allow="web-share"][allowfullscreen=""]`
  - **HTML:** `<iframe allowfullscreen="" allowtransparency="" allow="web-share" loading="lazy" sandbox="allow-scripts allow-..." scrolling="no" style="border:none;overflow..." src="https://www.bt.no/da...">`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `iframe[title="Julebyen (annonsørinnhold)"], a`
  - **HTML:** `<a class="ps-teaser__link" href="https://www.bt.no/brandstudio/feature/v/julebyen-bergen/2026/" target="_top" aria-label="Dette må du få med deg i Julebyen Bergen">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

