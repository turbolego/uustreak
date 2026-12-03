# WCAG Violations Report for Dagens Næringsliv AS

**Timestamp:** 2026-12-03T00:22:21.632Z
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
- **Count:** 48

#### Affected Elements:

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(1) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">1,36% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(2) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">1,18% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(3) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">0,04% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2076025"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>gasellene</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2083258"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>utenriks</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2065709"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2065709"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>klokketro</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082290"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>politikk</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2078631"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2078631"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>mine penger</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082925"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>politikk</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082984"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081631"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>gasellene</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2083059"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-2hSUhmY7"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>Vin</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081494"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>jus</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081318"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-hOb74sbo"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2080034"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081506"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>makroøkonomi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(3) > article > .kicker > span`
  - **HTML:** `<span>Advokatforeningen</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(4) > article > .kicker > span`
  - **HTML:** `<span>NTNU</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(5) > article > .kicker > span`
  - **HTML:** `<span>NTNU</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(6) > article > .kicker > span`
  - **HTML:** `<span>Nor Tekstil AS</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(7) > article > .kicker > span`
  - **HTML:** `<span>Nor Tekstil AS</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082969"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>politikk</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082917"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>energi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `article[data-teaser_type="cpp-article-custom"] > .meta > span`
  - **HTML:** `<span>Skattelistene</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2077251"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2077251"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>test</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2067902"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2067902"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>arkitektur</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2076070"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>privatøkonomi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082641"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082884"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>eiendom</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081407"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>arbeidsliv</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082494"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082460"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082511"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082600"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2078277"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2078277"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>biltest</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2076479"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2076479"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2077914"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2077914"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>portrettet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-4qWQLr6S"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-YVWJntEY"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>motor</span>`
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
- **Count:** 98

#### Affected Elements:

- **Target:** `a[href$="investor"][data-v-a56f3944=""] > span[data-v-a56f3944=""]`
  - **HTML:** `<span data-v-a56f3944="">Investor</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(1) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">Oslo Børs</span><span data-v-a56f3944="" class="item-value">2&nbsp;135,26</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(1) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">1,36% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(2) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">Oljepris</span><span data-v-a56f3944="" class="item-value">95,70</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(2) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">1,18% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(3) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">USD</span><span data-v-a56f3944="" class="item-value">9,82</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(3) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">0,04% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-a56f3944=""]:nth-child(4) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">SEK</span><span data-v-a56f3944="" class="item-value">95,07</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-a56f3944=""]:nth-child(4) > .item-difference-holder-decreased.item-difference-holder[data-v-a56f3944=""] > .item-difference-decreased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage item-difference-decreased">−0,05% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-a56f3944=""]:nth-child(5) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">EUR</span><span data-v-a56f3944="" class="item-value">10,64</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-a56f3944=""]:nth-child(5) > .item-difference-holder-decreased.item-difference-holder[data-v-a56f3944=""] > .item-difference-decreased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage item-difference-decreased">−0,09% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2076025"]`
  - **HTML:** `<a href="/gasellene/kosmetikk..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2076025" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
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

- **Target:** `a[data-id="2-1-2083258"]`
  - **HTML:** `<a href="/utenriks/usa/nvidia..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2083258" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(2) > .layout-b.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-b" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-a`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-a" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-v8P7NAyF"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-v8P7NAyF"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Disse under 35 tjener mest<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-v8P7NAyF"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:33</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2078631"]`
  - **HTML:** `<a href="/d2/mine-penger/peng..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2078631" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082925"]`
  - **HTML:** `<a href="/politikk/kilder-til..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2082925" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(5) > .layout-b.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-b" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2081631"]`
  - **HTML:** `<a href="/gasellene/dn-gasell..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081631" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082729"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082729"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>DN mener:</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082729"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Var ikke i tvil om hvor folk burde putte sparepengene<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082729"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>leder</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-39L7bCqc"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-39L7bCqc"] > article[data-teaser_type="cpp-video-common"] > .kicker`
  - **HTML:** `<div class="kicker"><!--[--><!----><span>Warren Buffet 1930-2026:</span><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-39L7bCqc"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Her er rådene han ga om selve livet<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-39L7bCqc"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>finans</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-39L7bCqc"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>02:28</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-edition-collection-top > .layout-b.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-b" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083059"]`
  - **HTML:** `<a href="/bors/wall-street/us..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2083059" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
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

- **Target:** `a[data-id="2-1-2081494"]`
  - **HTML:** `<a href="/jus/okokrim/filmpro..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081494" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2081318"]`
  - **HTML:** `<a href="/marked/kristoffer-d..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081318" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082949"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082949"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Thor Chr. Jensen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082949"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Han hadde tidenes mest eventyrlige mulighet – men lot den gå<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082949"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>børskommentar</span><!----><!----><!--]--></div>`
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

- **Target:** `.inverted[allowads="false"][disallowadsbelow="false"] > .dn-group-header`
  - **HTML:** `<div class="dn-group-header"><!--[--><h3 class="dn-headline--subhead header" data-v-95b1487b=""><!--[--><!----> Warren Buffet 1930-2026<!--]--></h3><!--]--><!----></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.opinion-font > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.opinion-font > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Kjetil Wiedswang</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.opinion-font > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Finanstrollmannen som brydde seg om de andre 99 prosentene<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.opinion-font > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>nekrolog</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[grouptype="Audience Engagement 1"] > .layout-abb.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-abb" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-3cuz93p6"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-3cuz93p6"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b="">Anonymt hus fikk karakter: <br>– Pirret litt i magen</h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-3cuz93p6"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:36</span>`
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

- **Target:** `.dn-edition-collection-top > .layout-bb.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-bb" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[disallowadsbelow="true"]`
  - **HTML:** `<div class="dn-group brand-secondary" disallowadsbelow="true" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `dn-video-carousel, .carousel__header`
  - **HTML:** `<div class="carousel__header"> <h2>Korte videoer</h2> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[grouptype="Audience Engagement 2"]`
  - **HTML:** `<div class="dn-group" grouptype="Audience Engagement 2" disallowadsbelow="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082641"]`
  - **HTML:** `<a href="/marked/warren-buffe..." class="dn-link dn-teaser-ca..." style="--title-chars-estima..." data-id="2-1-2082641" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2078282"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2078282"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>H. Jankensgård, L. Oxelheim</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2078282"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Bjellesauene får rabatten – de lojale tar regningen<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2078282"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>innlegg</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082884"]`
  - **HTML:** `<a href="/eiendom/eiendomsmar..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2082884" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(23)`
  - **HTML:** `<div class="dn-group" disallowadsbelow="false" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.brand-secondary[allowads="false"][disallowadsbelow="false"]`
  - **HTML:** `<div class="dn-group brand-secondary" disallowadsbelow="false" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082511"]`
  - **HTML:** `<a href="/bors/jensen-huang/n..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2082511" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082600"]`
  - **HTML:** `<a href="/bors/oslo-bors/equi..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2082600" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2079961"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2079961"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Sverre Strandhagen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2079961"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Han styrer et departement i dyp krise<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2079961"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[grouptype="Audience Engagement 3"] > .layout-bba.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-bba" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-4qWQLr6S"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-4qWQLr6S"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b="">Årets store test av pinnekjøtt: <br>– Dette har jeg sinnssykt tro på</h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-4qWQLr6S"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>smak</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-4qWQLr6S"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:31</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-YVWJntEY"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-YVWJntEY"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b="">Tesla Roadster-lansering med «en liten klype salt»:<br><strong>– Spinnville tall</strong></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-YVWJntEY"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>motor</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-YVWJntEY"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:48</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-XpexZW35"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-XpexZW35"] > article[data-teaser_type="cpp-video-common"] > .kicker`
  - **HTML:** `<div class="kicker"><!--[--><!----><span>Bil med Embret:</span><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-XpexZW35"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->– Hvor mye spoiler er for mye spoiler?<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-XpexZW35"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>motor</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-XpexZW35"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>00:55</span>`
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

