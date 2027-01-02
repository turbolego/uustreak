# WCAG Violations Report for Synsam Norge AS

**Timestamp:** 2027-01-02T08:52:58.809Z
**URL:** [https://www.synsam.no/](https://www.synsam.no/)
**Total Violations:** 3

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `.is-wide-left > .ContentCard_content-card-body__cV7he > div:nth-child(1) > h3`
  - **HTML:** `<h3 class="ContentCard_content-card-title__VI_av"> Akkurat nå får du Transitions med på kjøpet når du velger våre beste brilleglass!</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `.LinkCluster_link-cluster-heading__6u1_f`
  - **HTML:** `<h3 class="LinkCluster_link-cluster-heading__6u1_f">Finn optiker i din by</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 74

#### Affected Elements:

- **Target:** `.SiteHeader_site-header-search-toggle-desktop__s4YJm`
  - **HTML:** `<button class="SiteHeader_site-header-search-toggle-desktop__s4YJm" aria-label="Søk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Erling Haaland HAL S60 C1 5917"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S60 C1 5917" href="/erling-haaland-hal-s60-c1-5917">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Erling Haaland HAL S60 C6 5917"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S60 C6 5917" href="/erling-haaland-hal-s60-c6-5917">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Erling Haaland HAL S61 C1 5521"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S61 C1 5521" href="/erling-haaland-hal-s61-c1-5521">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Erling Haaland HAL S61 C6 5521"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S61 C6 5521" href="/erling-haaland-hal-s61-c6-5521">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(5) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(5)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S62 C12 4925" href="/erling-haaland-hal-s62-c12-4925">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Erling Haaland HAL S62 C1 4925"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S62 C1 4925" href="/erling-haaland-hal-s62-c1-4925">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Erling Haaland HAL S63 C1 5321"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S63 C1 5321" href="/erling-haaland-hal-s63-c1-5321">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(5) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(8)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S63 C5.1 5321" href="/erling-haaland-hal-s63-c5-1-5321">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(5) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(9)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S64 C12 5524" href="/erling-haaland-hal-s64-c12-5524">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(5) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(10)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S64 C5.1 5524" href="/erling-haaland-hal-s64-c5-1-5524">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Erling Haaland HAL S6 C20 5717"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S6 C20 5717" href="/erling-haaland-hal-s6-c20-5717">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Erling Haaland HAL S6 C89 5717"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S6 C89 5717" href="/erling-haaland-hal-s6-c89-5717">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Erling Haaland HAL S5 C20 5815"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S5 C20 5815" href="/erling-haaland-hal-s5-c20-5815">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Erling Haaland HAL S5 C6 5815"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S5 C6 5815" href="/erling-haaland-hal-s5-c6-5815">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(7) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(1)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ One-Day Classic Q2 30 stk/pk" href="/eyeq-one-day-classic-q2-30-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(7) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(2)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ One-Day Superior Q5 30 stk/pk" href="/eyeq-one-day-superior-q5-30-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(7) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w[aria-label="EyeQ 24 Q4 6 stk/pk"][href$="eyeq-24-q4-6-stk-pk"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ 24 Q4 6 stk/pk" href="/eyeq-24-q4-6-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(7) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(4)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ One-Day Superior For Astigmatism Q5 30 stk/pk" href="/eyeq-one-day-superior-for-astigmatism-q5-30-stk-pk-1">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(7) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(5)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ Precision1 For Astigmatism 30 stk/pk" href="/eyeq-precision1-for-astigmatism-30-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(7) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w[aria-label="EyeQ Precision1 30 stk/pk"][href$="eyeq-precision1-30-stk-pk"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ Precision1 30 stk/pk" href="/eyeq-precision1-30-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(7) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(7)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ 24 For Astigmatism Q4 6 stk/pk" href="/eyeq-24-for-astigmatism-q4-6-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="EyeQ Dailies Total1 30 linser"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ Dailies Total1 30 linser" href="/eyeq-dailies-total1-30-linser">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="EyeQ One-Day Aqua 30 stk/pk"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ One-Day Aqua 30 stk/pk" href="/eyeq-one-day-aqua-30-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(7) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(10)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ One-Day Premium Q3 30 stk/pk" href="/eyeq-one-day-premium-q3-30-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(7) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(11)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ Dailies Total1 Multifocal 30 stk linser" href="/eyeq-dailies-total1-multifocal-30-stk-linser">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(7) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(12)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ One-Day Aqua For Astigmatism 30 stk/pk" href="/eyeq-one-day-aqua-for-astigmatism-30-stk-pk-1">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(7) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(13)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ One-Day Premium Progressive Q3 30 stk/pk" href="/eyeq-one-day-premium-progressive-q3-30-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(14)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ Dailies Total1 Astigmatism 30 stk/pk" href="/eyeq-dailies-total1-astigmatism-30-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(15)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ Hydro For Astigmatism Q3 3 stk/pk" href="/eyeq-hydro-for-astigmatism-q3-3-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(9) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(1)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Ray-Ban Boyfriend RB4147 710/51 60" href="/ray-ban-boyfriend-rb4147-710-51-60">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(9) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(2)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Oakley Radar Ev Path Prizm Black OO9208-5238" href="/oakley-radar-ev-path-prizm-black-oo9208-5238">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(9) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(3)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Ray-Ban Zaya RB4456 135987 5319" href="/ray-ban-zaya-rb4456-135987-5319">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Prada PR 17WS 1AB5S0 4920"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Prada PR 17WS 1AB5S0 4920" href="/prada-pr-17ws-1ab5s0-4920">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(9) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(5)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Oakley Radar Ev Path Prizm Sapphire OO9208-7338" href="/oakley-radar-ev-path-prizm-sapphire-oo9208-7338">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Gucci GG0748S 001 5917"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Gucci GG0748S 001 5917" href="/gucci-gg0748s-001-5917">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Ray-Ban Wayfarer RB4340 601 50"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Ray-Ban Wayfarer RB4340 601 50" href="/ray-ban-wayfarer-rb4340-601-50">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Saint Laurent SL M94 001 5320"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Saint Laurent SL M94 001 5320" href="/saint-laurent-sl-m94-001-5320">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Prada PR 26ZS 16K08Z 5516"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Prada PR 26ZS 16K08Z 5516" href="/prada-pr-26zs-16k08z-5516">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(9) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(10)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Oakley Eye Jacket Redux Prizm Grey OO9438-0158" href="/oakley-eye-jacket-redux-prizm-grey-oo9438-0158">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(9) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(11)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Ray-Ban Boyfriend RB4147 601/32 60" href="/ray-ban-boyfriend-rb4147-601-32-60">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(9) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(12)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Carrera GRAND PRIX 2 T4M/9O 6409" href="/carrera-grand-prix-2-t4m-9o-6409">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Gucci GG0998S 001 5221"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Gucci GG0998S 001 5221" href="/gucci-gg0998s-001-5221">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Erling Haaland HAL S46 C5 5518"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Erling Haaland HAL S46 C5 5518" href="/erling-haaland-hal-s46-c5-5518">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(9) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_product-card__ccISC:nth-child(15)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Oakley Radar EV Path Prizm Sapphire Snow OO9208-47" href="/oakley-radar-ev-path-prizm-sapphire-snow-oo9208-47">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ProductCard_product-card__ccISC:nth-child(16)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Oakley Eye Jacket Redux Prizm Black Polarized OO9438-0558" href="/oakley-eye-jacket-redux-prizm-black-polarized-oo9438-0558">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Gucci GG1680S 001 5217"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Gucci GG1680S 001 5217" href="/gucci-gg1680s-001-5217">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Ray-Ban Wayfarer RB2140 901 50"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Ray-Ban Wayfarer RB2140 901 50" href="/ray-ban-wayfarer-rb2140-901-50">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ProductCard_product-card__ccISC:nth-child(19)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Oakley Radar Ev Path Prizm Road OO9208-4638" href="/oakley-radar-ev-path-prizm-road-oo9208-4638">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ProductCard_product-card__ccISC:nth-child(20)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Michael Kors MK2170U 390818 KARLIE 5417" href="/michael-kors-mk2170u-390818-karlie-5417">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Prada PR 17WS 2AU8C1 4920"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Prada PR 17WS 2AU8C1 4920" href="/prada-pr-17ws-2au8c1-4920">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Prada PR 26ZS 14L09Z 5516"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Prada PR 26ZS 14L09Z 5516" href="/prada-pr-26zs-14l09z-5516">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ProductCard_product-card__ccISC:nth-child(23)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Oakley Radar Ev Path Prizm Deep Water Polarized OO9208-5538" href="/oakley-radar-ev-path-prizm-deep-water-polarized-oo9208-5538">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Gucci GG0636SK 002 5617"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Gucci GG0636SK 002 5617" href="/gucci-gg0636sk-002-5617">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ProductCard_product-card__ccISC:nth-child(25)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Polaroid Suncover PLD 9010/S 003 5716" href="/polaroid-suncover-pld-9010-s-003-5716">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ProductCard_product-card__ccISC:nth-child(26)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Oakley Radar EV Path Prizm Black Polarized OO9208-5138" href="/oakley-radar-ev-path-prizm-black-polarized-oo9208-5138">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Gucci GG 0636SK 001 5617"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Gucci GG 0636SK 001 5617" href="/gucci-gg-0636sk-001-5617">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ProductCard_product-card__ccISC:nth-child(28)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Maui Jim Red Sands 432 11T 5917" href="/maui-jim-red-sands-432-11t-5917">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ProductCard_product-card__ccISC:nth-child(29)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Carrera GRAND PRIX 2 T4O/9O 6409" href="/carrera-grand-prix-2-t4o-9o-6409">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Gucci GG1535S 002 5420"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC" aria-label="Gucci GG1535S 002 5420" href="/gucci-gg1535s-002-5420">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(1)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ One-Day Superior Q5 30 stk/pk" href="/eyeq-one-day-superior-q5-30-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w[aria-label="EyeQ 24 Q4 6 stk/pk"][href$="eyeq-24-q4-6-stk-pk"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ 24 Q4 6 stk/pk" href="/eyeq-24-q4-6-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(3)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ 24 For Astigmatism Q4 6 stk/pk" href="/eyeq-24-for-astigmatism-q4-6-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(4)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ One-Day Superior For Astigmatism Q5 30 stk/pk" href="/eyeq-one-day-superior-for-astigmatism-q5-30-stk-pk-1">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(5)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ 24 Progressive Q4 6 stk/pk" href="/eyeq-24-progressive-q4-6-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(6)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ Precision1 For Astigmatism 30 stk/pk" href="/eyeq-precision1-for-astigmatism-30-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(7)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="Acuvue Oasys 1-Day with HydraLuxe 30 pcs/box" href="/acuvue-oasys-1-day-with-hydraluxe-30-pcs-box">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(8)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="Acuvue Oasys for Astigmatism 6 stk/pk" href="/acuvue-oasys-for-astigmatism-6-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w[aria-label="EyeQ Precision1 30 stk/pk"][href$="eyeq-precision1-30-stk-pk"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ Precision1 30 stk/pk" href="/eyeq-precision1-30-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(10)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="DAILIES AquaComfort Plus 30 stk linser" href="/dailies-aquacomfort-plus-30-stk-linser">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[aria-label="Acuvue Oasys 6 stk linser"]`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="Acuvue Oasys 6 stk linser" href="/acuvue-oasys-6-stk-linser">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(12)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="EyeQ One-Day Premium Q3 90 stk/pk" href="/eyeq-one-day-premium-q3-90-stk-pk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ContentSection_content-section__roiLZ:nth-child(11) > .container > .undefined > .ProductGrid_product-grid__19vbk.ProductGrid_is-carousel__oZqQs > .ProductGrid_product-grid-content__1vSIo > .ProductCard_light__AMv0w.ProductCard_product-card__ccISC:nth-child(13)`
  - **HTML:** `<a class="ProductCard_product-card__ccISC ProductCard_light__AMv0w" aria-label="DAILIES AquaComfort Plus 30 stk linser" href="/dailies-aquacomfort-plus-30-stk-linser">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.ot-cookie-policy-link`
  - **HTML:** `<a class="ot-cookie-policy-link" href="https://www.synsam.no/cookies" aria-label="Mer informasjon om personvernet ditt, åpnes i en ny fane" rel="noopener noreferrer" target="_blank">Om informasjonskapsler</a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Embedded code from OneTrust
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#onetrust-banner-sdk`
  - **HTML:** `<div id="onetrust-banner-sdk" class="otCenterRounded default vertical-align-content" aria-label="Vi verdsetter personvernet ditt" aria-describedby="onetrust-policy-text">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

