# WCAG Violations Report for Stormberg AS

**Timestamp:** 2026-12-28T12:27:04.919Z
**URL:** [https://www.stormberg.com/no](https://www.stormberg.com/no)
**Total Violations:** 7

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.c2.c3.c4:nth-child(1)`
  - **HTML:** `<div aria-selected="true" class="bz ai ah c0 c1 c2 c3 t x c4 c5 c6 bi">Privat</div>`
  - **Failure summary:** Fix all of the following: ARIA attribute is not allowed: aria-selected="true"

- **Target:** `.c2.c3.c4:nth-child(2)`
  - **HTML:** `<div aria-selected="false" class="bz ai ah c0 c1 c2 c3 t x c4 c5 c6 ab">Bedrift</div>`
  - **Failure summary:** Fix all of the following: ARIA attribute is not allowed: aria-selected="false"


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 36

#### Affected Elements:

- **Target:** `#menu-no\/salg`
  - **HTML:** `<a aria-label="SALG" tabindex="0" id="menu-no/salg" aria-expanded="false" class="fu ao b ai g0 fq g1 ..." data-scope-link="true" href="/no/salg" style="color: rgb(255, 1, 1...">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0199, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `.h4.am[href$="romjulskupp"]`
  - **HTML:** `<a class="a4 a5 am an h4 ap" data-scope-link="true" href="/no/kampanje/romjulskupp">ROMJULSKUPP! Sjekk produktene HER! 🎄💫</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Nordlia thermo vinterjakke"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">64%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Nordlia thermo vinterjakke"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">899,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Nordlia thermo vinterparkas"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">70%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Nordlia thermo vinterparkas"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">899,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(3) > .ic.id[aria-label="Bris lettvekts turbukse"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">72%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(3) > .ic.id[aria-label="Bris lettvekts turbukse"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">199,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Nordvik ull tøffel"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">50%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Nordvik ull tøffel"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">199,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(5) > .ic.id[aria-label="Bris lettvekts turbukse"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">72%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(5) > .ic.id[aria-label="Bris lettvekts turbukse"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">199,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Frogn vanntett boot"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">40%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Frogn vanntett boot"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">299,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">60%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">399,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Grefsen vanntett vinterstøvel"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Grefsen vanntett vinterstøvel"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">499,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Snøfonn høy fôret boots"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Snøfonn høy fôret boots"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">399,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(5) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(5) > .ic.id.ie > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">699,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Fjellblikk kikkert 8x21"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Fjellblikk kikkert 8x21"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">149,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(7) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(7) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">199,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(7) > .i9.bl.bj > .ia.ib > li:nth-child(3) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(7) > .i9.bl.bj > .ia.ib > li:nth-child(3) > .ic.id.ie > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">1 299,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(7) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(7) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">799,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Frostgrep vanntett piggsko"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Frostgrep vanntett piggsko"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">699,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(1) > .ic.id[aria-label="Myken flanell pysjbukse"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">LAVPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(3) > .ic.id[aria-label="Myken flanell pysjbukse"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">LAVPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(8) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">LAVPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(8) > .i9.bl.bj > .ia.ib > li:nth-child(5) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">LAVPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1


### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `div:nth-child(5) > h4`
  - **HTML:** `<h4 class="i1 de f9"></h4>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 11

#### Affected Elements:

- **Target:** `div:nth-child(1) > .aq.am.an > .au.as[width="11"]`
  - **HTML:** `<img width="11" class="ar as at au" src="/contentassets/7a69847315af4a2a9490bb7184004777/mediamodifier-design.svg?ref=21C3EEBBD2">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `div:nth-child(2) > .aq.am.an > .au.as[width="11"]`
  - **HTML:** `<img width="11" class="ar as at au" src="/contentassets/7a69847315af4a2a9490bb7184004777/mediamodifier-design.svg?ref=21C3EEBBD2">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `div:nth-child(3) > .aq.am.an > .au.as[width="11"]`
  - **HTML:** `<img width="11" class="ar as at au" src="/contentassets/7a69847315af4a2a9490bb7184004777/mediamodifier-design.svg?ref=21C3EEBBD2">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.hs > .hx.hw.au`
  - **HTML:** `<img src="/globalassets/2026/forside/vintersalg/1400x500-vintersalg-3.jpg?ref=CACC46F157" class="ar as at au y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.a6[href$="romjulskupp"][data-scope-link="true"] > .js.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.jr.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .js.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.jr.be.fm:nth-child(3) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .js.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.jr.be.fm:nth-child(4) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .js.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.jt.be.fm:nth-child(1) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .js.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.jt.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .js.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="tilbehor"] > .js.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 21

#### Affected Elements:

- **Target:** `button[title="Tom handlekurv"]`
  - **HTML:** `<button title="Tom handlekurv" data-test-id="minicart-button" tabindex="0" aria-expanded="false" aria-label="Kundvagn" type="button" class="f h i k l m n s t u v w co bz ai ah cp c8 c9 af ay cq cr cs ct cu cv cw cx cy cz d0 d1 d2 d3 d4 d5 …`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Nordlia thermo vinterjakke"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Nordlia thermo vinterjakke" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/herre/jakker/vinterjakker/nordlia-thermo-vinterjakke-11640890001…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Nordlia thermo vinterparkas"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Nordlia thermo vinterparkas" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/jakker/parkas/nordlia-thermo-vinterparkas-11641390001">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `li:nth-child(3) > .ic.id[aria-label="Bris lettvekts turbukse"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Bris lettvekts turbukse" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/bukser/turbukser/bris-lettvekts-turbukse-11561190093">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Nordvik ull tøffel"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Nordvik ull tøffel" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/sko/tofler/nordvik-ull-toffel-11435280036">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `li:nth-child(5) > .ic.id[aria-label="Bris lettvekts turbukse"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Bris lettvekts turbukse" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/bukser/turbukser/bris-lettvekts-turbukse-11561165252">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Frogn vanntett boot"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Frogn vanntett boot" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/sko/vintersko/frogn-vanntett-boot-11421385030">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Vinterpote vanntett ullfôret vintersko barn/junior" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/sko/vintersko/vinterpote-vanntett-ullfor…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Grefsen vanntett vinterstøvel"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Grefsen vanntett vinterstøvel" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/sko/vintersko/grefsen-vanntett-vinterstovel-11421270061">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Snøfonn høy fôret boots"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Snøfonn høy fôret boots" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/sko/vintersko/snofonn-hoy-foret-boots-11656090001">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(5) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Isdalen høy ullfôret softshell piggsko" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/sko/piggsko/isdalen-hoy-ullforet-softshell-pigg…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Fjellblikk kikkert 8x21"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Fjellblikk kikkert 8x21" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/turutstyr/tilbehor/fjellblikk-kikkert-8x21-11667390001">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(7) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Solrenna Vanntett Powerbank m/solcellepanel 8000mAh" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/turutstyr/tilbehor/solrenna-vanntett-po…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(7) > .i9.bl.bj > .ia.ib > li:nth-child(3) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Nordlia vinterdress m/ korte ben" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/kjeledresser/nordlia-vinterdress-m-korte-ben-11659990…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(7) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Nordlia thermo salopette selebukse" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/herre/bukser/selebukser/nordlia-thermo-salopette-selebuk…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Frostgrep vanntett piggsko"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Frostgrep vanntett piggsko" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/sko/piggsko/frostgrep-vanntett-piggsko-11660490001">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `li:nth-child(1) > .ic.id[aria-label="Myken flanell pysjbukse"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Myken flanell pysjbukse" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/bukser/fritidsbukser/myken-flanell-pysjbukse-11547265555">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Båtsfjord regnkåpe"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Båtsfjord regnkåpe" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/jakker/regnjakker/batsfjord-regnkape-11312470277">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `li:nth-child(3) > .ic.id[aria-label="Myken flanell pysjbukse"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Myken flanell pysjbukse" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/bukser/fritidsbukser/myken-flanell-pysjbukse-11547270406">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(8) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Hoppespor 2-lags strikket lue barn 1-7" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/barn/ullklar/hoppespor-2-lags-strikket-lue-barn-1-7-…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(8) > .i9.bl.bj > .ia.ib > li:nth-child(5) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Hoppespor 2-lags strikket pannebånd barn 1-7" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/barn/hodeplagg/hoppespor-2-lags-strikket-panne…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 8

#### Affected Elements:

- **Target:** `a[href$="vintersalg"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/vintersalg"><div class="di e3 hr hs ay ht hu"><img src="/globalassets/2026/forside/vintersalg/1400x500-vintersalg-3.jpg?ref=CACC46F157" class="ar as at au y bv hv hw hx"></div><…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.a6[href$="romjulskupp"][data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/romjulskupp"><div class="di e3 hr js ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.jr.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/ukens-deals/fleece"><div class="di e3 hr js ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.jr.be.fm:nth-child(3) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/ukens-deals/ullundertoy"><div class="di e3 hr js ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.jr.be.fm:nth-child(4) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/ukens-deals/jakker"><div class="di e3 hr js ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.jt.be.fm:nth-child(1) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/ukens-deals/sko/vintersko"><div class="di e3 hr js ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.jt.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/ukens-deals/vinterbukser"><div class="di e3 hr js ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[href$="tilbehor"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/tilbehor"><div class="di e3 hr js ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `.ae`
  - **HTML:** `<div class="x ab b ac ae af ag ah ai aj ak al">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.gy`
  - **HTML:** `<div class="gy gz"><div><div class="di h0 h1"><div class="bj bk bl h2 da e0 e1 dc dd de bh f9 b h3 ah"><div><div><a class="a4 a5 am an h4 ap" data-scope-link="true" href="/no/kampanje/romjulskupp">ROMJULSKUPP! Sjekk produktene HER! 🎄💫</a…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.h9`
  - **HTML:** `<div class="h9 b di bv ha at c9">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#onetrust-banner-sdk`
  - **HTML:** `<div id="onetrust-banner-sdk" class="otFloatingRoundedCorner ot-bottom-left vertical-align-content ot-buttons-fw ot-fade-in" tabindex="0" aria-label="<div><br></div>Dine data, ditt valg. " aria-describedby="onetrust-policy-text">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

