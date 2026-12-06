# WCAG Violations Report for Bladet Nordlys AS

**Timestamp:** 2026-12-06T06:26:34.987Z
**URL:** [https://www.nordlys.no/](https://www.nordlys.no/)
**Total Violations:** 10

## Violation Details

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- `#eaframe, button`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 2

#### Affected Elements:

- `.swiper-slide-active > .tivoli-job-ad.fokus[target="_blank"] > .jobad-wrapper > .ad-text > .ad-text_location`
- `.swiper-slide-next > .tivoli-job-ad.fokus[target="_blank"] > .jobad-wrapper > .ad-text > .ad-text_location`

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- `.rodimus-complex-front[data-group="ghost"]:nth-child(40) > brick-teaser-group-v1 > header > h2`

### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 2

#### Affected Elements:

- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe`
- `#eaframe`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 51

#### Affected Elements:

- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, #px`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbe8ebcvfrpw88w3eag9v"] > div[data-layer-wrapper="01jhjw4b6nc63q20a4f82e27tp"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jhjw4b6nc63q20a4f82e27tp"] > img[data-element="01jhjw4b6pnvccjxnayrhad5z5"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbe8ebcvfrpw88w3eag9v"] > div[data-layer-wrapper="01m5ekjst13rjz7eavjadq2b8c"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m5ekjst13rjz7eavjadq2b8c"] > img[data-element="01m5ekjst10v388cgazrkcef6a"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, img[data-element="01jxf56jzn1s58v5eqskpjp4rq"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbe8ebcvfrpw88w3eag9v"] > div[data-layer-wrapper="01jxf4bks6b12vc86fgya3kmd8"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jxf4bks6b12vc86fgya3kmd8"] > img[data-element="01jxf4bks6nrcw89e0mvw700hz"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, img[data-element="01ks57cjzx41qf19scn9mm57j2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, img[data-element="01ks57cjzxdxcvct4bnsastn0j"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, img[data-element="01m5excrwedxh9s52tzp9gv966"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbe8ebcvfrpw88w3eag9v"] > div[data-layer-wrapper="01m6zznngctjen7ed6f269yg42"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznngctjen7ed6f269yg42"] > img[data-element="01m6zznngd91jn1t05cwwpskg0"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbe8ebcvfrpw88w3eag9v"] > div[data-layer-wrapper="01m6zznngd1ee1w4m522wmafmq"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznngd1ee1w4m522wmafmq"] > img[data-element="01m6zznngdpqw02tej64b1wtwz"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbe8ebcvfrpw88w3eag9v"] > div[data-layer-wrapper="01m6zznwbmdzmqe56m3mzhtn94"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznwbmdzmqe56m3mzhtn94"] > img[data-element="01m6zznwbmgy9dzhwc42pjgfbr"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbe8ebcvfrpw88w3eag9v"] > div[data-layer-wrapper="01m6zzp3st7gyt39bpnve06mb4"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zzp3st7gyt39bpnve06mb4"] > img[data-element="01m6zzp3st0da9dpkexmxd86k7"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-prev > div[data-layer-wrapper="01jhjw4b6nc63q20a4f82e27tp"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jhjw4b6nc63q20a4f82e27tp"] > img[data-element="01jhjw4b6pnvccjxnayrhad5z5"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-prev > div[data-layer-wrapper="01m5ekjst13rjz7eavjadq2b8c"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m5ekjst13rjz7eavjadq2b8c"] > img[data-element="01m5ekjst10v388cgazrkcef6a"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-prev > div[data-layer-wrapper="01jxf4bks6b12vc86fgya3kmd8"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jxf4bks6b12vc86fgya3kmd8"] > img[data-element="01jxf4bks6nrcw89e0mvw700hz"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-prev > div[data-layer-wrapper="01m6zznngctjen7ed6f269yg42"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznngctjen7ed6f269yg42"] > img[data-element="01m6zznngd91jn1t05cwwpskg0"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-prev > div[data-layer-wrapper="01m6zznngd1ee1w4m522wmafmq"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznngd1ee1w4m522wmafmq"] > img[data-element="01m6zznngdpqw02tej64b1wtwz"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-prev > div[data-layer-wrapper="01m6zznwbmdzmqe56m3mzhtn94"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznwbmdzmqe56m3mzhtn94"] > img[data-element="01m6zznwbmgy9dzhwc42pjgfbr"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-prev > div[data-layer-wrapper="01m6zzp3st7gyt39bpnve06mb4"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zzp3st7gyt39bpnve06mb4"] > img[data-element="01m6zzp3st0da9dpkexmxd86k7"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-active > div[data-layer-wrapper="01jhjw4b6nc63q20a4f82e27tp"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jhjw4b6nc63q20a4f82e27tp"] > img[data-element="01jhjw4b6pnvccjxnayrhad5z5"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-active > div[data-layer-wrapper="01m5ekjst13rjz7eavjadq2b8c"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m5ekjst13rjz7eavjadq2b8c"] > img[data-element="01m5ekjst10v388cgazrkcef6a"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-active > div[data-layer-wrapper="01jxf4bks6b12vc86fgya3kmd8"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jxf4bks6b12vc86fgya3kmd8"] > img[data-element="01jxf4bks6nrcw89e0mvw700hz"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-active > div[data-layer-wrapper="01m6zznngctjen7ed6f269yg42"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznngctjen7ed6f269yg42"] > img[data-element="01m6zznngd91jn1t05cwwpskg0"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-active > div[data-layer-wrapper="01m6zznngd1ee1w4m522wmafmq"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznngd1ee1w4m522wmafmq"] > img[data-element="01m6zznngdpqw02tej64b1wtwz"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-active > div[data-layer-wrapper="01m6zznwbmdzmqe56m3mzhtn94"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznwbmdzmqe56m3mzhtn94"] > img[data-element="01m6zznwbmgy9dzhwc42pjgfbr"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-active > div[data-layer-wrapper="01m6zzp3st7gyt39bpnve06mb4"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zzp3st7gyt39bpnve06mb4"] > img[data-element="01m6zzp3st0da9dpkexmxd86k7"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-next > div[data-layer-wrapper="01jhjw4b6nc63q20a4f82e27tp"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jhjw4b6nc63q20a4f82e27tp"] > img[data-element="01jhjw4b6pnvccjxnayrhad5z5"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-next > div[data-layer-wrapper="01jjccyw7bcej62ep4es8xggyj"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jjccyw7bcej62ep4es8xggyj"] > img[data-element="01jjccyw7crehfnayqwp4qe73q"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-next > div[data-layer-wrapper="01m5h76xxmtmsrmfvhnrsz5djt"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m5h76xxmtmsrmfvhnrsz5djt"] > img[data-element="01m5h76xxmxffte55afspq9a49"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-next > div[data-layer-wrapper="01jxf4bks6b12vc86fgya3kmd8"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jxf4bks6b12vc86fgya3kmd8"] > img[data-element="01jxf4bks6nrcw89e0mvw700hz"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-next > div[data-layer-wrapper="01jxf6h2fc0z74dv0wm20sprsj"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jxf6h2fc0z74dv0wm20sprsj"] > img[data-element="01jxf6h2fc4pbzzeqgeqjk7na5"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, .swiper-slide-next > div[data-layer-wrapper="01jjcd1nzb5qk8dqvjzw9626ss"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jjcd1nzb5qk8dqvjzw9626ss"] > img[data-element="01jjcd1nzf5emaenbhv2k3ver5"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbfwymsv21tkr3wmm66qs"] > div[data-layer-wrapper="01jhjw4b6nc63q20a4f82e27tp"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jhjw4b6nc63q20a4f82e27tp"] > img[data-element="01jhjw4b6pnvccjxnayrhad5z5"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbfwymsv21tkr3wmm66qs"] > div[data-layer-wrapper="01m5ekjst13rjz7eavjadq2b8c"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m5ekjst13rjz7eavjadq2b8c"] > img[data-element="01m5ekjst10v388cgazrkcef6a"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbfwymsv21tkr3wmm66qs"] > div[data-layer-wrapper="01jxf4bks6b12vc86fgya3kmd8"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jxf4bks6b12vc86fgya3kmd8"] > img[data-element="01jxf4bks6nrcw89e0mvw700hz"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbfwymsv21tkr3wmm66qs"] > div[data-layer-wrapper="01jxf4pbv87c2yvj0nh678e1hf"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jxf4pbv87c2yvj0nh678e1hf"] > img[data-element="01jxf4pbv8hf1096sp9xtsx7kr"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbfwymsv21tkr3wmm66qs"] > div[data-layer-wrapper="01m6zznngctjen7ed6f269yg42"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznngctjen7ed6f269yg42"] > img[data-element="01m6zznngd91jn1t05cwwpskg0"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbfwymsv21tkr3wmm66qs"] > div[data-layer-wrapper="01m6zznngd1ee1w4m522wmafmq"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznngd1ee1w4m522wmafmq"] > img[data-element="01m6zznngdpqw02tej64b1wtwz"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbfwymsv21tkr3wmm66qs"] > div[data-layer-wrapper="01m6zznwbmdzmqe56m3mzhtn94"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zznwbmdzmqe56m3mzhtn94"] > img[data-element="01m6zznwbmgy9dzhwc42pjgfbr"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86dbfwymsv21tkr3wmm66qs"] > div[data-layer-wrapper="01m6zzp3st7gyt39bpnve06mb4"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m6zzp3st7gyt39bpnve06mb4"] > img[data-element="01m6zzp3st0da9dpkexmxd86k7"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86d82cqx9h88sq4xccszf1v"] > div[data-layer-wrapper="01jhjw4b6nc63q20a4f82e27tp"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jhjw4b6nc63q20a4f82e27tp"] > img[data-element="01jhjw4b6pnvccjxnayrhad5z5"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86d82cqx9h88sq4xccszf1v"] > div[data-layer-wrapper="01jjccyw7bcej62ep4es8xggyj"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jjccyw7bcej62ep4es8xggyj"] > img[data-element="01jjccyw7crehfnayqwp4qe73q"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86d82cqx9h88sq4xccszf1v"] > div[data-layer-wrapper="01m5h76xxmtmsrmfvhnrsz5djt"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01m5h76xxmtmsrmfvhnrsz5djt"] > img[data-element="01m5h76xxmxffte55afspq9a49"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86d82cqx9h88sq4xccszf1v"] > div[data-layer-wrapper="01jxf4bks6b12vc86fgya3kmd8"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jxf4bks6b12vc86fgya3kmd8"] > img[data-element="01jxf4bks6nrcw89e0mvw700hz"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86d82cqx9h88sq4xccszf1v"] > div[data-layer-wrapper="01jxf4pbv87c2yvj0nh678e1hf"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jxf4pbv87c2yvj0nh678e1hf"] > img[data-element="01jxf4pbv8hf1096sp9xtsx7kr"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86d82cqx9h88sq4xccszf1v"] > div[data-layer-wrapper="01jxf6h2fc0z74dv0wm20sprsj"][data-layer-type="text2"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jxf6h2fc0z74dv0wm20sprsj"] > img[data-element="01jxf6h2fc4pbzzeqgeqjk7na5"][data-element-type="text2"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, div[data-layout="01m86d82cqx9h88sq4xccszf1v"] > div[data-layer-wrapper="01jjcd1nzb5qk8dqvjzw9626ss"][data-layer-type="image"] > div[data-layer-clip-wrapper=""] > div[data-layer-hover-wrapper=""] > div[data-layer="01jjcd1nzb5qk8dqvjzw9626ss"] > img[data-element="01jjcd1nzf5emaenbhv2k3ver5"][data-element-type="image"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, img[data-element="01jhjw2193rae5bxw3q5c6xck3"]`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, img[data-element="01jhjvt14vf060dsc7xzs4hpnc"]`
- `#eaframe, .avis-logo`
- `#eaframe, .shoutimage[loading="lazy"]:nth-child(1)`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 2

#### Affected Elements:

- `.swiper-slide-active > .tivoli-job-ad.fokus[target="_blank"]`
- `.swiper-slide-next > .tivoli-job-ad.fokus[target="_blank"]`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `brick-carousel-v3[data-slides="15"] > .carousel[role="region"][aria-label="Innholdskarusell"]`

### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 4

#### Affected Elements:

- `html`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, html`
- `#google_ads_iframe_\/56257416\/www\.nordlys\.no\/toppbanner_0, iframe, #ad`
- `#eaframe, html`

### Elements marked as presentational should be consistently ignored

- **Impact:** minor
- **Description:** Ensure elements marked as presentational do not have global ARIA or tabindex so that all screen readers ignore them
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/presentation-role-conflict?application=playwright
- **Tags:** cat.aria, best-practice, ACT
- **Count:** 1

#### Affected Elements:

- `img[height="80"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- `amedia-username`
- `#toppbanner-1`
