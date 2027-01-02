# WCAG Violations Report for Lillesand og Birkenes interkommunale renovasjonsselskap Libir IKS

**Timestamp:** 2027-01-02T09:00:03.511Z
**URL:** [https://www.libir.no/](https://www.libir.no/)
**Total Violations:** 2

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `#comp-mwlui4ng > .font_8:nth-child(4) > span > span`
  - **HTML:** `<span style="color:#FF4040;" class="wixui-rich-text__text">Fredag 25.12.26&nbsp; &nbsp; &nbsp; &nbsp; Stengt</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.51 (foreground color: #ff4040, background color: #063f0d, font size: 13.5pt (18px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#comp-mwlui4ng > .font_8:nth-child(5) > span > span`
  - **HTML:** `<span style="color:#FF4040;" class="wixui-rich-text__text">Lørdag 26.12.26&nbsp; &nbsp; &nbsp; &nbsp; Stengt</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.51 (foreground color: #ff4040, background color: #063f0d, font size: 13.5pt (18px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#comp-mwluka1v > .font_8:nth-child(3) > span > span`
  - **HTML:** `<span style="color:#FF4040;" class="wixui-rich-text__text">Lørdag 26.12.26&nbsp; &nbsp; &nbsp; &nbsp; Stengt</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.51 (foreground color: #ff4040, background color: #063f0d, font size: 13.5pt (18px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `#comp-mwlul9uo > .font_8:nth-child(3) > span > span`
  - **HTML:** `<span style="color:#FF4040;" class="wixui-rich-text__text">Lørdag 26.12.26 &nbsp; &nbsp; &nbsp; Stengt</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.51 (foreground color: #ff4040, background color: #063f0d, font size: 13.5pt (18px), font weight: bold). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `#comp-m60ier5k > h3`
  - **HTML:** `<h3 class="font_3 wixui-rich-text__text" style="font-size:34px;">`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#comp-mkdzx7bi > h4`
  - **HTML:** `<h4 class="font_4 wixui-rich-text__text" style="text-align:center; font-size:40px;">Endringer i tømmefrekvens for restavfall</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

