# WCAG Violations Report for De samiske videregående skoler, Karasjok og Kautokeino

**Timestamp:** 2027-01-02T05:14:04.123Z
**URL:** [https://samiskvgskarasjok.arena.axiell.com/#/](https://samiskvgskarasjok.arena.axiell.com/#/)
**Total Violations:** 6

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- `#navigation > ul > .search-link[role="search"]`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 7

#### Affected Elements:

- `a[href$="vi-anbefaler"] > .no-gradient.grid-spot-image > .none-white.grid-spot-gradient > .grid-spot-fade > .grid-spot-title`
- `.grid-spot-text > span`
- `.grid-spot:nth-child(4) > .grid-spot-link[target="_self"] > .no-gradient.grid-spot-image > .none-white.grid-spot-gradient > .grid-spot-fade > .grid-spot-title`
- `.none-white.grid-spot-gradient > .grid-spot-fade > .grid-spot-text > p:nth-child(1) > span`
- `.no-gradient.grid-spot-image > .dark.grid-spot-gradient > .grid-spot-fade > .grid-spot-title`
- `.dark.grid-spot-gradient > .grid-spot-fade > .grid-spot-text > p:nth-child(1) > span`
- `p:nth-child(2) > span`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 2

#### Affected Elements:

- `img[data-fileentryid="824994"]`
- `img[data-fileentryid="824912"]`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#navigation > ul > .search-link[role="search"]`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- `.municipal > a[href$="www.sami.vgs.no"]`

### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- `#navigation > ul`
