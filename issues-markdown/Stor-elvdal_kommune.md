# WCAG Violations Report for Stor-elvdal kommune

**Timestamp:** 2026-12-27T05:20:47.222Z
**URL:** [https://www.stor-elvdal.kommune.no/](https://www.stor-elvdal.kommune.no/)
**Total Violations:** 8

## Violation Details

### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 2

#### Affected Elements:

- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-eedd745c-2`

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- `.logo`

### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- `html`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, html`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, html`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `header`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 22

#### Affected Elements:

- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-eedd745c-3`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(1) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(2) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(3) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(4) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(5) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(6) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(7) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(8) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(9) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(10) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(11) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(12) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(13) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(14) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(15) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(16) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(17) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(18) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, article:nth-child(19) > .sc-3f5cf1a9-2.fPgjcH > .sc-3f5cf1a9-11.jxNMRG`
- `a[data-id="234"]`
- `a[data-id="235"]`

### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- `html`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, html`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, html`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 44

#### Affected Elements:

- `.ac-banner-field--search-box > .ac-banner-field-header`
- `.ac-banner-field--search-box > .ac-banner-field-footer`
- `.frontpage-top`
- `.frontpage-focus-field`
- `.webPartTittel`
- `.container > ul`
- `.webPartBunnLink`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, div:nth-child(4) > div > div:nth-child(1) > .sc-92d550d1-0.cvszcc > .sc-92d550d1-1.kIMNTn`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, div:nth-child(4) > div > div:nth-child(1) > .sc-92d550d1-0.cvszcc > .sc-92d550d1-2.dSiEdz > img[alt="Bildet er uten bildeforklaring"][loading="lazy"][width="400"]`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, div:nth-child(2) > .sc-92d550d1-0.cvszcc > .sc-92d550d1-1.kIMNTn`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, div:nth-child(2) > .sc-92d550d1-0.cvszcc > .sc-92d550d1-2.dSiEdz > img[alt="Bildet er uten bildeforklaring"][loading="lazy"][width="400"]`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, div:nth-child(3) > .sc-92d550d1-0.cvszcc > .sc-92d550d1-1.kIMNTn`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, div:nth-child(3) > .sc-92d550d1-0.cvszcc > .sc-92d550d1-2.dSiEdz > img[loading="lazy"][width="400"][height="250"]`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-ffbea1fe-0 > .sc-92d550d1-0.cvszcc:nth-child(1) > .sc-92d550d1-1.kIMNTn`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-ffbea1fe-0 > .sc-92d550d1-0.cvszcc:nth-child(1) > .sc-92d550d1-2.dSiEdz > img[alt="Bildet er uten bildeforklaring"][loading="lazy"][width="400"]`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-92d550d1-0.cvszcc:nth-child(2) > .sc-92d550d1-1.kIMNTn`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-92d550d1-0.cvszcc:nth-child(2) > .sc-92d550d1-2.dSiEdz > img[alt="Bildet er uten bildeforklaring"][loading="lazy"][width="400"]`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-92d550d1-0.cvszcc:nth-child(3) > .sc-92d550d1-1.kIMNTn`
- `div[data-id="widget-59"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-92d550d1-0.cvszcc:nth-child(3) > .sc-92d550d1-2.dSiEdz > img[alt="Bildet er uten bildeforklaring"][loading="lazy"][width="400"]`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .sc-7a6549a8-0`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(1) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .eEhJKC.sc-7008ad0c-2[scale="0.75"]:nth-child(2) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .eSaJHT.sc-7008ad0c-2[scale="1"]:nth-child(3) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .esmnbR > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .eSaJHT.sc-7008ad0c-2[scale="1"]:nth-child(5) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .eEhJKC.sc-7008ad0c-2[scale="0.75"]:nth-child(6) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(7) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(8) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(9) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(10) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(11) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(12) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(13) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(14) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(15) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(16) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(17) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(18) > .cm-visually-hidden`
- `div[data-id="widget-60"] > .client-content-widget--simple-codeblock.client-content-widget > iframe, .fHSBaB.sc-7008ad0c-2[scale="0.5"]:nth-child(19) > .cm-visually-hidden`
- `div[data-id="55"]`
- `div[data-id="56"]`
- `div[data-id="21"]`
- `div[data-id="20"]`
- `.container-floating-notifications`
