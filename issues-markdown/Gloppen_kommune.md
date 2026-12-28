# WCAG Violations Report for Gloppen kommune

**Timestamp:** 2026-12-28T08:10:04.846Z
**URL:** [https://www.gloppen.kommune.no/](https://www.gloppen.kommune.no/)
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

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl08_WebpartId_2989 > .webPartTittel > span`
  - **HTML:** `<span>Følg oss i sosiale medier</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.47 (foreground color: #e9ffee, background color: #008183, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `img`
  - **HTML:** `<img alt="Gloppen kommue" src="/handlers/bv.ashx/i55d89049-a917-44e9-9cc0-aa20695c9c89/fab57logo_med_nordfjord.svg">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `.back-to-top-button-wrapper`
  - **HTML:** `<div class="back-to-top-button-wrapper responsive-container"> <a class="back-to-top-button js-back-to-top-button" href="javascript:window.scrollTo(0, 0);" title="Til toppen"> <span>Til toppen</span> </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.global-bottom-container`
  - **HTML:** `<div class="global-bottom-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.upper-footer`
  - **HTML:** `<div class="upper-footer">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.lower-footer`
  - **HTML:** `<div class="lower-footer">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

