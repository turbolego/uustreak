# WCAG Violations Report for Dagens Næringsliv AS

**Timestamp:** 2026-12-06T05:13:55.714Z
**URL:** [https://www.dn.no/](https://www.dn.no/)
**Total Violations:** 9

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
- **Count:** 53

#### Affected Elements:

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(1) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">0,09% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(3) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">0,55% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(4) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">0,41% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(5) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">0,69% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075632"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075632"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>friluftsliv</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2080423"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2080423"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>portrettet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2084624"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>utenriks</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2073092"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2073092"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>viestads jul</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082649"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082649"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>kommentar</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081699"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081699"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>musikk</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2083742"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2083742"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2084102"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>teknologi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2084105"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2079384"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081407"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>arbeidsliv</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-2hSUhmY7"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>Vin</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(4) > article > .kicker > span`
  - **HTML:** `<span>Sira-Kvina Kraftselskap</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(5) > article > .kicker > span`
  - **HTML:** `<span>Orkla Foods Norge</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(6) > article > .kicker > span`
  - **HTML:** `<span>VDL Parts Norway</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(7) > article > .kicker > span`
  - **HTML:** `<span>Advokatforeningen</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-1973053"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-1973053"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>dans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075714"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075714"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>film og serier</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2084499"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075851"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075851"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>biltest</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2077251"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2077251"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>test</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2079326"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2079326"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>reportasje</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2084337"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>luftfart</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-CaFrZgjD"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2084480"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>makroøkonomi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082933"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>jus</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081290"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081290"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>restaurantguiden</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2084231"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2077993"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2077993"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>vin</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2084366"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>makroøkonomi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2067902"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2067902"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>arkitektur</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2019231"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2019231"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>lederlivet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-hOb74sbo"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-E5xG1AsC"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>finans</span>`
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
  - **HTML:** `<a class="ot-cookie-policy-link ot-ext-lnk" href="https://privacy.dngroup.no/informasjonskapsler" aria-label="Mer informasjon om personvernet ditt, åpnes i en ny fane" rel="noopener noreferrer" target="_blank">Cookie policy</a>`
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

- **Target:** `.button[data-v-a56f3944=""]:nth-child(3) > a[href$="investor"][data-v-a56f3944=""]`
  - **HTML:** `<a href="https://www.dn.no/investor" data-v-a56f3944=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 112

#### Affected Elements:

- **Target:** `a[href$="investor"][data-v-a56f3944=""] > span[data-v-a56f3944=""]`
  - **HTML:** `<span data-v-a56f3944="">Investor</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(1) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">Oslo Børs</span><span data-v-a56f3944="" class="item-value">2&nbsp;127,27</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(1) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">0,09% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">Oljepris</span><span data-v-a56f3944="" class="item-value">91,38</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-difference-decreased`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage item-difference-decreased">−1,51% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(3) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">USD</span><span data-v-a56f3944="" class="item-value">9,92</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(3) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">0,55% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(4) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">SEK</span><span data-v-a56f3944="" class="item-value">95,56</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(4) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">0,41% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(5) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">EUR</span><span data-v-a56f3944="" class="item-value">10,74</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(5) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">0,69% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(2)`
  - **HTML:** `<div class="dn-group" disallowadsbelow="false" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(3)`
  - **HTML:** `<div class="dn-group" disallowadsbelow="false" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-poMQ1lcq"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-poMQ1lcq"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b="">Han har over 2800 basehopp.<strong> Toppfart? </strong><br><strong>– 270 km/t</strong></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-poMQ1lcq"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:26</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.feature`
  - **HTML:** `<a href="/magasinet/sport/mag..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2083416" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084199"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084199"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Eva Grinde</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084199"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Som om ikke bullshit-problemet i konsulentbransjen var stort nok fra før<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084199"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084624"]`
  - **HTML:** `<a href="/utenriks/usa/donald..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2084624" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084250"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084250"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Terje Erikstad</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084250"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Jensen Huang fikk smake egen medisin<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084250"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2073092"]`
  - **HTML:** `<a href="/d2/viestads-jul/sma..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2073092" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-HHSTozOh"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-HHSTozOh"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Avslører historien bak signaturretten<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-HHSTozOh"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>smak</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-HHSTozOh"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:01</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082649"]`
  - **HTML:** `<a href="/magasinet/kommentar..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2082649" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2075991"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2075991"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Jonas R. Kunst, Petter Bae Brandtzæg</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2075991"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Er vi i ferd med å effektivisere bort småprat og samhold på jobben?<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2075991"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>innlegg</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080003"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080003"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Simen Ekern</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080003"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Fem OL-gull. Nå vil han bli president<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080003"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2081699"]`
  - **HTML:** `<a href="/magasinet/musikk/an..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081699" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083742"]`
  - **HTML:** `<a href="/magasinet/marked/wa..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2083742" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084102"]`
  - **HTML:** `<a href="/teknologi/bitcoin/k..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2084102" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084260"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084260"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>DN mener:</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084260"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Selvsagt kan Listhaug bli statsminister<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084260"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>leder</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(12)`
  - **HTML:** `<div class="dn-group" disallowadsbelow="false" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2079384"]`
  - **HTML:** `<a href="/marked/schjodt/bahr..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2079384" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082671"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082671"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Robert Næss</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082671"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Anthropic kan bli det neste Norse<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082671"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kronikk</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2081407"]`
  - **HTML:** `<a href="/arbeidsliv/lonn/ska..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081407" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-2hSUhmY7"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-2hSUhmY7"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->– Julekos på flaske, rett og slett!<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-2hSUhmY7"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>Vin</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-2hSUhmY7"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>00:48</span>`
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

- **Target:** `a[data-id="2-1-1973053"]`
  - **HTML:** `<a href="/d2/dans/ingen-aktiv..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-1973053" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083408"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083408"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Øystein Dørum</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083408"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Koster 716 millioner <!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083408"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>samfunn</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-nlc_181167"]`
  - **HTML:** `<a href="https://direkte.dn.no/nyhetsstudio/#181167" rel="noopener" class="dn-link dn-teaser-card dn-teaser-card-a standard dn-image-auto dn-image-format-auto dn-image-mobile-auto" style="" data-id="2-1-nlc_181167" data_layout="" state="pu…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2075714"]`
  - **HTML:** `<a href="/magasinet/film-og-s..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2075714" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-ahIFETxB"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-ahIFETxB"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b="">Fikk huden full:<br><strong>– Hun har måttet ta permisjon?</strong></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-ahIFETxB"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>03:59</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084499"]`
  - **HTML:** `<a href="/bors/wall-street/us..." class="dn-link dn-teaser-ca..." style="--title-chars-estima..." data-id="2-1-2084499" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[grouptype="Audience Engagement 2"] > .layout-bba.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-bba" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2079961"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2079961"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Sverre Strandhagen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2079961"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Et departement i dyp krise<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2079961"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `dn-video-carousel, .carousel__header`
  - **HTML:** `<div class="carousel__header"> <h2>Korte videoer</h2> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084337"]`
  - **HTML:** `<a href="/luftfart/norse-atla..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2084337" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-CaFrZgjD"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-CaFrZgjD"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Slik «sjokker» du torsken til jule­middagen<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-CaFrZgjD"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>smak</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-CaFrZgjD"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:19</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084480"]`
  - **HTML:** `<a href="/makrookonomi/amerik..." class="dn-link dn-teaser-ca..." style="--title-chars-estima..." data-id="2-1-2084480" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083787"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083787"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Frithjof Jacobsen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083787"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Notatet må være det mest oppsikts­vekkende i hele saken<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083787"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>uten filter</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082933"]`
  - **HTML:** `<a href="/jus/kryptovaluta/be..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2082933" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.highlight`
  - **HTML:** `<a href="https://direkte.dn.n..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-nlc_181168" data_layout="" state="published" body_length="0" headline_font="" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-edition-collection-top > .layout-b.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-b" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(26)`
  - **HTML:** `<div class="dn-group" disallowadsbelow="false" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2067902"]`
  - **HTML:** `<a href="/d2/arkitektur/hva-k..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2067902" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2019231"]`
  - **HTML:** `<a href="/magasinet/lederlive..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2019231" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083108"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083108"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Simen Ekern</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083108"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Mette Frederiksen visste godt hva hun sa<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083108"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-hOb74sbo"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-hOb74sbo"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Dette er Norges aller rikeste gjennom de siste 18 årene<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-hOb74sbo"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>finans</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-hOb74sbo"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:20</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-E5xG1AsC"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-E5xG1AsC"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b="">Vance ser på Huang-benådning som unødvendig: <br>– Ikke sett noen bevis</h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-E5xG1AsC"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>finans</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-E5xG1AsC"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:57</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-lW0EnPWg"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-lW0EnPWg"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->– Fuck Christian Mikkelsen!<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-lW0EnPWg"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>02:22</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.readmore > span`
  - **HTML:** `<span>Les mer</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#sub-footer, .sticky-footer__content`
  - **HTML:** `<div data-v-5230a9a6="" class="sticky-footer__content">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#onetrust-banner-sdk`
  - **HTML:** `<div id="onetrust-banner-sdk" class="otCenterRounded otRelFont ot-iab-2 default ot-bnr-w-logo vertical-align-content ot-fade-in" tabindex="0" aria-label="Dine valg for cookies" aria-describedby="onetrust-policy-text">`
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

