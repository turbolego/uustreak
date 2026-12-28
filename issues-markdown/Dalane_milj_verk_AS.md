# WCAG Violations Report for Dalane miljøverk AS

**Timestamp:** 2026-12-28T08:28:11.488Z
**URL:** [https://www.dim.no/](https://www.dim.no/)
**Total Violations:** 8

## Violation Details

### Certain ARIA roles must contain particular children

- **Impact:** critical
- **Description:** Ensure elements with an ARIA role that require child roles contain them
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-required-children?application=playwright
- **Tags:** cat.aria, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#mainmenu`
  - **HTML:** `<ul class="navigation dropdown align-center menulevel0" id="mainmenu" data-dropdown-menu="1j8qjq-dropdown-menu" aria-busy="true" role="menubar">`
  - **Failure summary:** Fix any of the following: Element has children which are not allowed: [role=none][aria-haspopup]; Having aria-busy="true" does not allow children with roles that are not allowed


### Certain ARIA roles must be contained by particular parents

- **Impact:** critical
- **Description:** Ensure elements with an ARIA role that require parent roles are contained by them
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-required-parent?application=playwright
- **Tags:** cat.aria, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 5

#### Affected Elements:

- **Target:** `#mainmenuamenuitem590911`
  - **HTML:** `<a data-cat="590911" class="menuitem menulevel0" id="mainmenuamenuitem590911" href="/privatkunder.590911.no.html" role="menuitem">Privatkunder</a>`
  - **Failure summary:** Fix any of the following: Required ARIA parents role not present: menu, menubar, group

- **Target:** `#mainmenuamenuitem579241`
  - **HTML:** `<a data-cat="579241" class="menuitem menulevel0" id="mainmenuamenuitem579241" href="/naeringskunder.579241.no.html" role="menuitem">Næringskunder</a>`
  - **Failure summary:** Fix any of the following: Required ARIA parents role not present: menu, menubar, group

- **Target:** `#mainmenuamenuitem597290`
  - **HTML:** `<a data-cat="597290" class="menuitem menulevel0" id="mainmenuamenuitem597290" href="/septik.597290.no.html" role="menuitem">Septik</a>`
  - **Failure summary:** Fix any of the following: Required ARIA parents role not present: menu, menubar, group

- **Target:** `#mainmenuamenuitem581159`
  - **HTML:** `<a data-cat="581159" class="menuitem menulevel0" id="mainmenuamenuitem581159" href="/avfallsstasjoner.581159.no.html" role="menuitem">Avfallsstasjoner</a>`
  - **Failure summary:** Fix any of the following: Required ARIA parents role not present: menu, menubar, group

- **Target:** `#mainmenuamenuitem600628`
  - **HTML:** `<a data-cat="600628" class="menuitem menulevel0" id="mainmenuamenuitem600628" href="/toemmekalender.600628.no.html" role="menuitem">Tømmekalender</a>`
  - **Failure summary:** Fix any of the following: Required ARIA parents role not present: menu, menubar, group


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.cp`
  - **HTML:** `<a class="cp" href="https://www.custompublish.com/" target="_blank">Web levert av CustomPublish AS</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.62 (foreground color: #cacaca, background color: #fefefe, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1


### Links must be distinguishable without relying on color

- **Impact:** serious
- **Description:** Ensure links are distinguished from surrounding text in a way that does not rely on color
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright
- **Tags:** cat.color, wcag2a, wcag141, TTv5, TT13.a, EN-301-549, EN-9.1.4.1, RGAAv4, RGAA-10.6.1
- **Count:** 1

#### Affected Elements:

- **Target:** `a[href$="infokapsler-cookies"]`
  - **HTML:** `<a href="/infokapsler-cookies" title="Les mer om informasjonskapsler">lese mer om vår bruk av informasjonskapsler.</a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 1.06:1 with the surrounding text. (Minimum contrast is 3:1, link text: #000000, surrounding text: #0a0a0a) The link has no styling (such as underline) to distinguish it …


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.artord1797249416 > .auto.cell > div > .link`
  - **HTML:** `<a class="link" href="/naa-blir-det-enklere-aa-sortere-avfall-i-dalane.6702216-578355.html"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="no" xml:lang="no">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### Elements marked as presentational should be consistently ignored

- **Impact:** minor
- **Description:** Ensure elements marked as presentational do not have global ARIA or tabindex so that all screen readers ignore them
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/presentation-role-conflict?application=playwright
- **Tags:** cat.aria, best-practice, ACT
- **Count:** 5

#### Affected Elements:

- **Target:** `#mainmenuli590911`
  - **HTML:** `<li data-cat="590911" class="menuitem hassubitem itemlvlnum2 menulevel0 menu590911 menu590911 is-dropdown-submenu-parent opens-right" id="mainmenuli590911" role="none" aria-haspopup="true" aria-label="Privatkunder">`
  - **Failure summary:** Fix all of the following: Element does not have global ARIA attribute

- **Target:** `#mainmenuli579241`
  - **HTML:** `<li data-cat="579241" class="menuitem hassubitem itemlvlnum3 menulevel0 menu579241 menu579241 is-dropdown-submenu-parent opens-right" id="mainmenuli579241" role="none" aria-haspopup="true" aria-label="Næringskunder">`
  - **Failure summary:** Fix all of the following: Element does not have global ARIA attribute

- **Target:** `#mainmenuli597290`
  - **HTML:** `<li data-cat="597290" class="menuitem hassubitem itemlvlnum4 menulevel0 menu597290 menu597290 is-dropdown-submenu-parent opens-right" id="mainmenuli597290" role="none" aria-haspopup="true" aria-label="Septik">`
  - **Failure summary:** Fix all of the following: Element does not have global ARIA attribute

- **Target:** `#mainmenuli581159`
  - **HTML:** `<li data-cat="581159" class="menuitem hassubitem itemlvlnum5 menulevel0 menu581159 menu581159 is-dropdown-submenu-parent opens-right" id="mainmenuli581159" role="none" aria-haspopup="true" aria-label="Avfallsstasjoner">`
  - **Failure summary:** Fix all of the following: Element does not have global ARIA attribute

- **Target:** `#mainmenuli600628`
  - **HTML:** `<li data-cat="600628" class="menuitem hassubitem itemlvlnum6 menulevel0 menu600628 menu600628 is-dropdown-submenu-parent opens-right" id="mainmenuli600628" role="none" aria-haspopup="true" aria-label="Tømmekalender">`
  - **Failure summary:** Fix all of the following: Element does not have global ARIA attribute


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.openingHours`
  - **HTML:** `<div class="grid-container openingHours full" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

