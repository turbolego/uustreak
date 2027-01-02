# WCAG Violations Report for Indre Agder og Telemark avfallsselskap IKS

**Timestamp:** 2027-01-02T05:25:38.470Z
**URL:** [https://www.iata.no/?lang=no_NO](https://www.iata.no/?lang=no_NO)
**Total Violations:** 9

## Violation Details

### ARIA input fields must have an accessible name

- **Impact:** serious
- **Description:** Ensure every ARIA input field has an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-input-field-name?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, TTv5, TT5.c, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.1.1
- **Count:** 1

#### Affected Elements:

- `.slick-track`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 4

#### Affected Elements:

- `.tile:nth-child(2) > .infoCircle > a`
- `.tile:nth-child(3) > .infoCircle > a`
- `.tile:nth-child(4) > .infoCircle > a`
- `.btn`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `article[data-articleid="401"] > a[target="_self"] > div > h3`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- `.companyLogo > img`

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

- `.container > .quick-mode.nav-inline.standard-menu`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 10

#### Affected Elements:

- `a[href="#placeholder-collapse-top-1"]`
- `.col-xs-6.col-md-3.shortcut_button:nth-child(1) > .button-wrapper > .col-xs-12[target="_self"]`
- `.col-xs-6.col-md-3.shortcut_button:nth-child(2) > .button-wrapper > .col-xs-12[target="_self"]`
- `.col-xs-6.col-md-3.shortcut_button:nth-child(3) > .button-wrapper > .col-xs-12[target="_self"]`
- `.col-xs-6.col-md-3.shortcut_button:nth-child(4) > .button-wrapper > .col-xs-12[target="_self"]`
- `.col-xs-6.col-md-3.shortcut_button:nth-child(5) > .button-wrapper > .col-xs-12[target="_self"]`
- `.col-xs-6.col-md-3.shortcut_button:nth-child(6) > .button-wrapper > .col-xs-12[target="_self"]`
- `.col-xs-6.col-md-3.shortcut_button:nth-child(7) > .button-wrapper > .col-xs-12[target="_self"]`
- `.facebook_link`
- `a[itemprop="url"]`

### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- `.article-wrapper`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 17

#### Affected Elements:

- `.logo`
- `#openingHours`
- `#shortcut_header`
- `#tile-2078 > .tile-content > .top-content`
- `article[data-articleid="401"] > a[target="_self"] > figure`
- `article[data-articleid="401"] > a[target="_self"] > div > h3`
- `article[data-articleid="401"] > a[target="_self"] > div > .digest[itemprop="description"]`
- `article[data-articleid="346"] > a[target="_self"] > figure`
- `article[data-articleid="346"] > a[target="_self"] > div > h3`
- `article[data-articleid="346"] > a[target="_self"] > div > .digest[itemprop="description"]`
- `article[data-articleid="320"] > a[target="_self"] > figure`
- `article[data-articleid="320"] > a[target="_self"] > div > h3`
- `article[data-articleid="320"] > a[target="_self"] > div > .digest[itemprop="description"]`
- `.bottomlink`
- `.clickable`
- `.contactInfoBannerTile`
- `#coretrek-footer`
