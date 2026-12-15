# WCAG Violations Report for Scandic Hotels AS

**Timestamp:** 2026-12-15T21:30:56.760Z
**URL:** [https://www.scandichotels.com/no](https://www.scandichotels.com/no)
**Total Violations:** 5

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.dyJZCG_size-lg.dyJZCG_variant-text.WuwJsW_Body-Paragraph-mdBold > ._86uaVq_wrapper > .i4iVga_checkbox.i4iVga_sm`
  - **HTML:** `<label aria-expanded="false" id="react-aria8975813872-_r_a1_" data-react-aria-pressable="true" class="i4iVga_checkbox i4iVga_sm" data-rac="">`
  - **Failure summary:** Fix all of the following: ARIA attribute is not allowed: aria-expanded="false"


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `#_R_135fiuicqbsnpfivb_-panel-tilbud-discount-2-2 > .psPvKW_root.twGzPG_carousel[aria-roledescription="carousel"] > .psPvKW_viewport > .psPvKW_container > .psPvKW_item[aria-hidden="false"][aria-roledescription="slide"]:nth-child(1) > .iL1q4W_link > article > .iL1q4W_content > h4`
  - **HTML:** `<h4 class="WuwJsW_Title-Subtitle-md">Adventskalender - luke 3</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `a[href$="scandic-hotels"] > article > .iL1q4W_content > h4`
  - **HTML:** `<h4 class="WuwJsW_Title-Subtitle-md">Scandic Hotels</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 2

#### Affected Elements:

- **Target:** `#react-aria8975813872-_r_95_`
  - **HTML:** `<button type="button" tabindex="0" data-react-aria-pressable="true" aria-labelledby="bookingWidgetDatePickerLabel" aria-haspopup="dialog" aria-expanded="false" aria-controls="datePickerPopover" class="wt7Aiq_triggerButton WuwJsW_Body-Parag…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#react-aria8975813872-_r_97_`
  - **HTML:** `<button type="button" tabindex="0" data-react-aria-pressable="true" aria-labelledby="rooms-and-guests" aria-haspopup="dialog" aria-expanded="false" aria-controls="guestsPopover" class="XTx5Fa_triggerButton WuwJsW_Body-Paragraph-mdRegular" …`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.wWrYrG_container > .dyJZCG_size-lg.dyJZCG_variant-text.WuwJsW_Body-Paragraph-mdBold`
  - **HTML:** `<button type="button" tabindex="0" aria-expanded="false" id="react-aria8975813872-_r_a1_" data-react-aria-pressable="true" class="dyJZCG_button dyJZCG_variant-text dyJZCG_size-lg WuwJsW_Body-Paragraph-mdBold" data-rac="">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `#skip-link`
  - **HTML:** `<a id="skip-link" href="#main-content" class="Kdng7q_skipLink"><p class="WuwJsW_Body-Paragraph-mdBold">Gå til hovedinnhold</p></a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.SapCNa_textWrapper`
  - **HTML:** `<div class="SapCNa_textWrapper"><h2 class="WuwJsW_Body-Paragraph-mdBold">Vær oppmerksom på phishingforsøk</h2><p class="WuwJsW_Body-Paragraph-mdRegular">Hvis du mottar en mistenkelig melding eller telefonsamtale, ikke klikk på lenker og ik…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.fKfqvq_alertSidepeek > .sr-only`
  - **HTML:** `<div class="sr-only">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

