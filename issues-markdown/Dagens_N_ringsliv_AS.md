# WCAG Violations Report for Dagens Næringsliv AS

**Timestamp:** 2026-12-21T04:33:41.863Z
**URL:** [https://www.dn.no/](https://www.dn.no/)
**Total Violations:** 11

## Violation Details

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#zephr-footer-close`
  - **HTML:** `<button class="zephr-zone-close" id="zephr-footer-close" data-zephr-listener-attached="true">`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 51

#### Affected Elements:

- **Target:** `.investor-bar__item-difference-increased`
  - **HTML:** `<span data-v-71337a8f="" class="item-difference item-percentage investor-bar__item-difference-increased">0,15% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2091591"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>utenriks</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2091048"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2091604"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>utenriks</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2091599"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>dn ekspress</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2091251"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>politikk</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2091529"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2088530"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2067836"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2067836"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>mote</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2080188"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2080188"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>profil</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2073310"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>teknologi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2087302"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>eiendom</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2083317"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2083317"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>mote</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2091038"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>leder</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2088937"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2064104"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2064104"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>biltest</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2089014"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(2) > article > .kicker > span`
  - **HTML:** `<span>Kommunal- og distriktsdepartementet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(3) > article > .kicker > span`
  - **HTML:** `<span>Oslo kommune</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(4) > article > .kicker > span`
  - **HTML:** `<span>Activeon AS</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(5) > article > .kicker > span`
  - **HTML:** `<span>Riksrevisjonen</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(6) > article > .kicker > span`
  - **HTML:** `<span>Spama AS</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2085060"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2085060"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>teknologi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2072706"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2072706"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>profil</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082382"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082382"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>design</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2085031"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2085031"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>mine penger</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082583"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082583"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>kommentar</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2088205"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2088205"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>portrettet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-image-format-1x1 > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-image-format-1x1 > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>viestads jul</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2088272"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2088272"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>musikk</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2090416"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>jus</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2091511"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>energi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2091098"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2088318"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>jus</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-image-format-fill > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-image-format-fill > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>vin</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075874"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075874"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>eiendom</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.ot-cookie-policy-link`
  - **HTML:** `<a class="ot-cookie-policy-lin..." href="https://privacy.dngr..." aria-label="Dine valg for cookie..." rel="noopener noreferrer" target="_blank" data-ot-orig-aria-la...="Mer informasjon om p...">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Contentinfo landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the contentinfo landmark is at top level
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-contentinfo-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.atlas-footer-copyright`
  - **HTML:** `<footer class="atlas-footer-copyright">`
  - **Failure summary:** Fix any of the following: The contentinfo landmark is contained in another landmark.


### Document should not have more than one contentinfo landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one contentinfo landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.atlas-footer`
  - **HTML:** `<footer class="atlas-footer">`
  - **Failure summary:** Fix any of the following: Document has more than one contentinfo landmark


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="nb" class="theme-light" style="">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.atlas-footer`
  - **HTML:** `<footer class="atlas-footer">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.button[data-v-71337a8f=""]:nth-child(3) > a[href$="investor"][data-v-71337a8f=""]`
  - **HTML:** `<a href="https://www.dn.no/investor" data-v-71337a8f=""></a>`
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
  - **HTML:** `<html lang="nb" class="theme-light" style="">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 62

#### Affected Elements:

- **Target:** `a[href$="investor"][data-v-71337a8f=""] > span[data-v-71337a8f=""]`
  - **HTML:** `<span data-v-71337a8f="">Investor</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-content`
  - **HTML:** `<div class="item-content" data-v-71337a8f="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-edition-collection-top > .layout-b.dn-grid.dn-grid-layout:nth-child(2)`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-b" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(3)`
  - **HTML:** `<div class="dn-group" disallowadsbelow="false" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(5) > .layout-abb.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-abb" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-TQi5Eaq2"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-TQi5Eaq2"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->– Det eneste fornuftige å spise på julaften<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-TQi5Eaq2"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:30</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-aa.dn-grid.dn-grid-layout:nth-child(7)`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-aa" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-abb.dn-grid.dn-grid-layout:nth-child(8)`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-abb" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-b.dn-grid.dn-grid-layout:nth-child(9)`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-b" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090980"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090980"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Nicolay Skarning, Markus Fjeldstad Reve, Kristian Kleppe</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090980"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b="">Innleieforbudet ga ikke <br>flere faste jobber</h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090980"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>innlegg</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090532"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090532"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Espen Barth Eide</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090532"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Året som startet med et smell<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090532"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kronikk</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2091038"]`
  - **HTML:** `<a href="/leder/bank/spareban..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2091038" data_layout="" state="published" updated_at="2026-12-20T16:10:01Z" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2088937"]`
  - **HTML:** `<a href="/marked/eiendom/boli..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2088937" data_layout="" state="published" updated_at="2026-12-20T10:04:06Z" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(13) > .layout-bbb.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-bbb" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[grouptype="Audience Engagement 1"] > .layout-abb.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-abb" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href$="dnjobb.no/"] > span`
  - **HTML:** `<span>DN Jobb</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-job-button`
  - **HTML:** `<div class="dn-job-button">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-job-carousel`
  - **HTML:** `<div class="dn-job-carousel">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-aa.dn-grid.dn-grid-layout:nth-child(18)`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-aa" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-xtxZtnZ0"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-xtxZtnZ0"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Sofia Tjelta: – Der peaket jeg, det kommer aldri til å skje noe lignende<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-xtxZtnZ0"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:59</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082382"]`
  - **HTML:** `<a href="/d2/design/mobler/da..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2082382" data_layout="" state="published" updated_at="2026-12-17T14:47:36Z" body_length="0" headline_font="" life_span="3" data-v-f09df4…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2089755"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2089755"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Sverre Strandhagen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2089755"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Russland eskalerer. Hva blir det neste?<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2089755"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2086051"]`
  - **HTML:** `<a href="/magasinet/energi/eq..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2086051" data_layout="" state="published" updated_at="2026-12-16T10:08:04Z" body_length="0" headline_font="" life_span="3" data-v-f09df4…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[grouptype="Audience Engagement 2"] > .layout-b.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-b" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-ba.dn-grid.dn-grid-layout:nth-child(22)`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-ba" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2065064"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2065064"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Anne Rokkan</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2065064"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Til alle fysisk kapable menn i dameland: Gå inn i din tid<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2065064"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-image-format-1x1`
  - **HTML:** `<a href="/d2/viestads-jul/and..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2080902" data_layout="" state="published" updated_at="2026-12-17T14:47:41Z" body_length="0" headline_font="" life_span="3" data-v-f09df4…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-ba.dn-grid.dn-grid-layout:nth-child(24)`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-ba" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2091511"]`
  - **HTML:** `<a href="/energi/datasenter/f..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2091511" data_layout="" state="published" updated_at="2026-12-19T08:42:17Z" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090122"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090122"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Kyrre M. Knudsen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090122"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Dyrtid? Folk svarer kanskje på et helt annet spørsmål enn økonomene<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2090122"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>innlegg</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-nlc_181581"]`
  - **HTML:** `<a href="https://direkte.dn.no/nyhetsstudio/#181581" rel="noopener" class="dn-link dn-teaser-card dn-teaser-card-b standard dn-image-auto dn-image-format-auto dn-image-mobile-auto" style="" data-id="2-1-nlc_181581" data_layout="" state="pu…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-a`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-a" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[grouptype="Audience Engagement 3"] > .layout-bba.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-bba" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-FmYOmUer"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-FmYOmUer"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Alle eiendelene fulgte med i det historiske salget<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>eiendom</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-FmYOmUer"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>04:27</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.readmore > span`
  - **HTML:** `<span>Les mer</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.ot-bnr-logo`
  - **HTML:** `<img class="ot-bnr-logo" src="https://cdn-ukwest.onetrust.com/logos/aef55a5d-cd92-4dc3-bf1d-a960c4dc9ecf/673622e0-1ac3-4117-a2fb-a316cc5fd150/625c6ef7-de30-4950-a60b-c930e1a57a7a/Medium.png" title="DN Logo" alt="DN Logo">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#onetrust-policy-title`
  - **HTML:** `<h2 id="onetrust-policy-title">Dine valg for cookies</h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.ot-b-addl-desc`
  - **HTML:** `<span class="ot-b-addl-desc">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#onetrust-policy-text`
  - **HTML:** `<p id="onetrust-policy-text">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.ot-dpd-container`
  - **HTML:** `<div class="ot-dpd-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks


### <svg> elements with an img or image role must have alternative text

- **Impact:** serious
- **Description:** Ensure <svg> elements with an img, image, graphics-document or graphics-symbol role have accessible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.zephr-svg-close`
  - **HTML:** `<svg class="zephr-svg-close" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">`
  - **Failure summary:** Fix any of the following: Element has no child that is a title aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element ha…

