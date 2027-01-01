# WCAG Violations Report for Drammen kommune

**Timestamp:** 2027-01-01T19:52:45.634Z
**URL:** [https://www.drammen.kommune.no/](https://www.drammen.kommune.no/)
**Total Violations:** 7

## Violation Details

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 13

#### Affected Elements:

- `.startpageMessages > img`
- `.startpageUserJourney__action > img`
- `.startpageServices__list-item.inverted[href$="byggesak/"] > .startpageServices__list-item__icon > img`
- `.startpageServices__list-item.inverted[href$="skole/"] > .startpageServices__list-item__icon > img`
- `.startpageServices__list-item.inverted[href$="barnehage/"] > .startpageServices__list-item__icon > img`
- `.startpageServices__list-item.inverted.noMarginTop:nth-child(4) > .startpageServices__list-item__icon > img`
- `.startpageServices__list-item.inverted[href$="helse-velferd/"] > .startpageServices__list-item__icon > img`
- `.startpageServices__list-item.inverted[href$="sosiale-tjenester/"] > .startpageServices__list-item__icon > img`
- `.startpageInsight__insights-item:nth-child(1) > .startpageInsight__insights-item__image > img`
- `.startpageInsight__insights-item:nth-child(2) > .startpageInsight__insights-item__image > img`
- `.startpageInsight__insights-item:nth-child(3) > .startpageInsight__insights-item__image > img`
- `.startpageInsight__insights-item:nth-child(4) > .startpageInsight__insights-item__image > img`
- `.startpageInsight__insights-item:nth-child(5) > .startpageInsight__insights-item__image > img`

### Form elements should have a visible label

- **Impact:** serious
- **Description:** Ensure that every form element has a visible label and is not solely labeled using hidden labels, or the title or aria-describedby attributes
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright
- **Tags:** cat.forms, best-practice
- **Count:** 3

#### Affected Elements:

- `#cookie_cat_functional`
- `#cookie_cat_statistic`
- `#cookie_cat_marketing`

### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#coiOverlay`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#coiOverlay`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- `.startpageInsight__link`

### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- `.mainMenuTrigger`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `.skipLink`
