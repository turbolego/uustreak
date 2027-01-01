# WCAG Violations Report for Mjøsanker AS

**Timestamp:** 2027-01-01T20:09:38.866Z
**URL:** [https://mjosanker.no/](https://mjosanker.no/)
**Total Violations:** 4

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.col:nth-child(1) > .card.border-0 > .p-0.card-body > h5`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 6

#### Affected Elements:

- `.col:nth-child(1) > .card.border-0 > .p-0.card-body > .stretched-link > img[decoding="async"]`
- `.col:nth-child(2) > .card.border-0 > .p-0.card-body > .stretched-link > img[decoding="async"]`
- `.stretched-link[alt="Så hekker vi på Mjøsa"] > img[decoding="async"]`
- `.stretched-link[alt="God inkludering på Sirkula"] > img[decoding="async"]`
- `.col:nth-child(5) > .card.border-0 > .p-0.card-body > .stretched-link > img[decoding="async"]`
- `.col:nth-child(6) > .card.border-0 > .p-0.card-body > .stretched-link > img[decoding="async"]`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 6

#### Affected Elements:

- `.col:nth-child(1) > .card.border-0 > .p-0.card-body > .stretched-link`
- `.col:nth-child(2) > .card.border-0 > .p-0.card-body > .stretched-link`
- `.stretched-link[alt="Så hekker vi på Mjøsa"]`
- `.stretched-link[alt="God inkludering på Sirkula"]`
- `.col:nth-child(5) > .card.border-0 > .p-0.card-body > .stretched-link`
- `.col:nth-child(6) > .card.border-0 > .p-0.card-body > .stretched-link`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- `.skip-link`
- `#wrapper-footer-widgets`
