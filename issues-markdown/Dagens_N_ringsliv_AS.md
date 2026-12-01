# WCAG Violations Report for Dagens Næringsliv AS

**Timestamp:** 2026-12-01T14:41:51.317Z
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
- **Count:** 50

#### Affected Elements:

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(1) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">1,15% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(2) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">4,00% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082202"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>luftfart</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.breaking > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082298"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>teknologi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081989"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>eiendom</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-0aBYU3jP"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2080034"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081506"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>makroøkonomi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `article[data-teaser_type="cpp-article-custom"] > .meta > span`
  - **HTML:** `<span>Investor</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2077623"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081823"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>utenriks</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082001"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>eiendom</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081869"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081939"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>handel</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-Q7laLBds"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>utenriks</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2077914"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2077914"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>portrettet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2076070"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>privatøkonomi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081860"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082035"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081351"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>eiendom</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(3) > article > .kicker > span`
  - **HTML:** `<span>WATERCIRCLES NORGE AS</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(4) > article > .kicker > span`
  - **HTML:** `<span>Vygruppen AS</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(5) > article > .kicker > span`
  - **HTML:** `<span>Curida AS</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(6) > article > .kicker > span`
  - **HTML:** `<span>Aker Solutions</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081375"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081865"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-AXddyuo0"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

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

- **Target:** `.dn-image-format-3x2 > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-image-format-3x2 > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081557"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>politikk</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081934"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>Finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081868"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081829"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>dn ekspress</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081819"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>utenriks</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2080170"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>eiendom</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2074492"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2074492"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>mitt kjøretøy</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081439"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2078277"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2078277"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>biltest</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075980"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075980"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>restaurantguiden</span>`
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
- **Count:** 85

#### Affected Elements:

- **Target:** `a[href$="investor"][data-v-a56f3944=""] > span[data-v-a56f3944=""]`
  - **HTML:** `<span data-v-a56f3944="">Investor</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(1) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">Oslo Børs</span><span data-v-a56f3944="" class="item-value">2&nbsp;108,69</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(1) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">1,15% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(2) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">Oljepris</span><span data-v-a56f3944="" class="item-value">94,16</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-a56f3944=""]:nth-child(2) > .item-difference-holder-increased.item-difference-holder[data-v-a56f3944=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage investor-bar__item-difference-increased">4,00% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-a56f3944=""]:nth-child(3) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">USD</span><span data-v-a56f3944="" class="item-value">9,81</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-a56f3944=""]:nth-child(3) > .item-difference-holder-decreased.item-difference-holder[data-v-a56f3944=""] > .item-difference-decreased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage item-difference-decreased">−0,18% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-a56f3944=""]:nth-child(4) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">SEK</span><span data-v-a56f3944="" class="item-value">95,44</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-a56f3944=""]:nth-child(4) > .item-difference-holder-decreased.item-difference-holder[data-v-a56f3944=""] > .item-difference-decreased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage item-difference-decreased">−0,02% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-a56f3944=""]:nth-child(5) > .item-holder[data-v-a56f3944=""]`
  - **HTML:** `<div data-v-a56f3944="" class="item-holder"><span data-v-a56f3944="" class="item-name">EUR</span><span data-v-a56f3944="" class="item-value">10,69</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-a56f3944=""]:nth-child(5) > .item-difference-holder-decreased.item-difference-holder[data-v-a56f3944=""] > .item-difference-decreased.item-difference.item-percentage`
  - **HTML:** `<span data-v-a56f3944="" class="item-difference item-percentage item-difference-decreased">−0,16% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(2)`
  - **HTML:** `<div class="dn-group" disallowadsbelow="false" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-0aBYU3jP"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-0aBYU3jP"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Gå av som 62-åring? Så mye må du spare<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-0aBYU3jP"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>finans</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-0aBYU3jP"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:45</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082115"]`
  - **HTML:** `<a href="/jus/norwegian/konku..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2082115" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080034"]`
  - **HTML:** `<a href="/marked/utbytte/fri-..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2080034" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2081506"]`
  - **HTML:** `<a href="/makrookonomi/rente/..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081506" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-nlc_181029"]`
  - **HTML:** `<a href="https://www.dn.no/in..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-nlc_181029" data_layout="" state="published" body_length="0" headline_font="" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2077963"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2077963"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Anita Hoemsnes</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2077963"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->400 milliarder pensjons­kroner er satt «fri» etter 15 år<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2077963"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-edition-collection-top > .layout-b.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-b" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[disallowadsbelow="true"]`
  - **HTML:** `<div class="dn-group" disallowadsbelow="true" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2081823"]`
  - **HTML:** `<a href="/utenriks/kunstig-in..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081823" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082179"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082179"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Hans Andreas Limi</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082179"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->11 milliarder er mer enn ni<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082179"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>politikk</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082001"]`
  - **HTML:** `<a href="/eiendom/boligprisen..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2082001" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(8) > .layout-b.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-b" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2081939"]`
  - **HTML:** `<a href="/handel/nye-biler/te..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081939" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-Q7laLBds"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-Q7laLBds"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Lukket høring tirsdag: – Gjør alt de kan for å dekke over denne skandalen<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-Q7laLBds"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>utenriks</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-Q7laLBds"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>02:13</span>`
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

- **Target:** `.layout-bba.dn-grid.dn-grid-layout:nth-child(14)`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-bba" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `dn-video-carousel, .carousel__header`
  - **HTML:** `<div class="carousel__header"> <h2>Korte videoer</h2> </div>`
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

- **Target:** `a[data-id="2-1-2081375"]`
  - **HTML:** `<a href="/marked/arv/oslo-tin..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081375" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2081865"]`
  - **HTML:** `<a href="/bors/aker/nscale/ft..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081865" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-AXddyuo0"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-AXddyuo0"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Kjøpte gullmynt for 5000 kroner: – Oi, den er liten!<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-AXddyuo0"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>finans</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-AXddyuo0"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:55</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2077251"]`
  - **HTML:** `<a href="/smak/test/test-av-p..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2077251" data_layout="" state="published" body_length="0" headline_font="" life_span="5" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080755"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080755"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Frithjof Jacobsen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080755"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b="">Måtte lese tre ganger før <br>jeg trodde mine egne øyne</h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080755"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>uten filter</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2067902"]`
  - **HTML:** `<a href="/d2/arkitektur/hva-k..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2067902" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-a`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-a" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-abb.dn-grid.dn-grid-layout:nth-child(20)`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-abb" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-bba.dn-grid.dn-grid-layout:nth-child(21)`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-bba" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2074492"]`
  - **HTML:** `<a href="/d2/mitt-kjoretoy/bi..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2074492" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080925"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080925"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>J. H. Matlary</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080925"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Trump er på Russlands side<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2080925"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kronikk</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2081439"]`
  - **HTML:** `<a href="/bors/nordic-semicon..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081439" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[grouptype="Audience Engagement 3"] > .layout-abb.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-abb" data-list="">`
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

- **Target:** `article[data-teaser_type="cpp-video-common"] > .kicker`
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

