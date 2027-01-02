# WCAG Violations Report for Fjordhagen AS

**Timestamp:** 2027-01-02T05:19:12.743Z
**URL:** [https://fjordhagen.com/](https://fjordhagen.com/)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 11

#### Affected Elements:

- **Target:** `#blog-1-post-1505 > .fusion-date-and-formats > .fusion-date-box.updated > .fusion-date`
  - **HTML:** `<span class="fusion-date">12</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.62 (foreground color: #ffffff, background color: #03a9f4, font size: 21.8pt (29px), font weight: bold). Expected contrast ratio of 3:1

- **Target:** `#blog-1-post-1505 > .fusion-date-and-formats > .fusion-date-box.updated > .fusion-month-year`
  - **HTML:** `<span class="fusion-month-year">02, 2025</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.62 (foreground color: #ffffff, background color: #03a9f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#blog-1-post-1505 > .fusion-post-content.post-content > .blog-shortcode-post-title[data-fontsize="18"][data-lineheight="27px"] > a`
  - **HTML:** `<a href="https://fjordhagen.com/kva-er-fjord-naeringsforum/">Kva er Fjord Næringsforum?</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.62 (foreground color: #03a9f4, background color: #ffffff, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#blog-1-post-1490 > .fusion-date-and-formats > .fusion-date-box.updated > .fusion-date`
  - **HTML:** `<span class="fusion-date">16</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.62 (foreground color: #ffffff, background color: #03a9f4, font size: 21.8pt (29px), font weight: bold). Expected contrast ratio of 3:1

- **Target:** `#blog-1-post-1490 > .fusion-date-and-formats > .fusion-date-box.updated > .fusion-month-year`
  - **HTML:** `<span class="fusion-month-year">10, 2024</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.62 (foreground color: #ffffff, background color: #03a9f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#blog-1-post-1490 > .fusion-post-content.post-content > .blog-shortcode-post-title[data-fontsize="18"][data-lineheight="27px"] > a`
  - **HTML:** `<a href="https://fjordhagen.com/garden-som-ressurs/">Garden som ressurs</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.62 (foreground color: #03a9f4, background color: #ffffff, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#blog-1-post-1446 > .fusion-date-and-formats > .fusion-date-box.updated > .fusion-month-year`
  - **HTML:** `<span class="fusion-month-year">06, 2024</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.62 (foreground color: #ffffff, background color: #03a9f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#blog-1-post-1446 > .fusion-post-content.post-content > .blog-shortcode-post-title[data-fontsize="18"][data-lineheight="27px"] > a`
  - **HTML:** `<a href="https://fjordhagen.com/starte-bedrift-med-grundertenesta-hoppid-no/">Starte bedrift med gründertenesta hoppid.no</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.62 (foreground color: #03a9f4, background color: #ffffff, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(1) > .post-date`
  - **HTML:** `<span class="post-date">12. februar 2025</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.39 (foreground color: #8c8989, background color: #363839, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(2) > .post-date`
  - **HTML:** `<span class="post-date">16. oktober 2024</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.39 (foreground color: #8c8989, background color: #363839, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(3) > .post-date`
  - **HTML:** `<span class="post-date">7. juni 2024</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.39 (foreground color: #8c8989, background color: #363839, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#contact_info-widget-2 > h4`
  - **HTML:** `<h4 class="widget-title fusion-responsive-typography-calculated" data-fontsize="13" data-lineheight="19.5px" style="--fontSize: 13; line-height: 1.5; --minFontSize: 13;">Kontakt oss</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.fusion-close-search`
  - **HTML:** `<a href="#" class="fusion-close-search"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

