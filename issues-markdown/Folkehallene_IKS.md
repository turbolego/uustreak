# WCAG Violations Report for Folkehallene IKS

**Timestamp:** 2027-01-01T19:56:32.406Z
**URL:** [https://folkehallene.no/](https://folkehallene.no/)
**Total Violations:** 3

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- `video`

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- `a[aria-label="Bestill Folkekortet"]`

### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 7

#### Affected Elements:

- `#jet-mega-menu-item-1815 > .jet-mega-menu-item__inner[aria-label="Besøk oss"][aria-haspopup="true"]`
- `#jet-mega-menu-item-1816 > .jet-mega-menu-item__inner[aria-label="Idrettslag"][aria-haspopup="true"]`
- `#jet-mega-menu-item-1817 > .jet-mega-menu-item__inner[aria-label="Skole & barnehage"][aria-haspopup="true"]`
- `#jet-mega-menu-item-1818 > .jet-mega-menu-item__inner[aria-label="Bedrift"][aria-haspopup="true"]`
- `#jet-mega-menu-item-1819 > .jet-mega-menu-item__inner[aria-label="Arrangement"][aria-haspopup="true"]`
- `#jet-mega-menu-item-1821 > .jet-mega-menu-item__inner[aria-label="Om oss"][aria-haspopup="true"]`
- `#jet-mega-menu-item-3778 > .jet-mega-menu-item__inner[aria-label="Kontakt"][aria-haspopup="true"]`
