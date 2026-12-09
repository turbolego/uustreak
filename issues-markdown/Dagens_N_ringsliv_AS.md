# WCAG Violations Report for Dagens Næringsliv AS

**Timestamp:** 2026-12-09T14:28:07.775Z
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
- **Count:** 45

#### Affected Elements:

- **Target:** `.item-increased.item[data-v-b0b2eacd=""]:nth-child(1) > .item-difference-holder-increased.item-difference-holder[data-v-b0b2eacd=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-b0b2eacd="" class="item-difference item-percentage investor-bar__item-difference-increased">0,29% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.item-increased.item[data-v-b0b2eacd=""]:nth-child(2) > .item-difference-holder-increased.item-difference-holder[data-v-b0b2eacd=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-b0b2eacd="" class="item-difference item-percentage investor-bar__item-difference-increased">0,25% </span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.01 (foreground color: #ffffff, background color: #2a8e76, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2086303"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>eiendom</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2086159"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-69K5sCBc"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>motor</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2086279"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `article[data-teaser_type="cpp-article-custom"] > .meta > span`
  - **HTML:** `<span>Nyhetsstudio</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2085718"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.podcast > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finansredaksjonen</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2082341"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-NPJRcgu2"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>politikk</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2086287"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>teknologi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2086105"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>dn ekspress</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2086156"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075319"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075319"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>reportasje</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081978"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081978"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>stilkoden</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2086096"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>utenriks</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2086129"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>energi</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2079386"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2079386"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>mine penger</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(3) > article > .kicker > span`
  - **HTML:** `<span>Pareto Asset Management AS</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(4) > article > .kicker > span`
  - **HTML:** `<span>Bane NOR SF</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(5) > article > .kicker > span`
  - **HTML:** `<span>Talkmore</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(6) > article > .kicker > span`
  - **HTML:** `<span>Raadgiverhuset AS</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.dn-job-item[target="_blank"][rel="noopener"]:nth-child(7) > article > .kicker > span`
  - **HTML:** `<span>Arval AS</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #879cc1, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2084909"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-ofXahDF0"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2083083"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>jus</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2080423"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Helg</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2080423"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>portrettet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075632"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2075632"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>friluftsliv</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2085781"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>finans</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2086059"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>motor</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-qexav5Qj"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>jus</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2084306"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>børs</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2085000"] > article[data-teaser_type="cpp-article-dn"] > .meta > span`
  - **HTML:** `<span>jus</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-t5hlcLXH"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>utenriks</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081290"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>Smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2081290"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>restaurantguiden</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.28 (foreground color: #5b729b, background color: #edf1f8, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2030149"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(1)`
  - **HTML:** `<span>D2</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="2-1-2030149"] > article[data-teaser_type="cpp-article-dn"] > .meta > span:nth-child(2)`
  - **HTML:** `<span>smak</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.43 (foreground color: #858b94, background color: #ffffff, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[data-id="6-1-LUfLI0E6"] > article[data-teaser_type="cpp-video-common"] > .meta > span`
  - **HTML:** `<span>politikk</span>`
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

- **Target:** `.button[data-v-b0b2eacd=""]:nth-child(3) > a[href$="investor"][data-v-b0b2eacd=""]`
  - **HTML:** `<a href="https://www.dn.no/investor" data-v-b0b2eacd=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 93

#### Affected Elements:

- **Target:** `a[href$="investor"][data-v-b0b2eacd=""] > span[data-v-b0b2eacd=""]`
  - **HTML:** `<span data-v-b0b2eacd="">Investor</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-b0b2eacd=""]:nth-child(1) > .item-holder[data-v-b0b2eacd=""]`
  - **HTML:** `<div data-v-b0b2eacd="" class="item-holder"><span data-v-b0b2eacd="" class="item-name">Oslo Børs</span><span data-v-b0b2eacd="" class="item-value">2&nbsp;146,22</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-b0b2eacd=""]:nth-child(1) > .item-difference-holder-increased.item-difference-holder[data-v-b0b2eacd=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-b0b2eacd="" class="item-difference item-percentage investor-bar__item-difference-increased">0,29% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-b0b2eacd=""]:nth-child(2) > .item-holder[data-v-b0b2eacd=""]`
  - **HTML:** `<div data-v-b0b2eacd="" class="item-holder"><span data-v-b0b2eacd="" class="item-name">Oljepris</span><span data-v-b0b2eacd="" class="item-value">90,86</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-increased.item[data-v-b0b2eacd=""]:nth-child(2) > .item-difference-holder-increased.item-difference-holder[data-v-b0b2eacd=""] > .investor-bar__item-difference-increased.item-difference.item-percentage`
  - **HTML:** `<span data-v-b0b2eacd="" class="item-difference item-percentage investor-bar__item-difference-increased">0,25% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-b0b2eacd=""]:nth-child(3) > .item-holder[data-v-b0b2eacd=""]`
  - **HTML:** `<div data-v-b0b2eacd="" class="item-holder"><span data-v-b0b2eacd="" class="item-name">USD</span><span data-v-b0b2eacd="" class="item-value">9,84</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-b0b2eacd=""]:nth-child(3) > .item-difference-holder-decreased.item-difference-holder[data-v-b0b2eacd=""] > .item-difference-decreased.item-difference.item-percentage`
  - **HTML:** `<span data-v-b0b2eacd="" class="item-difference item-percentage item-difference-decreased">−0,24% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-b0b2eacd=""]:nth-child(4) > .item-holder[data-v-b0b2eacd=""]`
  - **HTML:** `<div data-v-b0b2eacd="" class="item-holder"><span data-v-b0b2eacd="" class="item-name">SEK</span><span data-v-b0b2eacd="" class="item-value">95,17</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-b0b2eacd=""]:nth-child(4) > .item-difference-holder-decreased.item-difference-holder[data-v-b0b2eacd=""] > .item-difference-decreased.item-difference.item-percentage`
  - **HTML:** `<span data-v-b0b2eacd="" class="item-difference item-percentage item-difference-decreased">−0,08% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-b0b2eacd=""]:nth-child(5) > .item-holder[data-v-b0b2eacd=""]`
  - **HTML:** `<div data-v-b0b2eacd="" class="item-holder"><span data-v-b0b2eacd="" class="item-name">EUR</span><span data-v-b0b2eacd="" class="item-value">10,71</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.item-decreased.item[data-v-b0b2eacd=""]:nth-child(5) > .item-difference-holder-decreased.item-difference-holder[data-v-b0b2eacd=""] > .item-difference-decreased.item-difference.item-percentage`
  - **HTML:** `<span data-v-b0b2eacd="" class="item-difference item-percentage item-difference-decreased">−0,05% </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2086303"]`
  - **HTML:** `<a href="/eiendom/eiendom/eie..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2086303" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2086159"]`
  - **HTML:** `<a href="/marked/pwc/revisjon..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2086159" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-69K5sCBc"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-69K5sCBc"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->– Herre Jesus<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-69K5sCBc"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>motor</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-69K5sCBc"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>00:52</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085714"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085714"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Bård Bjerkholt</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085714"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Drømmen gikk i tusen biter<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085714"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[disallowadsbelow="true"]`
  - **HTML:** `<div class="dn-group" disallowadsbelow="true" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(5)`
  - **HTML:** `<div class="dn-group" disallowadsbelow="false" allowads="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2082341"]`
  - **HTML:** `<a href="/bors/dn-investor/sp..." class="dn-link dn-teaser-ca..." style="--title-chars-estima..." data-id="2-1-2082341" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-NPJRcgu2"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-NPJRcgu2"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Setter stopp for presidentvalg-håpet<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-NPJRcgu2"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>politikk</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-NPJRcgu2"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:46</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085601"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085601"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Jonas Kristiansen Nøland, Atle Guttormsen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085601"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->DNVs vindkraft går ikke opp – krever milliarder i subsidier<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085601"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>innlegg</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2086287"]`
  - **HTML:** `<a href="/teknologi/nscale/da..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2086287" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2086105"]`
  - **HTML:** `<a href="/dn-ekspress/sor-kor..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2086105" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085079"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085079"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Sverre Strandhagen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085079"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->CIA-sjefen setter Trump på plass<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085079"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.dn-group[allowads="false"][disallowadsbelow="false"]:nth-child(9) > .layout-b.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-b" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[grouptype="Audience Engagement 1"] > .layout-abb.dn-grid.dn-grid-layout`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-abb" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-poMQ1lcq"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-poMQ1lcq"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b="">Han har over 2800 basehopp.<strong> Toppfart? – 270 km/t</strong></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-poMQ1lcq"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:26</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-bba.dn-grid.dn-grid-layout:nth-child(13)`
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

- **Target:** `a[data-id="2-1-2084909"]`
  - **HTML:** `<a href="/bors/kongsberggrupp..." class="dn-link dn-teaser-ca..." style="--title-chars-estima..." data-id="2-1-2084909" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-ofXahDF0"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-ofXahDF0"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b="">Aksjene Buffett skydde som pesten:<br> – Livsfarlig</h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-ofXahDF0"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>finans</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-ofXahDF0"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>00:47</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-nlc_181294"]`
  - **HTML:** `<a href="https://direkte.dn.no/nyhetsstudio/#181294" rel="noopener" class="dn-link dn-teaser-card dn-teaser-card-b standard dn-image-auto dn-image-format-fill dn-image-mobile-auto" style="" data-id="2-1-nlc_181294" data_layout="" state="pu…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[grouptype="Audience Engagement 2"]`
  - **HTML:** `<div class="dn-group" grouptype="Audience Engagement 2" disallowadsbelow="false">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.layout-abb.dn-grid.dn-grid-layout:nth-child(19)`
  - **HTML:** `<section class="dn-grid dn-grid-layout layout-abb" data-list="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-qexav5Qj"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-qexav5Qj"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Disse røde flaggene går igjen under arveklinsjer<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-qexav5Qj"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>jus</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-qexav5Qj"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:24</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083744"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083744"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Steinar Juel</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083744"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Akrobatiske øvelser i studie om ulikhet<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2083744"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>samfunn</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084306"]`
  - **HTML:** `<a href="/bors/aksjer/audhild..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2084306" data_layout="" state="published" body_length="0" headline_font="" life_span="1" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085000"]`
  - **HTML:** `<a href="/jus/sundal-barna-va..." class="dn-link dn-teaser-ca..." style="--title-chars-estima..." data-id="2-1-2085000" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085509"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085509"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>DN mener:</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085509"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->To milliarder skatte­kroner blir nå brukt på symbol­politikk<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085509"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>leder</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-t5hlcLXH"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-t5hlcLXH"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Truer med å kutte all Ukraina-støtte<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-t5hlcLXH"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>utenriks</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-t5hlcLXH"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>01:26</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2085590"]`
  - **HTML:** `<a href="/politikk/kilder-til..." class="dn-link dn-teaser-ca..." style="" data-id="2-1-2085590" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084514"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084514"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Nora Vie Holm</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084514"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Det blir neppe oppsving i bolig­prisene nå<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084514"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>eiendom</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2081290"]`
  - **HTML:** `<a href="/smak/restaurantguid..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2081290" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084199"] > article[data-teaser_type="cpp-article-dn"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084199"] > article[data-teaser_type="cpp-article-dn"] > .kicker > span:nth-child(2)`
  - **HTML:** `<span>Eva Grinde</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084199"] > article[data-teaser_type="cpp-article-dn"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Som om ikke bullshit-problemet i konsulent­bransjen var stort nok fra før<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2084199"] > article[data-teaser_type="cpp-article-dn"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>kommentar</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="2-1-2030149"]`
  - **HTML:** `<a href="/d2/smak/st-hanshaug..." rel="noopener" class="dn-link dn-teaser-ca..." style="" data-id="2-1-2030149" data_layout="" state="published" body_length="0" headline_font="" life_span="3" data-v-f09df42b="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-LUfLI0E6"] > article[data-teaser_type="cpp-video-common"] > .dn-card_assets`
  - **HTML:** `<div class="dn-card_assets">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `article[data-teaser_type="cpp-video-common"] > .kicker`
  - **HTML:** `<div class="kicker"><!--[--><!----><span>Gjenvunnet tillit etter Signal-flausen:</span><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-LUfLI0E6"] > article[data-teaser_type="cpp-video-common"] > .title.dn-headline--subhead[data-v-95b1487b=""]`
  - **HTML:** `<h3 class="dn-headline--subhead title" data-v-95b1487b=""><!--[-->Her er Trumps nye pressesekretær<!--]--></h3>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-LUfLI0E6"] > article[data-teaser_type="cpp-video-common"] > .meta`
  - **HTML:** `<div class="meta"><!--[--><!----><span>politikk</span><!----><!----><!--]--></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[data-id="6-1-LUfLI0E6"] > article[data-teaser_type="cpp-video-common"] > .badge > span`
  - **HTML:** `<span>02:05</span>`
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

