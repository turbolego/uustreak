# WCAG Violations Report for Hurtigruten AS

**Timestamp:** 2026-12-04T13:26:15.902Z
**URL:** [https://www.hurtigruten.com/nb-no](https://www.hurtigruten.com/nb-no)
**Total Violations:** 4

## Violation Details

### Certain ARIA roles must be contained by particular parents

- **Impact:** critical
- **Description:** Ensure elements with an ARIA role that require parent roles are contained by them
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-required-parent?application=playwright
- **Tags:** cat.aria, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 4

#### Affected Elements:

- `div[data-test="eZYo66kaERzC9j5y7MNdx"] > .styles_tabContainer__kOqnw > .styles_tabButton__T7bhO[aria-haspopup="menu"][role="menuitem"]`
- `.styles_destination__Nog60 > .styles_searchPlannerButton__OxudZ[role="tab"][aria-controls="search-planner-tabs"]`
- `div:nth-child(2) > .styles_searchPlannerButton__OxudZ[role="tab"][aria-controls="search-planner-tabs"]`
- `.styles_duration__hHAoo > .styles_searchPlannerButton__OxudZ[role="tab"][aria-controls="search-planner-tabs"]`

### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- `.styles_contact__3TsYS > ul`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 5

#### Affected Elements:

- `.promoStyles_lgView__S_OoW > span`
- `.styles_linkButton__ELdsG.styles_button___ow6S[rel="noopener noreferrer"] > .styles_btnInner___iGIh > .styles_btnText__qlsBU`
- `.styles_newsLetterContainer__tSOhS > .styles_wrapper__LfF0i.no-width-control > div > .styles_titleWrapper__BalEl`
- `.styles_newsLetterContainer__tSOhS > .styles_wrapper__LfF0i.no-width-control > div > .styles_contentWrapper__ASMNd`
- `a[href$="nyhetsbrev"] > .styles_btnInner___iGIh > .styles_btnText__qlsBU`

### Select element must have an accessible name

- **Impact:** critical
- **Description:** Ensure select element has an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/select-name?application=playwright
- **Tags:** cat.forms, wcag2a, wcag412, section508, section508.22.n, TTv5, TT5.c, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.1.1
- **Count:** 1

#### Affected Elements:

- `select`
