# WCAG Violations Report for Oslo Nye Teater AS

**Timestamp:** 2026-12-01T15:00:48.770Z
**URL:** [https://oslonye.no/](https://oslonye.no/)
**Total Violations:** 4

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `.hero-banner__cover > h4`
  - **HTML:** `<h4 class="text-uppercase location">Urpremiere 3. mars 2027</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `.medium-6.large-3.cell:nth-child(1) > h4`
  - **HTML:** `<h4 class="title">Oslo Nye Teater AS</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Form elements should have a visible label

- **Impact:** serious
- **Description:** Ensure that every form element has a visible label and is not solely labeled using hidden labels, or the title or aria-describedby attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright
- **Tags:** cat.forms, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#s`
  - **HTML:** `<input type="text" placeholder="Søk" value="" name="s" id="s" onblur="if (this.value == '') { this.value = ''; }" onfocus="if (this.value == ''){this.value = '';}" title="Søk etter...">`
  - **Failure summary:** Fix all of the following: Only title used to generate label for form element


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 15

#### Affected Elements:

- **Target:** `.forestillinger-blocks-panel:nth-child(3) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/snofall/" class="les-mer-link"> <div class="image-cover " style="background-image: url('https://oslonye.no/wp-content/uploads/Snofall-2026-Arff-oppsett_Solveig-scaled.jpg');"> </div> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(4) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(1) > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/" class="les-mer-link">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(4) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(3) > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/" class="les-mer-link">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(5) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/ungen/" class="les-mer-link"> <div class="image-cover " style="background-image: url('https://oslonye.no/wp-content/uploads/2426x1365-UNGEN-2027-scaled.jpg');"> </div> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(5) > .grid-container > .grid-padding-x.grid-x > .large-8.medium-6.cpt > .alignment-left.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/treholt/" class="les-mer-link"> <div class="image-cover " style="background-image: url('https://oslonye.no/wp-content/uploads/Test-plakatfoto-Treholt-scaled.jpg');"> </div> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(6) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(1) > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/its-britney-bitch/" class="les-mer-link"> <div class="image-cover " style="background-image: url('https://oslonye.no/wp-content/uploads/Plakat-ItsBritneyBitch_OsloNyeTeater2026-2-scaled.jpg');"> <…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(6) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(2) > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/knutsen-ludvigsen/" class="les-mer-link"> <div class="image-cover " style="background-image: url('https://oslonye.no/wp-content/uploads/KnutsenLudvigsen-NY.jpg');"> </div> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(6) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(3) > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/mysteriet-myrna-vep/" class="les-mer-link"> <div class="image-cover " style="background-image: url('https://oslonye.no/wp-content/uploads/NY-plakat-MyrnaVep.jpg');"> </div> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(7) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/allsang-i-grensen-3/" class="les-mer-link"> <div class="image-cover " style="background-image: url('https://oslonye.no/wp-content/uploads/2025-Alllsang-host-2025-scaled.jpg');"> </div> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(7) > .grid-container > .grid-padding-x.grid-x > .large-8.medium-6.cpt > .alignment-left.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/richard-obriens-the-rocky-horror-show/" class="les-mer-link"> <div class="image-cover " style="background-image: url('https://oslonye.no/wp-content/uploads/RockyHorror-2027-scaled.jpg');"> </div> …`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(8) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(1) > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/trott/" class="les-mer-link"> <div class="image-cover " style="background-image: url('https://oslonye.no/wp-content/uploads/2048x1152-Trott-oslonye.jpg');"> </div> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(8) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(3) > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/via-dolorosa/" class="les-mer-link"> <div class="image-cover " style="background-image: url('https://oslonye.no/wp-content/uploads/2400x1350-ViaDolorosa.jpg');"> </div> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(10) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(1) > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/jeg-tror-jeg-elsker-deg-nora/" class="les-mer-link">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.forestillinger-blocks-panel:nth-child(10) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(3) > .alignment-top.bg-none.block > .les-mer-link`
  - **HTML:** `<a href="https://oslonye.no/forestillinger/borgerteatret/" class="les-mer-link"> <div class="image-cover " style="background-image: url('https://oslonye.no/wp-content/uploads/Borgerteatret_2023_Fotspor-scaled.jpg');"> </div> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.scroll-to-top`
  - **HTML:** `<a href="javascript:void(0);" class="scroll-to-top"> <img src="https://oslonye.no/wp-content/themes/oslonye-live/images/arrow_up_creme.svg" alt=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 290

#### Affected Elements:

- **Target:** `.background-link`
  - **HTML:** `<a class="background-link" href="https://oslonye.no/forestillinger/via-dolorosa/">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.hero-banner > .grid-container`
  - **HTML:** `<div class="grid-container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.hovedscenen > .flex-container.align-middle > span`
  - **HTML:** `<span>hovedscenen</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.centralteatret > .flex-container.align-middle > span`
  - **HTML:** `<span>Centralteatret</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.theater-list > li:nth-child(3)`
  - **HTML:** `<li class=""> <a class="teaterkjellern" href="https://oslonye.no/forestillinger/?p=teaterkjellern"> <div class="flex-container align-middle"> <span>Teaterkjelleren</span> </div> </a> </li>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.large-4.medium-6.cell:nth-child(1) > a[target="_blank"] > .advertise-cover- > .border-orange.advertise.text-center > .text-orange.heading-small.content-holder > .title`
  - **HTML:** `<div class="title"> GAVEKORT TIL JUL? </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.large-4.medium-6.cell:nth-child(1) > a[target="_blank"] > .advertise-cover- > .border-orange.advertise.text-center > .text-orange.heading-small.content-holder > .short-description`
  - **HTML:** `<div class="short-description"> Vi har forestillinger for alle! Kjøp et gavekort fra Oslo Nye til en god opplevelse. </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(3) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt`
  - **HTML:** `<div class="cpt cell large-4 medium-6" data-gtm="{"id":"988675","brand":"hovedscenen","category":"Familieforestilling - anbefales fra 5 \u00e5r.","name":"Sn\u00f8fall"}">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.large-4.medium-6.cell:nth-child(3) > a[target="_blank"] > .advertise-cover- > .border-orange.advertise.text-center > .text-orange.heading-small.content-holder > .title`
  - **HTML:** `<div class="title"> Leie lokale i sentrum? </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.large-4.medium-6.cell:nth-child(3) > a[target="_blank"] > .advertise-cover- > .border-orange.advertise.text-center > .text-orange.heading-small.content-holder > .short-description`
  - **HTML:** `<div class="short-description"> Ønsker du å leie lokale med sentral beliggenhet midt i Oslo sentrum til et event? Da kan vi hjelpe deg! Oslo Nye Teater har lokaler både i Rosenkrantz' gate 10 og i Akersgata 38. </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(4) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(1)`
  - **HTML:** `<div class="cpt cell large-4 medium-6" data-gtm="{"id":"1406573","brand":"centralteatret","category":"Barn fra 3 \u00e5r","name":"Jul med Pr\u00f8ysen og snekker Andersen"}">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.border-yellow.advertise.text-center > .text-orange.heading-small.content-holder > .title`
  - **HTML:** `<div class="title"> Info om billettkjøp </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.border-yellow.advertise.text-center > .text-orange.heading-small.content-holder > .short-description`
  - **HTML:** `<div class="short-description"> Les om billettkjøp, hørselshjelp, rullestolplasser, barnehagebilletter m.m. </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(4) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(3)`
  - **HTML:** `<div class="cpt cell large-4 medium-6" data-gtm="{"id":"1452973","brand":"centralteatret","name":"Dr\u00f8mmen om en hvit jul"}">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(5)`
  - **HTML:** `<section class="forestillinger-blocks-panel ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(6)`
  - **HTML:** `<section class="forestillinger-blocks-panel ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(7)`
  - **HTML:** `<section class="forestillinger-blocks-panel ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(8) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(1)`
  - **HTML:** `<div class="cpt cell large-4 medium-6" data-gtm="{"id":"1464954","brand":"centralteatret","name":"Tr\u00f8tt"}">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.border-green > .text-yellow.heading-small.content-holder > .title`
  - **HTML:** `<div class="title"> Kontakt </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(8) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(3)`
  - **HTML:** `<div class="cpt cell large-4 medium-6" data-gtm="{"id":"1540093","brand":"hovedscenen","name":"Via Dolorosa"}">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(9) > .grid-container > .grid-padding-x.grid-x > .large-8.medium-6.cell`
  - **HTML:** `<div class="cell large-8 medium-6">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(9) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cell > a[target="_blank"] > .advertise-cover- > .border-orange.advertise.text-center > .text-orange.heading-small.content-holder > .title`
  - **HTML:** `<div class="title"> Norsk Skuespillersenter (NSS) holder kurs på Centralteatret </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(9) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cell > a[target="_blank"] > .advertise-cover- > .border-orange.advertise.text-center > .text-orange.heading-small.content-holder > .short-description`
  - **HTML:** `<div class="short-description"> Det avholdes kurs for profesjonelle skuespillere i LARP som metode den 7.-11. desember på Centralteatret. </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(10) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(1)`
  - **HTML:** `<div class="cpt cell large-4 medium-6" data-gtm="{"id":"1526633","brand":"centralteatret","name":"Jeg tror jeg elsker deg, Nora"}">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.rounded.border-orange.advertise > .text-yellow.heading-small.content-holder > .title`
  - **HTML:** `<div class="title"> PODKAST </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.forestillinger-blocks-panel:nth-child(10) > .grid-container > .grid-padding-x.grid-x > .large-4.medium-6.cpt:nth-child(3)`
  - **HTML:** `<div class="cpt cell large-4 medium-6" data-gtm="{"brand":"centralteatret","name":"Borger­teatret"}">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.text-green > .title`
  - **HTML:** `<div class="title"> Nyheter </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.current-month`
  - **HTML:** `<div class="text-white text-uppercase text-center current-month"> desember </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.desktop`
  - **HTML:** `<div class="next desktop">januar</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(2) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 01.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(2) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(2) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(2) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/328894820?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(3) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 02.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(3) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(3) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(3) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1953206019?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(4) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 02.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(4) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(4) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(4) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1484211000?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(5) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 02.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(5) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(5) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(5) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1153880366?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(6) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 03.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(6) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(6) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(6) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1514494943?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(7) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 03.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(7) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(7) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(7) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/584717432?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(8) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 03.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(8) > .large-7.cell > .content-holder > .cat-cover:nth-child(1) > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(8) > .large-7.cell > .content-holder > .cat-cover:nth-child(2)`
  - **HTML:** `<div class="cat-cover"> <div class="cat teaterkjellern hide1 ">Teaterkjelleren</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(8) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/naughty-cabaret-2/">Naughty Cabaret - JULESPESIAL</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(8) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1892163996?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(9) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 04.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(9) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(9) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(9) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/743677220?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(10) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 04.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(10) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(10) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(10) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/458353151?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(11) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 04.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(11) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(11) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(11) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1557946127?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(12) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 04.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(12) > .large-7.cell > .content-holder > .cat-cover:nth-child(1) > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(12) > .large-7.cell > .content-holder > .cat-cover:nth-child(2)`
  - **HTML:** `<div class="cat-cover"> <div class="cat teaterkjellern hide1 ">Teaterkjelleren</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(12) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/kikis-burly-q/">Kiki’s Burly Q</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(12) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/904683843?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(13) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 05.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(13) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(13) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(13) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1708866894?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(14) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 05.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(14) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(14) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(14) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1942280991?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(15) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 05.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(15) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(15) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(15) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/17302874?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(16) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 05.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(16) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(16) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(16) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/2040345566?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(17) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 05.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(17) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(17) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(17) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1837578403?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(18) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 05.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(18) > .large-7.cell > .content-holder > .cat-cover:nth-child(1) > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(18) > .large-7.cell > .content-holder > .cat-cover:nth-child(2)`
  - **HTML:** `<div class="cat-cover"> <div class="cat teaterkjellern hide1 ">Teaterkjelleren</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(18) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/naughty-cabaret-2/">Naughty Cabaret - JULESPESIAL</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(18) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/2066460301?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(19) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 07.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(19) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(19) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/allsang-i-grensen-3/">Allsang i Grensen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(19) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/759565167?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(20) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 08.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(20) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(20) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(20) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/316053698?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(21) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 09.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(21) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(21) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(21) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/777607917?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(22) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 09.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(22) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(22) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(22) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/261533349?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(23) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 09.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(23) > .large-7.cell > .content-holder > .cat-cover:nth-child(1) > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(23) > .large-7.cell > .content-holder > .cat-cover:nth-child(2)`
  - **HTML:** `<div class="cat-cover"> <div class="cat teaterkjellern hide1 ">Teaterkjelleren</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(23) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/tipsy-ibsen-2/">Tipsy Ibsen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(23) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/45391837?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(24) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 10.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(24) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(24) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(24) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1099840543?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(25) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 10.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(25) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(25) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(25) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/176884920?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(26) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 10.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(26) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(26) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(26) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/357505715?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(27) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 10.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(27) > .large-7.cell > .content-holder > .cat-cover:nth-child(1) > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(27) > .large-7.cell > .content-holder > .cat-cover:nth-child(2)`
  - **HTML:** `<div class="cat-cover"> <div class="cat teaterkjellern hide1 ">Teaterkjelleren</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(27) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/harr-hartberg-3/">Harr &amp; Hartberg</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(27) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1077952153?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(28) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 11.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(28) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(28) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(28) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1251913756?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(29) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 11.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(29) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(29) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(29) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1055387968?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(30) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 11.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(30) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(30) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(30) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1000928592?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(31) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 11.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(31) > .large-7.cell > .content-holder > .cat-cover:nth-child(1) > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(31) > .large-7.cell > .content-holder > .cat-cover:nth-child(2)`
  - **HTML:** `<div class="cat-cover"> <div class="cat teaterkjellern hide1 ">Teaterkjelleren</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(31) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/the-oslo-school-of-burlesque-2026-summer-showcase/">The Oslo School of Burlesque 2026 winter showcase</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(31) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/854040268?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(32) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 12.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(32) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(32) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(32) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/2009660222?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(33) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 12.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(33) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(33) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(33) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/548285144?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(34) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 12.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(34) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(34) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(34) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/2094559903?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(35) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 12.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(35) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(35) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(35) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1671261880?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(36) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 12.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(36) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(36) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(36) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1832125881?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(37) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 12.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(37) > .large-7.cell > .content-holder > .cat-cover:nth-child(1) > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(37) > .large-7.cell > .content-holder > .cat-cover:nth-child(2)`
  - **HTML:** `<div class="cat-cover"> <div class="cat teaterkjellern hide1 ">Teaterkjelleren</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(37) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/tipsy-ibsen-2/">Tipsy Ibsen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(37) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1537414735?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(38) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 15.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(38) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(38) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(38) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1535341680?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(39) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 15.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(39) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(39) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(39) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1125995558?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(40) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 15.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(40) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(40) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(40) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1959843692?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(41) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 16.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(41) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(41) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(41) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1716689160?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(42) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 16.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(42) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(42) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(42) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1531406652?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(43) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 16.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(43) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(43) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(43) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/104840878?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(44) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 17.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(44) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(44) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(44) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/2067839757?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(45) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 17.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(45) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(45) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(45) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/415454032?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(46) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 17.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(46) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(46) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(46) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/936673382?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(47) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 17.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(47) > .large-7.cell > .content-holder > .cat-cover:nth-child(1) > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(47) > .large-7.cell > .content-holder > .cat-cover:nth-child(2)`
  - **HTML:** `<div class="cat-cover"> <div class="cat teaterkjellern hide1 ">Teaterkjelleren</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(47) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/fluffers-fluffy-christmas/">Fluffers - Happy f……. christmess!</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(47) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/859297944?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(48) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 18.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(48) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(48) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(48) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/245818913?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(49) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 18.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(49) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(49) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(49) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1257484586?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(50) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 18.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(50) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(50) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(50) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/170844341?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(51) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 18.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(51) > .large-7.cell > .content-holder > .cat-cover:nth-child(1) > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(51) > .large-7.cell > .content-holder > .cat-cover:nth-child(2)`
  - **HTML:** `<div class="cat-cover"> <div class="cat teaterkjellern hide1 ">Teaterkjelleren</div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(51) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/fluffers-fluffy-christmas/">Fluffers - Happy f……. christmess!</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(51) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1732368980?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(52) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 19.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(52) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(52) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(52) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1237414925?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(53) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 19.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(53) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(53) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(53) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/843060898?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(54) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 19.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(54) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(54) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(54) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1251617949?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(55) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 19.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(55) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(55) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(55) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/440850797?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(56) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 19.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(56) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(56) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/drommen-om-en-hvit-jul/">Drømmen om en hvit jul</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(56) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/140201626?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(57) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 21.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(57) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(57) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(57) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/182251477?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(58) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 21.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(58) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(58) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(58) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/105690325?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(59) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 22.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(59) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(59) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(59) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/2053189977?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(60) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 22.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(60) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(60) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(60) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/336429086?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(61) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 23.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(61) > .large-7.cell > .content-holder > .cat-cover > .centralteatret.cat.hide1`
  - **HTML:** `<div class="cat centralteatret hide1 ">Centralteatret</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(61) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/jul-med-proysen-og-snekker-andersen-2/">Jul med Prøysen og snekker Andersen</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(61) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1325195511?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(62) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 23.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(62) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(62) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(62) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1363074523?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(63) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 29.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(63) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(63) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(63) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1608085419?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(64) > .large-2.cell`
  - **HTML:** `<div class="cell large-2"> <div class="date text-white"> 30.12 </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(64) > .large-7.cell > .content-holder > .cat-cover > .hovedscenen.cat.hide1`
  - **HTML:** `<div class="cat hovedscenen hide1 ">hovedscenen</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(64) > .large-7.cell > .content-holder > .text-uppercase.title.text-white`
  - **HTML:** `<div class="title text-white text-uppercase"> <a class="text-white les-mer-link" href="https://oslonye.no/forestillinger/snofall/">Snøfall</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.kommende-forestillinger.align-middle.grid-padding-x:nth-child(64) > .text-sm-right.large-3.cell`
  - **HTML:** `<div class="cell large-3 text-sm-right"> <a href="https://www.ticketmaster.no/event/1851203588?language=no-no&amp;track=DiscoveryAPI&amp;camefrom=OsloNye&amp;subchannel_id=1" class="button btn-orange ticketmaster-link"> Billetter </a> </di…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

