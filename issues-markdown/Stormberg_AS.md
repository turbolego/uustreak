# WCAG Violations Report for Stormberg AS

**Timestamp:** 2026-12-14T22:14:43.392Z
**URL:** [https://www.stormberg.com/no](https://www.stormberg.com/no)
**Total Violations:** 7

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 2

#### Affected Elements:

- `.c2.c3.c4:nth-child(1)`
- `.c2.c3.c4:nth-child(2)`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 30

#### Affected Elements:

- `.h2.e0.e1 > div > div`
- `.h4.am.ap`
- `li:nth-child(1) > .ic.id[aria-label="Hardanger ullgenser"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `li:nth-child(1) > .ic.id[aria-label="Hardanger ullgenser"] > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `li:nth-child(2) > .ic.id[aria-label="Hardanger ullgenser"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `li:nth-child(2) > .ic.id[aria-label="Hardanger ullgenser"] > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `li:nth-child(3) > .ic.id[aria-label="Hardanger ullgenser"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `li:nth-child(3) > .ic.id[aria-label="Hardanger ullgenser"] > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `a[aria-label="Nordlys termodress"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `a[aria-label="Nordlys termodress"] > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `a[aria-label="Nordlia thermo vinterjakke"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `a[aria-label="Nordlia thermo vinterjakke"] > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `a[aria-label="Nordvik ull tøffel"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `a[aria-label="Nordvik ull tøffel"] > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `a[aria-label="Snøfonn fôret boots"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `a[aria-label="Snøfonn fôret boots"] > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `a[aria-label="Grefsen vanntett vinterstøvel"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `a[aria-label="Grefsen vanntett vinterstøvel"] > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `li:nth-child(2) > .ic.id[aria-label="Røros IceTrack vanntett tursko"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `li:nth-child(2) > .ic.id[aria-label="Røros IceTrack vanntett tursko"] > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `li:nth-child(3) > .ic.id[aria-label="Røros IceTrack vanntett tursko"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `li:nth-child(3) > .ic.id[aria-label="Røros IceTrack vanntett tursko"] > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `div:nth-child(8) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `div:nth-child(8) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `a[aria-label="Snøfonn høy fôret boots"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`
- `a[aria-label="Snøfonn høy fôret boots"] > .c0.c1.hz > div > .h3 > .jf.i0.bd`
- `a[aria-label="Voss 2-lags ulltrøye barn 8-14"] > .ih.bc.bd > .iv.im.y > .gz.iw.io`

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- `div:nth-child(5) > h4`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 11

#### Affected Elements:

- `div:nth-child(1) > .aq.am.ap > .au.as[width="11"]`
- `div:nth-child(2) > .aq.am.ap > .au.as[width="11"]`
- `div:nth-child(3) > .aq.am.ap > .au.as[width="11"]`
- `.hs > .hx.hw.au`
- `.ju.be.fm:nth-child(1) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .jv.ht.hu > .hx.a2.hw`
- `.ju.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .jv.ht.hu > .hx.a2.hw`
- `.ju.be.fm:nth-child(3) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .jv.ht.hu > .hx.a2.hw`
- `.jy.be.fm:nth-child(1) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .jv.ht.hu > .hx.a2.hw`
- `.jy.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .jv.ht.hu > .hx.a2.hw`
- `a[href$="tilbehor"] > .jv.ht.hu > .hx.a2.hw`
- `.jy.be.fm:nth-child(4) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"] > .jv.ht.hu > .hx.a2.hw`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 21

#### Affected Elements:

- `button[title="Tom handlekurv"]`
- `li:nth-child(1) > .ic.id[aria-label="Hardanger ullgenser"]`
- `li:nth-child(2) > .ic.id[aria-label="Hardanger ullgenser"]`
- `li:nth-child(3) > .ic.id[aria-label="Hardanger ullgenser"]`
- `a[aria-label="Nordlys termodress"]`
- `a[aria-label="Nordlia thermo vinterjakke"]`
- `a[aria-label="Nordvik ull tøffel"]`
- `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(2) > .ic.id.ie`
- `a[aria-label="Nordlia ull tøffel"]`
- `div:nth-child(5) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie`
- `a[aria-label="Snøfonn fôret boots"]`
- `a[aria-label="Grefsen vanntett vinterstøvel"]`
- `li:nth-child(2) > .ic.id[aria-label="Røros IceTrack vanntett tursko"]`
- `li:nth-child(3) > .ic.id[aria-label="Røros IceTrack vanntett tursko"]`
- `div:nth-child(8) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie`
- `a[aria-label="Snøfonn høy fôret boots"]`
- `li:nth-child(1) > .ic.id[aria-label="Hemsedal 2-lags ullsett"]`
- `li:nth-child(2) > .ic.id[aria-label="Hemsedal 2-lags ullsett"]`
- `div:nth-child(9) > .i9.bl.bj > .ia.ib > li:nth-child(3) > .ic.id.ie`
- `div:nth-child(9) > .i9.bl.bj > .ia.ib > li:nth-child(4) > .ic.id.ie`
- `a[aria-label="Voss 2-lags ulltrøye barn 8-14"]`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 8

#### Affected Elements:

- `a[href$="vintersalg"]`
- `.ju.be.fm:nth-child(1) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
- `.ju.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
- `.ju.be.fm:nth-child(3) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
- `.jy.be.fm:nth-child(1) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
- `.jy.be.fm:nth-child(2) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`
- `a[href$="tilbehor"]`
- `.jy.be.fm:nth-child(4) > div > .bj.bk.ar > .hq.bv.ay > .a6[data-scope-link="true"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 4

#### Affected Elements:

- `.ae`
- `.gy`
- `.h9`
- `#onetrust-banner-sdk`
