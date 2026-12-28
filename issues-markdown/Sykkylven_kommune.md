# WCAG Violations Report for Sykkylven kommune

**Timestamp:** 2026-12-28T07:48:44.428Z
**URL:** [https://www.sykkylven.com/](https://www.sykkylven.com/)
**Total Violations:** 2

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.site-footer__col:nth-child(1) > h4`
  - **HTML:** `<h4 class="site-footer__col-title">Oppdag</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Links must be distinguishable without relying on color

- **Impact:** serious
- **Description:** Ensure links are distinguished from surrounding text in a way that does not rely on color
- **Source:** Embedded code from Cookie Script
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright
- **Tags:** cat.color, wcag2a, wcag141, TTv5, TT13.a, EN-301-549, EN-9.1.4.1, RGAAv4, RGAA-10.6.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#cookiescript_readmore`
  - **HTML:** `<a id="cookiescript_readmore" data-cs-i18n-text="{"no":"Personvernerkl\u00e6ring"}" data-cs-i18n-url="{"no":"https:\/\/www.sykkylven.com\/personvern"}" target="_blank" aria-label="Personvernerklæring, opens a new window" href="https://www.…`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 1.64:1 with the surrounding text. (Minimum contrast is 3:1, link text: #455230, surrounding text: #2d2d2d) The link has no styling (such as underline) to distinguish it …

