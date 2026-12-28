# WCAG Violations Report for Stiftelsen Kunstsilo

**Timestamp:** 2026-12-28T07:47:14.695Z
**URL:** [https://www.kunstsilo.no/no](https://www.kunstsilo.no/no)
**Total Violations:** 7

## Violation Details

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 9

#### Affected Elements:

- **Target:** `.nav-arrows.svelte-3hjgby.start > button:nth-child(1)`
  - **HTML:** `<button><iconify-icon class="icon svelte-1cwafn" icon="carbon:arrow-left" style="--size: 24px;"></iconify-icon></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.nav-arrows.svelte-3hjgby.start > button:nth-child(2)`
  - **HTML:** `<button><iconify-icon class="icon svelte-1cwafn" icon="carbon:arrow-right" style="--size: 24px;"></iconify-icon></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .end.nav-arrows.svelte-3hjgby > button:nth-child(1)`
  - **HTML:** `<button><iconify-icon class="icon svelte-1cwafn" icon="carbon:arrow-left" style="--size: 24px;"></iconify-icon></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .end.nav-arrows.svelte-3hjgby > button:nth-child(2)`
  - **HTML:** `<button><iconify-icon class="icon svelte-1cwafn" icon="carbon:arrow-right" style="--size: 24px;"></iconify-icon></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.freeHeight > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .end.nav-arrows.svelte-3hjgby > button:nth-child(1)`
  - **HTML:** `<button><iconify-icon class="icon svelte-1cwafn" icon="carbon:arrow-left" style="--size: 24px;"></iconify-icon></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.freeHeight > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .end.nav-arrows.svelte-3hjgby > button:nth-child(2)`
  - **HTML:** `<button><iconify-icon class="icon svelte-1cwafn" icon="carbon:arrow-right" style="--size: 24px;"></iconify-icon></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `section:nth-child(9) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .end.nav-arrows.svelte-3hjgby > button:nth-child(1)`
  - **HTML:** `<button><iconify-icon class="icon svelte-1cwafn" icon="carbon:arrow-left" style="--size: 24px;"></iconify-icon></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `section:nth-child(9) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .desktop-only.center.max-width-center > .end.nav-arrows.svelte-3hjgby > button:nth-child(2)`
  - **HTML:** `<button><iconify-icon class="icon svelte-1cwafn" icon="carbon:arrow-right" style="--size: 24px;"></iconify-icon></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.svelte-c2emmv:nth-child(2)`
  - **HTML:** `<button class="svelte-c2emmv"><iconify-icon class="icon svelte-1cwafn" icon="carbon:search" style="--size: 24px;"></iconify-icon></button>`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 5

#### Affected Elements:

- **Target:** `figure:nth-child(1) > figcaption`
  - **HTML:** `<figcaption class="attribution svelte-vx171c"> Franciska Clausen, Contrastes des formes, 1927. Tangen-samlingen. ©Franciska Clausen/BONO</figcaption>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `figure:nth-child(2) > figcaption`
  - **HTML:** `<figcaption class="attribution svelte-vx171c"> Reidar Aulie, Tivoli, 1935. Tangen-samlingen. ©Reidar Aulie/BONO</figcaption>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `figure:nth-child(3) > figcaption`
  - **HTML:** `<figcaption class="attribution svelte-vx171c"> Grete Helland-Hansen Nash, Seremonikar, 1990. Kunstsilo / Sørlandssamlingen © Grete Helland-Hansen Nash / BONO</figcaption>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `figure:nth-child(4) > figcaption`
  - **HTML:** `<figcaption class="attribution svelte-vx171c"> Adolph Tidemand, Nød, 1874. Christianssands Billedgalleris samling.</figcaption>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `figure:nth-child(6) > figcaption`
  - **HTML:** `<figcaption class="attribution svelte-vx171c"> Per Kleiva, Den amerikanske angsten, 1971. Tangen-samlingen. ©Per Kleiva/Bono</figcaption>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.94 (foreground color: #808080, background color: #ffffff, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1


### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#\32 18167538567`
  - **HTML:** `<iframe width="1" height="1" src="about:blank" id="218167538567" scrolling="no" marginwidth="0" marginheight="0" noresize="0" border="0" frameborder="0" framespacing="0" background="transparent" allowtransparency="allowTransparency" style=…`
  - **Failure summary:** Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's defaul…


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 44

#### Affected Elements:

- **Target:** `.active.svelte-15h5nnv.image > img[rounded="true"]`
  - **HTML:** `<img src="https://cdn.kunstsilo.no/images/huq8coe7/production/76b64756667df1507ccf1f4e235365cfb5430c24-2160x2363.png?rect=0,440,2160,1485&amp;w=480&amp;h=330&amp;q=80&amp;fit=max&amp;auto=format" rounded="true">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-15h5nnv.image:nth-child(2) > img[rounded="true"]`
  - **HTML:** `<img src="https://cdn.kunstsilo.no/images/huq8coe7/production/551834ef130a462772bedc29557bc21eb42c2256-800x1067.jpg?rect=0,259,800,550&amp;w=480&amp;h=330&amp;q=80&amp;fit=max&amp;auto=format" rounded="true">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-15h5nnv.image:nth-child(3) > img[rounded="true"]`
  - **HTML:** `<img src="https://cdn.kunstsilo.no/images/huq8coe7/production/554986c7c7a134d100f0571f33e6e845584cbd5d-3750x5000.jpg?rect=0,1211,3750,2578&amp;w=480&amp;h=330&amp;q=80&amp;fit=max&amp;auto=format" rounded="true">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.active.svelte-17ao828.auto > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(2) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(3) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(5) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(6) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(7) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(8) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(9) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `img[height="4570"]`
  - **HTML:** `<img sizes="(max-width: 1200px) 50vw, (max-width: 2500px) 30vw, 726px" width="3200" height="4570" src="https://cdn.kunstsilo.no/images/huq8coe7/production/0c3841887e423c309ee7a01a2dc8f21d2ddb752c-4748x6781.jpg?w=3200&h=4570&q=80&fit=max&au…`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `img[height="2448"]`
  - **HTML:** `<img sizes="(max-width: 1200px) 50vw, (max-width: 2500px) 30vw, 726px" width="3200" height="2448" src="https://cdn.kunstsilo.no/images/huq8coe7/production/e3aabdfdcc74e36b899a95b7229690268a564670-3660x2800.tif?w=3200&h=2448&q=80&fit=max&au…`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `img[height="2595"]`
  - **HTML:** `<img sizes="(max-width: 1200px) ..." width="3200" height="2595" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `img[height="2372"]`
  - **HTML:** `<img sizes="(max-width: 1200px) 50vw, (max-width: 2500px) 30vw, 726px" width="3200" height="2372" src="https://cdn.kunstsilo.no/images/huq8coe7/production/760bf541249cb211d1ad186f43331673ad6977c8-1500x1112.png?w=3200&h=2372&q=80&fit=max&au…`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `img[height="3203"]`
  - **HTML:** `<img sizes="(max-width: 1200px) 50vw, (max-width: 2500px) 30vw, 726px" width="3200" height="3203" src="https://cdn.kunstsilo.no/images/huq8coe7/production/f1df82d4eb90a489996a03fec88d5ea9e62b2e6d-5077x5083.tif?w=3200&h=3204&q=80&fit=max&au…`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="mot-vilde-eskedal"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `section:nth-child(9) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(5) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="mot-thyra-dragseth"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="kunstnercollage2"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(14) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(15) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="intervju-med-jonsi"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="gjenbruk"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="bending-water"] > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(32) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(33) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(47) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(51) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(52) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(53) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(56) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(57) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(58) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(60) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(64) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(65) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(66) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(67) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(68) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(69) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(70) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(71) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.svelte-17ao828.auto.slide:nth-child(72) > .page-slide-link.slide > .image-container.svelte-zryjwr > .image.svelte-zryjwr > picture > .contain[height="2400"][width="3200"]`
  - **HTML:** `<img sizes="(max-size: 768px) 80..." width="3200" height="2400" src="https://cdn.kunstsil..." loading="lazy" class="contain svelte-1hgrp...">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Form elements should have a visible label

- **Impact:** serious
- **Description:** Ensure that every form element has a visible label and is not solely labeled using hidden labels, or the title or aria-describedby attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright
- **Tags:** cat.forms, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#my6z508r3iqtcgpjwfv-contact\:email`
  - **HTML:** `<input class="mhForm__input mhForm__input--email" id="my6z508r3iqtcgpjwfv-contact:email" name="contact:email" type="email" aria-describedby="my6z508r3iqtcgpjwfv-error-contact:email" autocomplete="email" placeholder="Din e-postadresse">`
  - **Failure summary:** Fix all of the following: Only title used to generate label for form element


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `.left.svelte-4n93oa > a[href="/no"]`
  - **HTML:** `<a href="/no" class="">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[href$="sok"]`
  - **HTML:** `<a href="/no/sok" class=""><iconify-icon class="icon svelte-1cwafn" icon="carbon:search" style="--size: 24px;"></iconify-icon></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 88

#### Affected Elements:

- **Target:** `.regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .active.svelte-17ao828.auto > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(2) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(3) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(4) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(5) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(6) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(7) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(8) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `section:nth-child(3) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(9) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .active.svelte-17ao828.auto > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Jul </span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(2) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Utstilling</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(3) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Utstilling</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(4) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Utstilling</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(5) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.freeHeight > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(6) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="ylve-thon"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Utstilling</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="mot-bjorn-ransve"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="mot-adin-music"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Sparebanken Norge Kunstnerpris</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="mot-vilde-eskedal"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Sparebanken Norge Kunstnerpris</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `section:nth-child(9) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(5) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Sparebanken Norge Kunstnerpris</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="mot-thyra-dragseth"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Sparebanken Norge Kunstnerpris</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="mot-brit-fuglevaag"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `section:nth-child(9) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(8) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `section:nth-child(9) > .regular.svelte-102kd4h > div > .slideshow.svelte-1fqw7yp > .slides.svelte-1fqw7yp > .multi-wrapper.hide-scrollbar.svelte-1fqw7yp > .svelte-17ao828.auto.slide:nth-child(9) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(10) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(11) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="kunstnercollage2"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="kunstnercollage1"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(14) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Bak lukkede dører</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(15) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(17) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="intervju-med-jonsi"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Utstilling</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(19) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Undervisning</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(20) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="gjenbruk"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Bak lukkede dører</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="bending-water"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Utstilling</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="havets-dyp-film"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Utstilling</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(24) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Sparebanken Sør Kunstnerpris 2024</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(25) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(26) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(27) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(28) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(29) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(30) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(31) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(33) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Playing with Fire</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(34) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(35) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Bak lukkede dører</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(36) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Gjerdeløa</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(37) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Utstilling</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(38) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Bak lukkede dører</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(39) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Utstilling</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="edmund-de-waal"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Utstilling</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(41) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(42) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(43) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="kunstsilo-apner"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(45) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(46) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(47) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(48) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Undervisning</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(49) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Undervisning</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(50) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Undervisning</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(51) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Undervisning</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(52) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Bak lukkede dører</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(53) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Sørlandssamlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(54) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(55) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(59) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Bak lukkede dører</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(60) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(61) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Christianssands Billedgalleri</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(62) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo Live</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(63) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Bak lukkede dører</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(64) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Undervisning</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(65) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Bak lukkede dører</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(66) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Bak lukkede dører</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(67) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(68) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(69) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(70) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(71) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(72) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Bak lukkede dører</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(73) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(74) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(75) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(76) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Tangen-samlingen</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `a[href$="gjerdeloa-historie"] > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

- **Target:** `.svelte-17ao828.auto.slide:nth-child(78) > .page-slide-link.slide > .tags`
  - **HTML:** `<ul class="tags svelte-zryjwr"><span class="tag undefined svelte-tfuydl"><iconify-icon class="icon svelte-1cwafn" icon="ic:outline-circle" style="--size: 16px;"></iconify-icon> Kunstsilo</span></ul>`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: span

