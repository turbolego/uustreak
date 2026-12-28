# WCAG Violations Report for Verneområdestyret for Lyngsalpan landskapsvernområde

**Timestamp:** 2026-12-28T07:51:52.736Z
**URL:** [https://lyngsalpanlvo.no/](https://lyngsalpanlvo.no/)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `a[lang="nb-no"]`
  - **HTML:** `<a lang="nb-no" hreflang="nb-no" href="#">no</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.79 (foreground color: #ffffff, background color: #089292, font size: 14.1pt (18.75px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[lang="en-gb"]`
  - **HTML:** `<a lang="en-gb" hreflang="en-gb" href="https://lyngsalpanlvo.no/en/">en</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.79 (foreground color: #ffffff, background color: #089292, font size: 14.1pt (18.75px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[lang="se-no"]`
  - **HTML:** `<a lang="se-no" hreflang="se-no" href="https://lyngsalpanlvo.no/se/">sa</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.79 (foreground color: #ffffff, background color: #089292, font size: 14.1pt (18.75px), font weight: normal). Expected contrast ratio of 4.5:1


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-NO" class="js">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark

- **Target:** `iframe, html`
  - **HTML:** `<html dir="ltr" lang="en" subframe="">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.et_pb_section_1`
  - **HTML:** `<div id="main-content" class="et_pb_section et_pb_section_1 et_section_regular">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

