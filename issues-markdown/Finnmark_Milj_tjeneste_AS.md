# WCAG Violations Report for Finnmark Miljøtjeneste AS

**Timestamp:** 2027-01-01T19:55:12.263Z
**URL:** [https://www.fimil.no/](https://www.fimil.no/)
**Total Violations:** 6

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `.col-lg-4.col-print-4.col-md-6:nth-child(1) > .recyclecenter-article.list-view.card > a > .header.row > .col-xs-12 > h3`
- `article[data-articleid="349"] > a[target="_self"] > div > h3[itemprop="headline"]`

### Form elements should have a visible label

- **Impact:** serious
- **Description:** Ensure that every form element has a visible label and is not solely labeled using hidden labels, or the title or aria-describedby attributes
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright
- **Tags:** cat.forms, best-practice
- **Count:** 1

#### Affected Elements:

- `#placeholder-content-1 > .container-fluid > .row > .small-searchinput.simple-search.front-search > .tile-content > .search[action="https://www.fimil.no/sok/"][method="get"] > .searchfield > .row > .textinput > input[placeholder="Hva kan vi hjelpe deg med?"][title="Hva kan vi hjelpe deg med?"][name="q"]`

### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `html`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.quick-mode`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 4

#### Affected Elements:

- `a[href="#placeholder-collapse-top-1"]`
- `a[href$="fimil.no/"]`
- `.facebook_link`
- `.col-sm-6.col-xs-12:nth-child(5) > a[href$="mailto:fimil@fimil.no"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 26

#### Affected Elements:

- `#billboard-2075`
- `#placeholder-content-1 > .container-fluid > .row > .small-searchinput.simple-search.front-search > .tile-content > .search[action="https://www.fimil.no/sok/"][method="get"] > .searchfield > .row > .textinput`
- `#sortere-soke-privat-inline-title`
- `#soke-privat-search-for`
- `#tile-2260 > .tile-content > .top-content`
- `.col-lg-4.col-print-4.col-md-6:nth-child(1) > .recyclecenter-article.list-view.card > a > .header.row`
- `.col-lg-4.col-print-4.col-md-6:nth-child(1) > .recyclecenter-article.list-view.card > a > .openinghours-container`
- `.col-lg-4.col-print-4.col-md-6:nth-child(2) > .recyclecenter-article.list-view.card > a > .header.row`
- `.col-lg-4.col-print-4.col-md-6:nth-child(2) > .recyclecenter-article.list-view.card > a > .openinghours-container`
- `.col-lg-4.col-print-4.col-md-6:nth-child(3) > .recyclecenter-article.list-view.card > a > .header.row`
- `.col-lg-4.col-print-4.col-md-6:nth-child(3) > .recyclecenter-article.list-view.card > a > .openinghours-container`
- `.col-lg-4.col-print-4.col-md-6:nth-child(4) > .recyclecenter-article.list-view.card > a > .header.row`
- `.col-lg-4.col-print-4.col-md-6:nth-child(4) > .recyclecenter-article.list-view.card > a > .openinghours-container`
- `.col-lg-4.col-print-4.col-md-6:nth-child(5) > .recyclecenter-article.list-view.card > a > .header.row`
- `.col-lg-4.col-print-4.col-md-6:nth-child(5) > .recyclecenter-article.list-view.card > a > .openinghours-container`
- `.col-lg-4.col-print-4.col-md-6:nth-child(6) > .recyclecenter-article.list-view.card > a > .header.row`
- `.col-lg-4.col-print-4.col-md-6:nth-child(6) > .recyclecenter-article.list-view.card > a > .openinghours-container`
- `#placeholder-content-5`
- `h2`
- `.col-sm-6.col-xs-12:nth-child(2) > p`
- `.col-sm-6.col-xs-12:nth-child(3) > p`
- `.col-sm-6.col-xs-12:nth-child(4) > p`
- `.col-sm-6.col-xs-12:nth-child(5) > p`
- `#body-22 > p`
- `.privacy-link`
- `.colofon`
