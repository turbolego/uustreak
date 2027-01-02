# WCAG Violations Report for Gudbrandsdal Krisesenter interkommunalt selskap

**Timestamp:** 2027-01-02T05:20:04.068Z
**URL:** [https://gudbrandsdal-krisesenter.no/](https://gudbrandsdal-krisesenter.no/)
**Total Violations:** 6

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 4

#### Affected Elements:

- `.hasChildren[role="link"]:nth-child(2)`
- `.hasChildren[role="link"]:nth-child(3)`
- `.hasChildren[role="link"]:nth-child(4)`
- `.hasChildren[role="link"]:nth-child(6)`

### ARIA hidden element must not be focusable or contain focusable elements

- **Impact:** serious
- **Description:** Ensure aria-hidden elements are not focusable nor contain focusable elements
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-hidden-focus?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-10.8.1
- **Count:** 3

#### Affected Elements:

- `.slide[data-firstslide="true"][aria-hidden="true"]`
- `.slide[aria-hidden="true"]:nth-child(4)`
- `.slide[aria-hidden="true"]:nth-child(5)`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 8

#### Affected Elements:

- `a[href="tel:+4741481220"]`
- `.bodytext:nth-child(5) > a[rel="noopener"][data-track-action="link_clicked"][target="_blank"]`
- `a[href$="dinutvei.no/"]`
- `.bodytext:nth-child(7) > a[data-track-action="file_download"][data-track-event="click"]`
- `span:nth-child(2) > a[data-track-action="file_download"][data-track-event="click"]`
- `a[href$="Ukraina.pdf"]`
- `h1 > a[data-track-action="link_clicked"][data-track-event="click"] > span`
- `a[href$="hjemmesidehuset.no/"]`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `h5`
- `#m7514 > h3`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- `#m2211`

### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- `.navContainer`
