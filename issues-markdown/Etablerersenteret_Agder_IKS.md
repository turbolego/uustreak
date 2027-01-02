# WCAG Violations Report for Etablerersenteret Agder IKS

**Timestamp:** 2027-01-02T05:16:32.652Z
**URL:** [https://www.drivagder.no/](https://www.drivagder.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 5

#### Affected Elements:

- **Target:** `#CybotCookiebotDialogBodyEdgeMoreDetailsLink`
  - **HTML:** `<a id="CybotCookiebotDialogBodyEdgeMoreDetailsLink" href="#" class="">Detaljer</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.89 (foreground color: #faad1c, background color: #ffffff, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#mw_b4nujv4iyhv_webinargeek, .py-1\.5`
  - **HTML:** `<div class="flex items-center border-outline rounded-lg w-max py-1.5 px-2.5 [&amp;_svg]:mr-2.5 [&amp;_svg]:text-xl border-0 [&amp;_svg]:text-current text-sm font-medium bg-outline text-surface">Serier</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.26 (foreground color: #faf8ff, background color: #6375ac, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#mw_b4nujv4iyhv_webinargeek, .shadow-md.list-none.rounded-lg:nth-child(1) > .bg-surface.p-4.h-full > .text-gray-3.text-sm`
  - **HTML:** `<p class="text-sm text-gray-3">torsdag 11 februar 2027 - 09.00 CET</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.23 (foreground color: #8b8b8b, background color: #faf8ff, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#mw_b4nujv4iyhv_webinargeek, .shadow-md.list-none.rounded-lg:nth-child(2) > .bg-surface.p-4.h-full > .text-gray-3.text-sm`
  - **HTML:** `<p class="text-sm text-gray-3">torsdag 11 februar 2027 - 20.00 CET</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.23 (foreground color: #8b8b8b, background color: #faf8ff, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#hs-form-iframe-0, .hs-button`
  - **HTML:** `<input type="submit" class="hs-button primary large" value="Send ">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.56 (foreground color: #ffffff, background color: #ff7a59, font size: 9.0pt (12px), font weight: bold). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- **Target:** `.accordion-item:nth-child(1) > .accordion-item__title-wrapper[data-sqsp-accordion-block-item-title=""]`
  - **HTML:** `<h4 class="accordion-item__title-wrapper preFlex" data-sqsp-accordion-block-item-title="" style="transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1); transition-duration: 0.65s;">`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#block-8b97d9ff530728c162d2 > .sqs-block-content > .sqs-text-block-container > .sqs-html-content[data-sqsp-text-block-content=""] > h4`
  - **HTML:** `<h4 style="white-space: pre-wrap; transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1); transition-duration: 0.65s;" class="preFlex">`
  - **Failure summary:** Fix any of the following: Heading order invalid

- **Target:** `#block-124e80ac1273313065c4 > .sqs-block-content > .sqs-text-block-container > .sqs-html-content[data-sqsp-text-block-content=""] > h4`
  - **HTML:** `<h4 style="white-space: pre-wrap; transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1); transition-duration: 0.65s;" class="preFlex">Driv Agders rådgivere er klare til å hjelpe deg med dine etableringsutfordringer. Har du spørsmål? I…`
  - **Failure summary:** Fix any of the following: Heading order invalid


### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 2

#### Affected Elements:

- **Target:** `#mw_b4nujv4iyhv_webinargeek, ul[aria-label="Kommende webinarer"]`
  - **HTML:** `<ul aria-label="Kommende webinarer" class="repeat-grid repeat-grid-fill gap-4 transition-all duration-300" style="--min-item-width: 330px;">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: div

- **Target:** `#mw_b4nujv4iyhv_webinargeek, ul[aria-label="Webinarer på forespørsel"]`
  - **HTML:** `<ul aria-label="Webinarer på forespørsel" class="repeat-grid repeat-grid-fill gap-4 transition-all duration-300" style="--min-item-width: 330px;">`
  - **Failure summary:** Fix all of the following: List element has direct children that are not allowed: div


### <li> elements must be contained in a <ul> or <ol>

- **Impact:** serious
- **Description:** Ensure <li> elements are used semantically
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 3

#### Affected Elements:

- **Target:** `#mw_b4nujv4iyhv_webinargeek, ul[aria-label="Kommende webinarer"] > .opacity-100.relative:nth-child(1) > .list-none.shadow-md.rounded-lg`
  - **HTML:** `<li class="relative list-none flex h-full flex-col overflow-hidden rounded-lg shadow-md">`
  - **Failure summary:** Fix any of the following: List item does not have a <ul> or <ol> parent element. Ensure the <li> is a direct child of a <ul> or <ol>, or that the parent has role="list".

- **Target:** `#mw_b4nujv4iyhv_webinargeek, .opacity-100.relative:nth-child(2) > .list-none.shadow-md.rounded-lg`
  - **HTML:** `<li class="relative list-none flex h-full flex-col overflow-hidden rounded-lg shadow-md">`
  - **Failure summary:** Fix any of the following: List item does not have a <ul> or <ol> parent element. Ensure the <li> is a direct child of a <ul> or <ol>, or that the parent has role="list".

- **Target:** `#mw_b4nujv4iyhv_webinargeek, ul[aria-label="Webinarer på forespørsel"] > .opacity-100.relative > .list-none.shadow-md.rounded-lg`
  - **HTML:** `<li class="relative list-none flex h-full flex-col overflow-hidden rounded-lg shadow-md">`
  - **Failure summary:** Fix any of the following: List item does not have a <ul> or <ol> parent element. Ensure the <li> is a direct child of a <ul> or <ol>, or that the parent has role="list".

