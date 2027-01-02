# WCAG Violations Report for Etablerersenteret Agder IKS

**Timestamp:** 2027-01-02T05:16:32.652Z
**URL:** [https://www.drivagder.no/](https://www.drivagder.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 5

#### Affected Elements:

- `#CybotCookiebotDialogBodyEdgeMoreDetailsLink`
- `#mw_b4nujv4iyhv_webinargeek,.py-1\.5`
- `#mw_b4nujv4iyhv_webinargeek,.shadow-md.list-none.rounded-lg:nth-child(1) > .bg-surface.p-4.h-full > .text-gray-3.text-sm`
- `#mw_b4nujv4iyhv_webinargeek,.shadow-md.list-none.rounded-lg:nth-child(2) > .bg-surface.p-4.h-full > .text-gray-3.text-sm`
- `#hs-form-iframe-0, .hs-button`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- `.accordion-item:nth-child(1) > .accordion-item__title-wrapper[data-sqsp-accordion-block-item-title=""]`
- `#block-8b97d9ff530728c162d2 > .sqs-block-content > .sqs-text-block-container > .sqs-html-content[data-sqsp-text-block-content=""] > h4`
- `#block-124e80ac1273313065c4 > .sqs-block-content > .sqs-text-block-container > .sqs-html-content[data-sqsp-text-block-content=""] > h4`

### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 2

#### Affected Elements:

- `#mw_b4nujv4iyhv_webinargeek,ul[aria-label="Kommende webinarer"]`
- `#mw_b4nujv4iyhv_webinargeek,ul[aria-label="Webinarer på forespørsel"]`

### <li> elements must be contained in a <ul> or <ol>

- **Impact:** serious
- **Description:** Ensure <li> elements are used semantically
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 3

#### Affected Elements:

- `#mw_b4nujv4iyhv_webinargeek,ul[aria-label="Kommende webinarer"] > .opacity-100.relative:nth-child(1) > .list-none.shadow-md.rounded-lg`
- `#mw_b4nujv4iyhv_webinargeek,.opacity-100.relative:nth-child(2) > .list-none.shadow-md.rounded-lg`
- `#mw_b4nujv4iyhv_webinargeek,ul[aria-label="Webinarer på forespørsel"] > .opacity-100.relative > .list-none.shadow-md.rounded-lg`
