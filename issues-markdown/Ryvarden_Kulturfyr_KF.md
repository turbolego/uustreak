# WCAG Violations Report for Ryvarden Kulturfyr KF

**Timestamp:** 2026-12-28T12:23:20.342Z
**URL:** [https://ryvarden.no/](https://ryvarden.no/)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `#us_contacts-1 > h3`
  - **HTML:** `<h3 class="widgettitle">Kontakt info</h3>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.36 (foreground color: #666d70, background color: #001a2d, font size: 16.5pt (22px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.w-contacts-item-value > a`
  - **HTML:** `<a href="mailto:ryvarden@sveio.kommune.no">ryvarden@sveio.kommune.no</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.36 (foreground color: #0088b4, background color: #001a2d, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#us_socials-2 > h3`
  - **HTML:** `<h3 class="widgettitle">Følg oss</h3>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.36 (foreground color: #666d70, background color: #001a2d, font size: 16.5pt (22px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#text-5 > h3`
  - **HTML:** `<h3 class="widgettitle">Instagram</h3>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.36 (foreground color: #666d70, background color: #001a2d, font size: 16.5pt (22px), font weight: normal). Expected contrast ratio of 4.5:1


### Links must be distinguishable without relying on color

- **Impact:** serious
- **Description:** Ensure links are distinguished from surrounding text in a way that does not rely on color
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright
- **Tags:** cat.color, wcag2a, wcag141, TTv5, TT13.a, EN-301-549, EN-9.1.4.1, RGAAv4, RGAA-10.6.1
- **Count:** 1

#### Affected Elements:

- **Target:** `a[href$="www.avdigital.no"]`
  - **HTML:** `<a href="https://www.avdigital.no" target="_Blank" rel="noopener noreferrer">avdigital AS</a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 1.92:1 with the surrounding text. (Minimum contrast is 3:1, link text: #d3d8db, surrounding text: #939da3) The link has no styling (such as underline) to distinguish it …


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-NO" class="no-touch">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

