# WCAG Violations Report for Kid Interiør AS

**Timestamp:** 2026-12-28T09:05:45.647Z
**URL:** [https://www.kid.no/](https://www.kid.no/)
**Total Violations:** 10

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.bo > div > .be.br.bm > .c0.c3.c2`
  - **HTML:** `<span class="b bj bk b5 c0 c1 c2 c3">Klikk &amp; Hent på 2 timer i alle våre butikker | Bytt i alle våre butikker</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.66 (foreground color: #9c3d45, background color: #7e030d, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1


### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `.br.ct[href$="jul"] > .b7.c.bj > .fl.fo.fk:nth-child(1)`
  - **HTML:** `<h2 class="b ee fj b7 bb cq fk fl fm fn fo fp c2 bi b5"></h2>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…

- **Target:** `.kv > .aq > .hq:nth-child(2)`
  - **HTML:** `<h2 class="da hx c2 hy k3 k4 bb cq hq"></h2>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `div:nth-child(1) > h4`
  - **HTML:** `<h4 class="o0 fq le">Følg oss</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 2

#### Affected Elements:

- **Target:** `div:nth-child(3) > .ez.f0.f2 > .f6.b6.b7 > .f6.gu.gr > div > div > .ci.ch.eu > .gu.gs.gt > .gy.gz.h1`
  - **HTML:** `<img class="eu gv e ev co gw gx gy gz h0 h1">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.m5:nth-child(3) > .m6.ky.kz > .bs > div > div > .ci.ch.eu > .jo.gs.gt > .gy.gz.h1`
  - **HTML:** `<img class="eu gv e ev co gw gx gy gz h0 h1">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 8

#### Affected Elements:

- **Target:** `img[alt="Fyll julestrømpa!"]`
  - **HTML:** `<img alt="Fyll julestrømpa!" class="eu gv gw gx co ev eb cf cg ep">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Kranser og girlander"]`
  - **HTML:** `<img alt="Kranser og girlander" class="eu gv gw gx co ev eb cf cg ep">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="A little gingerbread magic"]`
  - **HTML:** `<img alt="A little gingerbread magic" class="eu gv gw gx co ev eb cf cg ep">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Oh, what fun!"]`
  - **HTML:** `<img alt="Oh, what fun!" class="eu gv gw gx co ev eb cf cg ep">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Beary Christmas"]`
  - **HTML:** `<img alt="Beary Christmas" class="eu gv gw gx co ev eb cf cg ep">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Sløyfer"]`
  - **HTML:** `<img alt="Sløyfer" class="eu gv gw gx co ev eb cf cg ep">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Juleflanell"]`
  - **HTML:** `<img alt="Juleflanell" class="eu gv gw gx co ev eb cf cg ep">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Pynteputer"]`
  - **HTML:** `<img alt="Pynteputer" class="eu gv gw gx co ev eb cf cg ep">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `button[title="Handlekurven er tom"]`
  - **HTML:** `<button title="Handlekurven er tom" aria-label="Handlekurven er tom" aria-expanded="false" data-test-id="minicart-button" type="button" class="da db dc dd de af ag ah ai ac ae df c4 dg dh di dj dk dl bu bv b bj co d6 d7 dt e7 bt bs cu cv d…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Source:** Embedded code from Cookie Information
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#coiOverlay`
  - **HTML:** `<div id="coiOverlay" class="coi-banner-properties" role="banner" data-testid="coi-banner__overlay" aria-hidden="false" style="display: flex;">`
  - **Failure summary:** Fix any of the following: Document has more than one banner landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `#coiOverlay`
  - **HTML:** `<div id="coiOverlay" class="coi-banner-properties" role="banner" data-testid="coi-banner__overlay" aria-hidden="false" style="display: flex;">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

- **Target:** `div:nth-child(2) > .h2.h3.h4 > .h8.h9.ha > .al > .b[role="region"][aria-roledescription="carousel"]`
  - **HTML:** `<div role="region" aria-roledescription="carousel" class="b" style="transform: translate3d(0px, 0px, 0px);">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 5

#### Affected Elements:

- **Target:** `.jp.ds[href$="senger"]`
  - **HTML:** `<a class="bt cs c5 ct bu bv bw bx by bz ds e jp" data-scope-link="true" href="/mobler/senger"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.f7.f8[href$="senger"]`
  - **HTML:** `<a class="bt cs c5 ct bu bv bw bx by bz e f9 f7 f f8" data-scope-link="true" href="/mobler/senger"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.m5:nth-child(1) > .bs > .m7.m8.m9 > .f9.f.ct`
  - **HTML:** `<a class="bt cs c5 ct bu bv bw bx by bz e co ev f f9 gp" data-scope-link="true" href="/inspirasjon/jul/julekveld-med-tone-damli/julekveld-med-tone-damli-produkter"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.me > .f9.f.ct`
  - **HTML:** `<a class="bt cs c5 ct bu bv bw bx by bz e co ev f f9 gp" data-scope-link="true" href="/live-shopping/camilla-pihl-julefavoritter"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.m5:nth-child(3) > .bs > .m7.m8.m9 > .f9.f.ct`
  - **HTML:** `<a class="bt cs c5 ct bu bv bw bx by bz e co ev f f9 gp" data-scope-link="true" href="/inspirasjon/kolleksjoner/tone-kroken/tone-krokens-julefavoritter-2026"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `#skip-to-main-content`
  - **HTML:** `<a id="skip-to-main-content" href="#content-container" class="e f g h i j k l m n o p q r s t u v w x y z a0 a1 a2 a3">Gå til innholdet</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bc.bd.b9`
  - **HTML:** `<div class="b b6 b7 b8 b9 ba bb bc bd">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tf-header-slider`
  - **HTML:** `<h2 class="tf-header-slider">Dette sier våre kunder</h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.tf-sidebar`
  - **HTML:** `<div class="tf-sidebar slider">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

