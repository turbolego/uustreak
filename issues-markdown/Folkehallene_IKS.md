# WCAG Violations Report for Folkehallene IKS

**Timestamp:** 2026-12-28T08:07:34.347Z
**URL:** [https://folkehallene.no/](https://folkehallene.no/)
**Total Violations:** 3

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `video`
  - **HTML:** `<video class="elementor-background-video-hosted" role="presentation" autoplay="" muted="" playsinline="" loop="" src="https://folkehallene.no/wp-content/uploads/2026/02/Web-Video_nadja_uten-efab.mp4" style="width: 1280px; height: 720px;"><…`
  - **Failure summary:** Fix any of the following: ARIA role presentation is not allowed for given element


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `a[aria-label="Bestill Folkekortet"]`
  - **HTML:** `<a class="elementor-button elementor-button-link elementor-size-sm" href="https://folkekortet.folkehallene.no/" aria-label="Bestill Folkekortet"> <span class="elementor-button-content-wrapper"> <span class="elementor-button-text">Bestill n…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 7

#### Affected Elements:

- **Target:** `#jet-mega-menu-item-1815 > .jet-mega-menu-item__inner[aria-label="Besøk oss"][aria-haspopup="true"]`
  - **HTML:** `<div class="jet-mega-menu-item__inner" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false" aria-label="Besøk oss">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.

- **Target:** `#jet-mega-menu-item-1816 > .jet-mega-menu-item__inner[aria-label="Idrettslag"][aria-haspopup="true"]`
  - **HTML:** `<div class="jet-mega-menu-item__inner" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false" aria-label="Idrettslag">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.

- **Target:** `#jet-mega-menu-item-1817 > .jet-mega-menu-item__inner[aria-label="Skole & barnehage"][aria-haspopup="true"]`
  - **HTML:** `<div class="jet-mega-menu-item__inner" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false" aria-label="Skole & barnehage">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.

- **Target:** `#jet-mega-menu-item-1818 > .jet-mega-menu-item__inner[aria-label="Bedrift"][aria-haspopup="true"]`
  - **HTML:** `<div class="jet-mega-menu-item__inner" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false" aria-label="Bedrift">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.

- **Target:** `#jet-mega-menu-item-1819 > .jet-mega-menu-item__inner[aria-label="Arrangement"][aria-haspopup="true"]`
  - **HTML:** `<div class="jet-mega-menu-item__inner" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false" aria-label="Arrangement">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.

- **Target:** `#jet-mega-menu-item-1821 > .jet-mega-menu-item__inner[aria-label="Om oss"][aria-haspopup="true"]`
  - **HTML:** `<div class="jet-mega-menu-item__inner" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false" aria-label="Om oss">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.

- **Target:** `#jet-mega-menu-item-3778 > .jet-mega-menu-item__inner[aria-label="Kontakt"][aria-haspopup="true"]`
  - **HTML:** `<div class="jet-mega-menu-item__inner" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false" aria-label="Kontakt">`
  - **Failure summary:** Fix any of the following: Element has focusable descendants. Move them outside of the element, or remove them.

