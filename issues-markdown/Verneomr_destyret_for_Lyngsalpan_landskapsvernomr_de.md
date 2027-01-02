# WCAG Violations Report for Verneområdestyret for Lyngsalpan landskapsvernområde

**Timestamp:** 2027-01-02T05:51:34.174Z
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


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `iframe, #u_0_1_2I`
  - **HTML:** `<a href="https://www.facebook.com/Lyngsalpan?ref=embed_page" target="_blank" id="u_0_1_2I"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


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

