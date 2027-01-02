# WCAG Violations Report for Stiftelsen Kunstsilo

**Timestamp:** 2027-01-02T05:45:26.090Z
**URL:** [https://www.kunstsilo.no/no](https://www.kunstsilo.no/no)
**Total Violations:** 7

## Violation Details

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 7

#### Affected Elements:

- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .nav-arrows.end.svelte-3hjgby > button:nth-child(1)`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .nav-arrows.end.svelte-3hjgby > button:nth-child(2)`
- `.freeHeight > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .nav-arrows.end.svelte-3hjgby > button:nth-child(1)`
- `.freeHeight > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .nav-arrows.end.svelte-3hjgby > button:nth-child(2)`
- `section:nth-child(7) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .nav-arrows.end.svelte-3hjgby > button:nth-child(1)`
- `section:nth-child(7) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .nav-arrows.end.svelte-3hjgby > button:nth-child(2)`
- `.svelte-c2emmv:nth-child(2)`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 5

#### Affected Elements:

- `figure:nth-child(1) > figcaption`
- `figure:nth-child(2) > figcaption`
- `figure:nth-child(3) > figcaption`
- `figure:nth-child(4) > figcaption`
- `figure:nth-child(6) > figcaption`

### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 1

#### Affected Elements:

- `#\35 55571953340`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 45

#### Affected Elements:

- `.active.svelte-15h5nnv.image > img[rounded="true"]`
- `.svelte-15h5nnv.image:nth-child(2) > img[rounded="true"]`
- `.svelte-15h5nnv.image:nth-child(3) > img[rounded="true"]`
- `.svelte-15h5nnv.image:nth-child(4) > img[rounded="true"]`
- `.active.svelte-17ao828.auto > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(2) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(3) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(5) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(6) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(7) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(8) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(9) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `img[height="4570"]`
- `img[height="2448"]`
- `img[height="2595"]`
- `img[height="2372"]`
- `img[height="3203"]`
- `a[href$="mot-vilde-eskedal"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `section:nth-child(7) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(5) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `a[href$="mot-thyra-dragseth"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `a[href$="kunstnercollage2"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(14) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(15) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `a[href$="intervju-med-jonsi"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `a[href$="gjenbruk"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `a[href$="bending-water"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(32) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(33) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(47) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(51) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(52) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(53) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(56) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(57) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(58) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(60) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(64) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(65) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(66) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(67) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(68) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(69) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(70) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(71) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
- `.svelte-17ao828.auto.slide:nth-child(72) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`

### Form elements should have a visible label

- **Impact:** serious
- **Description:** Ensure that every form element has a visible label and is not solely labeled using hidden labels, or the title or aria-describedby attributes
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright
- **Tags:** cat.forms, best-practice
- **Count:** 1

#### Affected Elements:

- `#mydzznihnr2rzy0wmjd-contact\:email`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 2

#### Affected Elements:

- `.left.svelte-4n93oa > a[href="/no"]`
- `a[href$="sok"]`

### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 88

#### Affected Elements:

- `.regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .active.svelte-17ao828.auto > .page-slide-link.slide > .tags`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(2) > .page-slide-link.slide > .tags`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(3) > .page-slide-link.slide > .tags`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(4) > .page-slide-link.slide > .tags`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(5) > .page-slide-link.slide > .tags`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(6) > .page-slide-link.slide > .tags`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(7) > .page-slide-link.slide > .tags`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(8) > .page-slide-link.slide > .tags`
- `section:nth-child(2) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(9) > .page-slide-link.slide > .tags`
- `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .active.svelte-17ao828.auto > .page-slide-link.slide > .tags`
- `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(2) > .page-slide-link.slide > .tags`
- `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(3) > .page-slide-link.slide > .tags`
- `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(4) > .page-slide-link.slide > .tags`
- `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(5) > .page-slide-link.slide > .tags`
- `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(6) > .page-slide-link.slide > .tags`
- `a[href$="ylve-thon"] > .tags`
- `a[href$="mot-bjorn-ransve"] > .tags`
- `a[href$="mot-adin-music"] > .tags`
- `a[href$="mot-vilde-eskedal"] > .tags`
- `section:nth-child(7) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(5) > .page-slide-link.slide > .tags`
- `a[href$="mot-thyra-dragseth"] > .tags`
- `a[href$="mot-brit-fuglevaag"] > .tags`
- `section:nth-child(7) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(8) > .page-slide-link.slide > .tags`
- `section:nth-child(7) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(9) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(10) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(11) > .page-slide-link.slide > .tags`
- `a[href$="kunstnercollage2"] > .tags`
- `a[href$="kunstnercollage1"] > .tags`
- `.svelte-17ao828.auto.slide:nth-child(14) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(15) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(17) > .page-slide-link.slide > .tags`
- `a[href$="intervju-med-jonsi"] > .tags`
- `.svelte-17ao828.auto.slide:nth-child(19) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(20) > .page-slide-link.slide > .tags`
- `a[href$="gjenbruk"] > .tags`
- `a[href$="bending-water"] > .tags`
- `a[href$="havets-dyp-film"] > .tags`
- `.svelte-17ao828.auto.slide:nth-child(24) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(25) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(26) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(27) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(28) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(29) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(30) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(31) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(33) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(34) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(35) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(36) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(37) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(38) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(39) > .page-slide-link.slide > .tags`
- `a[href$="edmund-de-waal"] > .tags`
- `.svelte-17ao828.auto.slide:nth-child(41) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(42) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(43) > .page-slide-link.slide > .tags`
- `a[href$="kunstsilo-apner"] > .tags`
- `.svelte-17ao828.auto.slide:nth-child(45) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(46) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(47) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(48) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(49) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(50) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(51) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(52) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(53) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(54) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(55) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(59) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(60) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(61) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(62) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(63) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(64) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(65) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(66) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(67) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(68) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(69) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(70) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(71) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(72) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(73) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(74) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(75) > .page-slide-link.slide > .tags`
- `.svelte-17ao828.auto.slide:nth-child(76) > .page-slide-link.slide > .tags`
- `a[href$="gjerdeloa-historie"] > .tags`
- `.svelte-17ao828.auto.slide:nth-child(78) > .page-slide-link.slide > .tags`
