# WCAG Violations Report for Ål kommune kultursektor

**Timestamp:** 2027-01-02T05:08:38.250Z
**URL:** [https://aal.kulturhus.no/](https://aal.kulturhus.no/)
**Total Violations:** 7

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
- **Count:** 26

#### Affected Elements:

- `.landscape-image-top > .title`
- `.primary-button`
- `.LandscapeCard:nth-child(1) > .landscapeCard-links > div:nth-child(2) > a`
- `.LandscapeCard:nth-child(2) > .landscapeCard-links > div:nth-child(2) > a`
- `.landscapeCard-links > div:nth-child(1) > a`
- `.landscapeCard-links > div:nth-child(2) > a[href$="the-baltic-sisters-w3pjy2"]`
- `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
- `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
- `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
- `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(4)`
- `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
- `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
- `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
- `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
- `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
- `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
- `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(4)`
- `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
- `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
- `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
- `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(4)`
- `.with-attachment > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
- `.with-attachment > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
- `.with-attachment > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
- `a[href$="www.kinoklubb.no"]`
- `a[_blank\"=""]`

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
- **Count:** 8

#### Affected Elements:

- `a[href=""] > img`
- `.LandscapeCard:nth-child(1) > .landscapeCard-image > a > img`
- `.LandscapeCard:nth-child(2) > .landscapeCard-image > a > img`
- `a[href$="the-baltic-sisters-w3pjy2"] > img`
- `.QuickLinksCard[href$="gavekort"][target=""] > .icon`
- `a[href$="aldersgrenser"] > .icon`
- `a[href$="mobileapp"] > .icon`
- `.is-md-4.is-xs-6.is-lg-3:nth-child(4) > .QuickLinksCard[target=""] > .icon`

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
- `a[href=""]`
- `.LandscapeCard:nth-child(1) > .landscapeCard-image > a`
- `.LandscapeCard:nth-child(2) > .landscapeCard-image > a`
- `.landscapeCard-image > a[href$="the-baltic-sisters-w3pjy2"]`
- `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
- `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
- `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
- `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
- `.with-attachment > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
- `.is-vertical-mobile.is-lg-3.column > .logo[href="/"]`

### <li> elements must be contained in a <ul> or <ol>

- **Impact:** serious
- **Description:** Ensure <li> elements are used semantically
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 4

#### Affected Elements:

- `#\31 567601692453903`
- `#\31 738057479992471`
- `#\31 560429263447828`
- `#\31 567600840067104`
