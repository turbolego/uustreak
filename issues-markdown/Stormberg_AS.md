# WCAG Violations Report for Stormberg AS

**Timestamp:** 2027-01-02T08:52:00.540Z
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
- **Count:** 44

#### Affected Elements:

- **Target:** `#menu-no\/salg`
  - **HTML:** `<a aria-label="SALG" tabindex="0" id="menu-no/salg" aria-expanded="false" class="fu ao b ai g0 fq g1 ..." data-scope-link="true" href="/no/salg" style="color: rgb(255, 1, 1...">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0199, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `.h2.e0.e1 > div > div`
  - **HTML:** `<div>Janaursalget er i gang 🌟 Opptil 50% på store mengder ser du <a class="a4 a5 am an h4 ap" data-scope-link="true" href="/no/kampanje/januarsalg">HER!</a></div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.h4.am[href$="januarsalg"]`
  - **HTML:** `<a class="a4 a5 am an h4 ap" data-scope-link="true" href="/no/kampanje/januarsalg">HER!</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Ute vinterdress m/korte ben"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">25%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Ute vinterdress m/korte ben"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">1 499,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Ute vinterdress"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">25%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Ute vinterdress"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">1 499,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(3) > .ic.id[aria-label="Bris lettvekts turbukse"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">72%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(3) > .ic.id[aria-label="Bris lettvekts turbukse"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">199,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(4) > .ic.id[aria-label="Bris lettvekts turbukse"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">72%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(4) > .ic.id[aria-label="Bris lettvekts turbukse"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">199,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Hafjell vattert jakke"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">70%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Hafjell vattert jakke"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">899,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(1) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(1) > .ic.id.ie > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">399,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Stride kort treningsjakke"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Stride kort treningsjakke"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">399,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Flexible Motion singlet"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Flexible Motion singlet"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">199,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Studio sports-topp"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Studio sports-topp"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">199,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Studio wide bukse"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Studio wide bukse"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">299,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(1) > .ic.id[aria-label="Frogn vanntett boot"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">40%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(1) > .ic.id[aria-label="Frogn vanntett boot"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">299,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Istind piggsko"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">44%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Istind piggsko"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">499,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(5) > .ic.id[aria-label="Frogn vanntett boot"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">40%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(5) > .ic.id[aria-label="Frogn vanntett boot"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">299,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(9) > .i9.bl.bj > .ia.ib > li:nth-child(1) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(9) > .i9.bl.bj > .ia.ib > li:nth-child(1) > .ic.id.ie > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">199,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(9) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(9) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">699,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Kaldnes kort vinterjakke"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Kaldnes kort vinterjakke"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">499,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Kaldnes vinterjakke"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Kaldnes vinterjakke"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">599,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Skarvheim  sherpa fleecejakke"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">INTROPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[aria-label="Skarvheim  sherpa fleecejakke"] > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">599,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(1) > .ic.id[aria-label="Myken flanell pysjbukse"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">LAVPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(10) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">LAVPRIS</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(10) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie > .ih.bc.bd > .io.im.y > .gz.iu.it`
  - **HTML:** `<div class="ip bc bd aj ak ac iq ir is bf ey it gz iu">50%</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #ff0099, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `div:nth-child(10) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie > .c0.c1.hz > div > .h3 > .j9.i0.bd`
  - **HTML:** `<span class="j9 i0 bd">149,-</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.67 (foreground color: #ff0099, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `li:nth-child(5) > .ic.id[aria-label="Myken flanell pysjbukse"] > .ih.bc.bd > .io.im.y > .gz.iu.it`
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
- **Count:** 12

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

- **Target:** `.a6[href$="januarsalg"][data-scope-link="true"] > .hs.ht.hu > .hx.hw.au`
  - **HTML:** `<img src="/globalassets/2027/forside/januarsalg/1400x500-januarsalg-forside-nye-produkter.jpg?ref=05F50C6B39&amp;w=1920&amp;scale=both" class="ar as at au y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.hs.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="romjulskupp"] > .jv.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.ju.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .jv.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.ju.be.fm:nth-child(3) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .jv.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.ju.be.fm:nth-child(4) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .jv.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="prisras-sko"] > .jv.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.jw.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .jv.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.jw.be.fm:nth-child(3) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .jv.ht.hu > .hx.a2.hw`
  - **HTML:** `<img class="ar as at au a2 y bv hv hw hx">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 26

#### Affected Elements:

- **Target:** `button[title="Tom handlekurv"]`
  - **HTML:** `<button title="Tom handlekurv" data-test-id="minicart-button" tabindex="0" aria-expanded="false" aria-label="Kundvagn" type="button" class="f h i k l m n s t u v w co bz ai ah cp c8 c9 af ay cq cr cs ct cu cv cw cx cy cz d0 d1 d2 d3 d4 d5 …`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Ute vinterdress m/korte ben"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Ute vinterdress m/korte ben" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/kjeledresser/ute-vinterdress-mkorte-ben-10965990001">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Ute vinterdress"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Ute vinterdress" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/herre/kjeledresser/ute-vinterdress-10965790001">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `li:nth-child(3) > .ic.id[aria-label="Bris lettvekts turbukse"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Bris lettvekts turbukse" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/bukser/turbukser/bris-lettvekts-turbukse-11561190093">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `li:nth-child(4) > .ic.id[aria-label="Bris lettvekts turbukse"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Bris lettvekts turbukse" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/bukser/turbukser/bris-lettvekts-turbukse-11561165252">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Hafjell vattert jakke"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Hafjell vattert jakke" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/herre/jakker/vinterjakker/hafjell-vattert-jakke-11411790001">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(1) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Grip teknisk tights m/ antiskli" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/zerra/tights/treningstights/grip-teknisk-tights-m-antiskli-…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Stride kort treningsjakke"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Stride kort treningsjakke" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/treningsklar/stride-kort-treningsjakke-11682070342">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Flexible Motion singlet"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Flexible Motion singlet" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/treningsklar/flexible-motion-singlet-11678490001">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Studio sports-topp"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Studio sports-topp" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/treningsklar/studio-sports-topp-11669959386">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Studio wide bukse"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Studio wide bukse" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/treningsklar/studio-wide-bukse-11671092173">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `li:nth-child(1) > .ic.id[aria-label="Frogn vanntett boot"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Frogn vanntett boot" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/sko/vintersko/frogn-vanntett-boot-11421385030">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Nordvik ull tøffel"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Nordvik ull tøffel" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/sko/tofler/nordvik-ull-toffel-11435280036">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Istind piggsko"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Istind piggsko" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/sko/piggsko/istind-piggsko-11317990093">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(7) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Grefsen vanntett høy vinterstøvel" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/sko/vintersko/grefsen-vanntett-hoy-vinterstovel-115433900…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `li:nth-child(5) > .ic.id[aria-label="Frogn vanntett boot"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Frogn vanntett boot" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/sko/vintersko/frogn-vanntett-boot-11421490093">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(9) > .i9.bl.bj > .ia.ib > li:nth-child(1) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Solrenna Vanntett Powerbank m/solcellepanel 8000mAh" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/turutstyr/tilbehor/solrenna-vanntett-po…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(9) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Nordlia thermo selebukse m/ korte ben" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/bukser/selebukser/nordlia-thermo-selebukse-m-kor…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Kaldnes kort vinterjakke"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Kaldnes kort vinterjakke" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/jakker/vinterjakker/kaldnes-kort-vinterjakke-11650080098">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Kaldnes vinterjakke"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Kaldnes vinterjakke" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/jakker/vinterjakker/kaldnes-vinterjakke-11649959353">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Skarvheim  sherpa fleecejakke"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Skarvheim sherpa fleecejakke" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/jakker/fleecejakker/skarvheim--sherpa-fleecejakke-1163538…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `li:nth-child(1) > .ic.id[aria-label="Myken flanell pysjbukse"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Myken flanell pysjbukse" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/bukser/fritidsbukser/myken-flanell-pysjbukse-11547265555">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(10) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Lysglimt ullpannebånd m/ refleks" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/hodeplagg/lysglimt-ullpanneband-m-refleks-11720399079…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Kaldnes vattert parkas"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Kaldnes vattert parkas" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/jakker/parkas/kaldnes-vattert-parkas-11650180105">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `div:nth-child(10) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie`
  - **HTML:** `<a data-test-id="product-link" aria-label="Solstien Vanntett Powerbank m/solcellepanel 4000mAh" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/turutstyr/tilbehor/solstien-vanntett-po…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `li:nth-child(5) > .ic.id[aria-label="Myken flanell pysjbukse"]`
  - **HTML:** `<a data-test-id="product-link" aria-label="Myken flanell pysjbukse" class="an ao ap fr a4 a5 a6 fy fx fs ft bv d b c f1 dd ic id ie if ig" data-scope-link="true" href="/no/dame/bukser/fritidsbukser/myken-flanell-pysjbukse-11547270406">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 9

#### Affected Elements:

- **Target:** `.a6[href$="januarsalg"][data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/januarsalg"><div class="di e3 hr hs ay ht hu"><img src="/globalassets/2027/forside/januarsalg/1400x500-januarsalg-forside-nye-produkter.jpg?ref=05F50C6B39&amp;w=1920&amp;scale=b…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.hq.bv.ay > .a6[href$="zerra-trening"][data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/zerra-trening"><div class="di e3 hr hs ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[href$="romjulskupp"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/romjulskupp"><div class="di e3 hr jv ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.ju.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/ukens-deals/fleece"><div class="di e3 hr jv ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.ju.be.fm:nth-child(3) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/ukens-deals/ullundertoy"><div class="di e3 hr jv ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.ju.be.fm:nth-child(4) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/ukens-deals/jakker"><div class="di e3 hr jv ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[href$="prisras-sko"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/prisras-sko"><div class="di e3 hr jv ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.jw.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/kampanje/ukens-deals/dresser"><div class="di e3 hr jv ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.jw.be.fm:nth-child(3) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
  - **HTML:** `<a class="a4 a5 a6" data-scope-link="true" href="/no/outlet-produkter/outletfunn"><div class="di e3 hr jv ay ht hu"><img class="ar as at au a2 y bv hv hw hx"></div></a>`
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
  - **HTML:** `<div class="gy gz">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.h9`
  - **HTML:** `<div class="h9 b di bv ha at c9">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#onetrust-banner-sdk`
  - **HTML:** `<div id="onetrust-banner-sdk" class="otFloatingRoundedCorner ot-bottom-left vertical-align-content ot-buttons-fw ot-fade-in" tabindex="0" aria-label="<div><br></div>Dine data, ditt valg. " aria-describedby="onetrust-policy-text">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

