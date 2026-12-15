# WCAG Violations Report for Fjord1 ASA

**Timestamp:** 2026-12-15T21:41:16.730Z
**URL:** [https://www.fjord1.no/](https://www.fjord1.no/)
**Total Violations:** 2

## Violation Details

### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.route-search-component`
  - **HTML:** `<div role="button" tabindex="0" class="route-search-component ">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 24

#### Affected Elements:

- **Target:** `.d-none`
  - **HTML:** `<div class="language-selector d-none d-md-block"> <a href="https://www.fjord1.no/eng"> In English </a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bm-urgent_message`
  - **HTML:** `<div class="bm-block bm-urgent_message bm-vt-default ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.whitespace-bottom-medium > .container > .justify-content-xl-center.row > .col.col-xl-10 > .inner-container > .bm-title.bm-vt-title.bm-block`
  - **HTML:** `<div class="bm-block bm-title bm-vt-title "> <div class="inner-container "> <h2 class="title"> Kjøp billett til ekspressbåtane! </h2> </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bm-rich_text`
  - **HTML:** `<div class="bm-block bm-rich_text bm-vt-rich_text "> <div class="inner-container "> <p>Her bestiller du billett til ekspressbåtrutene mellom Bergen, Nordfjord og Sogn.</p> </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, #\:r6\:-label`
  - **HTML:** `<label class="MuiFormLabel-root Mu..." data-shrink="true" for=":r6:" id=":r6:-label">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, .css-pagp4d > .css-ncvzr7.MuiInputBase-root.MuiOutlinedInput-root > .MuiInputAdornment-positionStart.css-xzo7b7.MuiInputAdornment-root > .notranslate`
  - **HTML:** `<span class="notranslate">​</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, #\:r6\:`
  - **HTML:** `<select class="MuiNativeSelect-select MuiNativeSelect-outlined MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputSizeSmall MuiInputBase-inputAdornedStart css-1kt44xu" aria-invalid="false" id=":r6:"><option value="Oneway">Ein veg<…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, #\:r7\:-label`
  - **HTML:** `<label class="MuiFormLabel-root Mu..." data-shrink="true" for=":r7:" id=":r7:-label">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, .lh-origin-field > .css-ncvzr7.MuiInputBase-root.MuiOutlinedInput-root > .MuiInputAdornment-positionStart.css-xzo7b7.MuiInputAdornment-root > .notranslate`
  - **HTML:** `<span class="notranslate">​</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, #\:r7\:`
  - **HTML:** `<select class="MuiNativeSelect-select MuiNativeSelect-outlined MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputSizeSmall MuiInputBase-inputAdornedStart css-1kt44xu" aria-invalid="false" id=":r7:" data-testid="reservation-travel…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, #\:r8\:-label`
  - **HTML:** `<label class="MuiFormLabel-root Mu..." data-shrink="true" for=":r8:" id=":r8:-label">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, .lh-destination-field > .css-ncvzr7.MuiInputBase-root.MuiOutlinedInput-root > .MuiInputAdornment-positionStart.css-xzo7b7.MuiInputAdornment-root > .notranslate`
  - **HTML:** `<span class="notranslate">​</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, #\:r8\:`
  - **HTML:** `<select class="MuiNativeSelect-select MuiNativeSelect-outlined MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputSizeSmall MuiInputBase-inputAdornedStart css-1kt44xu" aria-invalid="false" id=":r8:" data-testid="reservation-travel…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, #\:r9\:-label`
  - **HTML:** `<label class="MuiFormLabel-root Mu..." data-shrink="true" for=":r9:" id=":r9:-label">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, .MuiInputBase-adornedEnd > .MuiInputAdornment-positionStart.css-xzo7b7.MuiInputAdornment-root > .notranslate`
  - **HTML:** `<span class="notranslate">​</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, #\:r9\:`
  - **HTML:** `<input aria-invalid="false" autocomplete="off" id=":r9:" placeholder="DD.MM.YYYY" readonly="" type="text" inputmode="text" class="MuiInputBase-input M..." value="16.12.2026">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, #\:rb\:-label`
  - **HTML:** `<label class="MuiFormLabel-root Mu..." data-shrink="true" for=":rb:" id=":rb:-label">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, .css-1w14nu7 > .MuiInputAdornment-positionStart.css-xzo7b7.MuiInputAdornment-root > .notranslate`
  - **HTML:** `<span class="notranslate">​</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#lh-book-card, #\:rb\:`
  - **HTML:** `<div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="dialog" aria-labelledby=":rb:-label :rb:" id=":rb:" title="1 × Vaksen 18+" class="MuiSelect-select Mui...">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bm-button`
  - **HTML:** `<div class="bm-block bm-button bm-vt-button ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bm-trafficmessages`
  - **HTML:** `<div class="bm-block bm-trafficmessages bm-vt-default traffic-messages--list">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bm-column.bm-vt-column.bg-color-secondary`
  - **HTML:** `<div class="bm-block bm-column bm-vt-column bg-color-secondary">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bm-html_snippet.bm-vt-html_snippet.bm-block:nth-child(6)`
  - **HTML:** `<div class="bm-block bm-html_snippet bm-vt-html_snippet ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.zone-footer`
  - **HTML:** `<section class="zone zone-footer">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

