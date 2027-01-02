# WCAG Violations Report for Holmestrand kommune

**Timestamp:** 2027-01-02T05:24:35.051Z
**URL:** [https://holmestrand.kommune.no/](https://holmestrand.kommune.no/)
**Total Violations:** 3

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.default-logo--desktop > .logo[alt="Holmestrand kommune"]`
  - **HTML:** `<img class="logo" src="/Design/holmestrand_kommune/holmestrand/v2019/assets/images/logo-holmestrand.svg" alt="Holmestrand kommune">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `a[data-id="45"]`
  - **HTML:** `<a href="https://www.facebook.com/Holmestrandkommune" data-id="45" class="external-link external"><span><span class="img"></span><span class="text">Følg oss på Facebook</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[data-id="46"]`
  - **HTML:** `<a href="https://www.youtube.com/channel/UCNphR-QpPFVqPHXHZsFzogg?view_as=subscriber" target="_blank" data-id="46" class="external-link external"><span><span class="img"></span><span class="text">Følg oss på YouTube</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[data-id="47"]`
  - **HTML:** `<a href="https://www.linkedin.com/company/holmestrand-kommune" target="_blank" data-id="47" class="external-link external"><span><span class="img"></span><span class="text">Følg oss på LinkedIn</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[data-id="4601"]`
  - **HTML:** `<a href="https://www.instagram.com/holmestrand_kommune/" target="_blank" data-id="4601" class="external-link external"><span><span class="img"></span><span class="text">Følg oss på Instagram</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 20

#### Affected Elements:

- **Target:** `#Sone2501`
  - **HTML:** `<div id="Sone2501" class="zone Zone webPartZoneVertical">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl01_WebpartId_299_WebpartId_299_txtSearch`
  - **HTML:** `<input name="ctl00$ctl00$ctl00$in..." type="text" id="ctl00_ctl00_ctl00_in..." class="js-liten-trigger-sea..." aria-label="Søketekst" placeholder="Hva kan vi hjelpe de..." data-handled="true">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.has-description.toplevel:nth-child(1)`
  - **HTML:** `<li class="toplevel has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.has-description.toplevel:nth-child(2)`
  - **HTML:** `<li class="toplevel has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.has-description.toplevel:nth-child(3)`
  - **HTML:** `<li class="toplevel has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.has-description.toplevel:nth-child(4)`
  - **HTML:** `<li class="toplevel has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.has-description.toplevel:nth-child(5)`
  - **HTML:** `<li class="toplevel has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.has-description.toplevel:nth-child(6)`
  - **HTML:** `<li class="toplevel has-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_45`
  - **HTML:** `<div class="webPart view-all--services" id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_45" style="display: block;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.wrapper-outer.zone-container:nth-child(4)`
  - **HTML:** `<div class=" zone-container wrapper-outer">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.wrapper-outer.zone-container:nth-child(5)`
  - **HTML:** `<div class=" zone-container wrapper-outer">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl06_WebpartId_55 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Aktuelt</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.container > ul`
  - **HTML:** `<ul>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.webPartBunnLink`
  - **HTML:** `<div class="webPartBunnLink"> <a id="ctl00_ctl00_ctl00_innhold_MidtSone_ctl06_WebpartId_55_WebpartId_55_rptItems_ctl01_ucDisplayControl_hlLinkAlle" class="MargLink" href="/aktuelt/">Alle aktuelle saker</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.wrapper-outer.zone-container:nth-child(7)`
  - **HTML:** `<div class=" zone-container wrapper-outer">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl10_WebpartId_49 > .webPartTittel`
  - **HTML:** `<h2 class="webPartTittel"> <span>Følg oss i sosiale medier</span> </h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#ctl00_ctl00_ctl00_innhold_ctl10_WebpartId_50`
  - **HTML:** `<div class="webPart contact-meta" id="ctl00_ctl00_ctl00_innhold_ctl10_WebpartId_50">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#vFact_audioFrame, #vfact_testaudio`
  - **HTML:** `<audio id="vfact_testaudio" controls=""> not supported</audio>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#vFact_audioFrame, #vfact_bkaudio`
  - **HTML:** `<audio id="vfact_bkaudio" controls=""> not supported</audio>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#vFact_audioFrame, h1`
  - **HTML:** `<h1>Her er framen</h1>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

