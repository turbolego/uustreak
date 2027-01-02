# WCAG Violations Report for Østre Viken Kommunerevisjon IKS

**Timestamp:** 2027-01-02T05:37:00.587Z
**URL:** [https://www.ovkr.no/](https://www.ovkr.no/)
**Total Violations:** 7

## Violation Details

### Elements must only use supported ARIA attributes

- **Impact:** critical
- **Description:** Ensure an element's role supports its ARIA attributes
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 2

#### Affected Elements:

- `a[title=" Nyheter  links"]`
- `.hasChildren[role="link"]:nth-child(3) > .dropIco`

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 2

#### Affected Elements:

- `.active`
- `.hasChildren[role="link"]:nth-child(3)`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 6

#### Affected Elements:

- `iframe[powrindex="0"], div[data-approved-index="5"] > div > .postBody > .postCaption.fitText`
- `iframe[powrindex="0"], div[data-approved-index="5"] > div > .postBody > .postCaption.fitText > .postCaptionDate`
- `iframe[powrindex="1"], div[data-approved-index="4"] > div > .postBody > .postCaption.fitText`
- `iframe[powrindex="1"], div[data-approved-index="4"] > div > .postBody > .postCaption.fitText > .postCaptionDate`
- `iframe[powrindex="1"], div[data-approved-index="5"] > div > .postBody > .postCaption.fitText`
- `iframe[powrindex="1"], div[data-approved-index="5"] > div > .postBody > .postCaption.fitText > .postCaptionDate`

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 3

#### Affected Elements:

- `iframe[powrindex="0"], h2`
- `iframe[powrindex="1"], h2`
- `iframe[powrindex="2"], h2`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 2

#### Affected Elements:

- `.skipNavigationLink`
- `#m2211`

### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- `.navContainer`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `.skipNavigation`
