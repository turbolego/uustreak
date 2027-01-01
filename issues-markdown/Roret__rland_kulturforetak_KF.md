# WCAG Violations Report for Roret Ørland kulturforetak KF

**Timestamp:** 2027-01-01T20:17:46.980Z
**URL:** [https://orlandkultursenter.no/](https://orlandkultursenter.no/)
**Total Violations:** 9

## Violation Details

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 6

#### Affected Elements:

- `.search-button`
- `.menu-button`
- `.CoverFlow > .card-container > .navigation > .is-large:nth-child(1)`
- `.CoverFlow > .card-container > .navigation > .is-large:nth-child(2)`
- `.calendar > .card-container > .navigation > .is-large:nth-child(1)`
- `.calendar > .card-container > .navigation > .is-large:nth-child(2)`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 13

#### Affected Elements:

- `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
- `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
- `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
- `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
- `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
- `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
- `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
- `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
- `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
- `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
- `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
- `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
- `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(4)`

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- `.CoverFlow > .title`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.is-md-4.is-xs-6.is-lg-3:nth-child(1) > .QuickLinksCard[target=""] > h3`

### <html> element must have a lang attribute

- **Impact:** serious
- **Description:** Ensure every HTML document has a lang attribute
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright
- **Tags:** cat.language, wcag2a, wcag311, TTv5, TT11.a, EN-301-549, EN-9.3.1.1, ACT, RGAAv4, RGAA-8.3.1
- **Count:** 1

#### Affected Elements:

- `html`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 9

#### Affected Elements:

- `a[href$="bokprat-c3r7day"] > img`
- `.LandscapeCard:nth-child(2) > .landscapeCard-image > a > img`
- `.LandscapeCard:nth-child(3) > .landscapeCard-image > a > img`
- `.is-md-4.is-xs-6.is-lg-3:nth-child(1) > .QuickLinksCard[target=""] > .icon`
- `.is-md-4.is-xs-6.is-lg-3:nth-child(2) > .QuickLinksCard[target=""] > .icon`
- `a[href$="mobileapp"] > .icon`
- `.QuickLinksCard[href$="orland.no/"][target=""] > .icon`
- `a[target="_blank"]:nth-child(1) > img`
- `a[target="_blank"]:nth-child(2) > img`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.filter`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 11

#### Affected Elements:

- `.container > .logo[href="/"]`
- `.landscapeCard-image > a[href$="bokprat-c3r7day"]`
- `.LandscapeCard:nth-child(2) > .landscapeCard-image > a`
- `.LandscapeCard:nth-child(3) > .landscapeCard-image > a`
- `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
- `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
- `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
- `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
- `.is-vertical-mobile.is-lg-3.column > .logo[href="/"]`
- `a[target="_blank"]:nth-child(1)`
- `a[target="_blank"]:nth-child(2)`

### <li> elements must be contained in a <ul> or <ol>

- **Impact:** serious
- **Description:** Ensure <li> elements are used semantically
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 2

#### Affected Elements:

- `#\31 581083039666570`
- `#\31 599646227740499`
