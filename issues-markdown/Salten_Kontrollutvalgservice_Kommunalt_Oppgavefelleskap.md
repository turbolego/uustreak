# WCAG Violations Report for Salten Kontrollutvalgservice Kommunalt Oppgavefelleskap

**Timestamp:** 2026-12-28T12:23:25.840Z
**URL:** [https://www.sekretariatet.no/](https://www.sekretariatet.no/)
**Total Violations:** 5

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `a[aria-current="page"]`
  - **HTML:** `<a href="https://www.sekretariatet.no/" aria-current="page">Hovedside<span role="presentation" class="dropdown-menu-toggle"></span></a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.09 (foreground color: #ffffff, background color: #b3b3b3, font size: 11.3pt (15px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[href="mailto:post@sekretariatet.no"]`
  - **HTML:** `<a href="mailto:post@sekretariatet.no">post@sekretariatet.no</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.29 (foreground color: #1e73be, background color: #efefef, font size: 12.8pt (17px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `p > span`
  - **HTML:** `<span style="color: #b3b3b3;">Stikkord: Salten Kontrollutvalgservice kommune kommunal kontroll utvalg tilsyn forvaltning økonomi revisjon vedtak iks sekretariatet Beiarn Bodø Fauske Gildeskål Hamarøy Meløy Saltdal Steigen Sørfold</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.82 (foreground color: #b3b3b3, background color: #efefef, font size: 12.8pt (17px), font weight: normal). Expected contrast ratio of 4.5:1


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#black-studio-tinymce-5`
  - **HTML:** `<aside id="black-studio-tinymce-5" class="widget inner-padding widget_black_studio_tinymce">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must be distinguishable without relying on color

- **Impact:** serious
- **Description:** Ensure links are distinguished from surrounding text in a way that does not rely on color
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright
- **Tags:** cat.color, wcag2a, wcag141, TTv5, TT13.a, EN-301-549, EN-9.1.4.1, RGAAv4, RGAA-10.6.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.entry-content > p:nth-child(2) > a`
  - **HTML:** `<a href="https://www.sekretariatet.no/om-oss/">Les mer…</a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 2.3:1 with the surrounding text. (Minimum contrast is 3:1, link text: #1e73be, surrounding text: #3a3a3a) The link has no styling (such as underline) to distinguish it f…


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 10

#### Affected Elements:

- **Target:** `#black-studio-tinymce-5 > .textwidget > p:nth-child(1) > a`
  - **HTML:** `<a href="https://www.sekretariatet.no/beiarn/"><img class="alignnone wp-image-167" src="https://www.sekretariatet.no/wp-content/uploads/2017/03/Beiarn_komm.svg_-150x150.gif" alt="" width="52" height="52"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.textwidget > p:nth-child(2) > a`
  - **HTML:** `<a href="https://www.sekretariatet.no/bodo/"><img class="alignnone wp-image-170" src="https://www.sekretariatet.no/wp-content/uploads/2017/03/Bodø_komm.svg_-150x150.gif" alt="" width="52" height="52"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `p:nth-child(3) > a`
  - **HTML:** `<a href="https://www.sekretariatet.no/fauske/"><img class="alignnone wp-image-171" src="https://www.sekretariatet.no/wp-content/uploads/2017/03/Fauske_komm.svg_-150x150.gif" alt="" width="52" height="52"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.textwidget > p:nth-child(4) > a`
  - **HTML:** `<a href="https://www.sekretariatet.no/gildeskal/"><img class="alignnone wp-image-172" src="https://www.sekretariatet.no/wp-content/uploads/2017/03/Gildeskål_komm.svg_-150x150.gif" alt="" width="52" height="52"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `p:nth-child(5) > a`
  - **HTML:** `<a href="https://www.sekretariatet.no/hamaroy"><img class="alignnone wp-image-2273" src="https://www.sekretariatet.no/wp-content/uploads/2021/11/ny-hamaroy-150x150.png" alt="" width="52" height="52"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `p:nth-child(6) > a`
  - **HTML:** `<a href="https://www.sekretariatet.no/meloy/"><img class="alignnone wp-image-174" src="https://www.sekretariatet.no/wp-content/uploads/2017/03/Meløy_komm.svg_-150x150.gif" alt="" width="52" height="52"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `p:nth-child(7) > a`
  - **HTML:** `<a href="https://www.sekretariatet.no/rodoy"><img class="alignnone wp-image-2278" src="https://www.sekretariatet.no/wp-content/uploads/2021/11/unnamed-150x150.jpg" alt="" width="52" height="52"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `p:nth-child(8) > a`
  - **HTML:** `<a href="https://www.sekretariatet.no/saltdal/"><img class="alignnone wp-image-175" src="https://www.sekretariatet.no/wp-content/uploads/2017/03/Saltdal_komm.svg_-150x150.gif" alt="" width="52" height="52"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `p:nth-child(9) > a`
  - **HTML:** `<a href="https://www.sekretariatet.no/steigen/"><img class="alignnone wp-image-176" src="https://www.sekretariatet.no/wp-content/uploads/2017/03/Steigen_komm.svg_-150x150.gif" alt="" width="52" height="52"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `p:nth-child(10) > a`
  - **HTML:** `<a href="https://www.sekretariatet.no/sorfold/"><img class="alignnone wp-image-177" src="https://www.sekretariatet.no/wp-content/uploads/2017/03/Sørfold_komm.svg_-150x150.gif" alt="" width="52" height="52"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb-NO">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

