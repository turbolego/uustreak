# WCAG Violations Report for Nordfjord miljøverk IKS

**Timestamp:** 2027-01-02T05:32:21.122Z
**URL:** [https://www.nomil.no/](https://www.nomil.no/)
**Total Violations:** 5

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 31

#### Affected Elements:

- `.elementor-button-text`
- `.page-item-1222 > a`
- `.page-item-2182 > a`
- `.page-item-758 > a`
- `.page-item-739 > a`
- `.page-item-2636 > a`
- `.page-item-767 > a`
- `.page-item-763 > a`
- `.page-item-754 > a`
- `.page-item-715 > a`
- `.page-item-1228 > a`
- `.page-item-355 > a`
- `.page-item-277 > a`
- `.page-item-289 > a`
- `.page-item-397 > a`
- `.page-item-724 > a`
- `.page-item-727 > a`
- `.page-item-688 > a`
- `.page-item-700 > a`
- `.page-item-694 > a`
- `.page-item-704 > a`
- `.page-item-733 > a`
- `.page-item-709 > a`
- `.page-item-1693 > a`
- `.page-item-15726 > a`
- `.page-item-349 > a`
- `.page-item-680 > a`
- `.page-item-343 > a`
- `a[href$="mailto:post@nomil.no"]`
- `a:nth-child(6)`
- `.site-info > div > a`

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 3

#### Affected Elements:

- `h1`
- `.cycle-slide-active > .slider-meta > .slider-title`
- `.cycle-slide-active > .slider-meta > h4`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 4

#### Affected Elements:

- `.cycle-slide-active > .slider-meta > .slider-title`
- `#text-17 > .textwidget > h6`
- `#text-6 > .textwidget > h6:nth-child(1)`
- `#text-7 > .textwidget > h6`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 4

#### Affected Elements:

- `a[rel="home"][title=""][href$="nomil.no/"]`
- `.slide-next`
- `.slide-prev`
- `.site-info > a[title=""][href$="nomil.no/"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- `.cycle-slide-active`
- `#featured_pages`
