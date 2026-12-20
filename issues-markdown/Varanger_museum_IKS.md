# WCAG Violations Report for Varanger museum IKS

**Timestamp:** 2026-12-20T04:59:47.468Z
**URL:** [https://www.varangermuseum.no/](https://www.varangermuseum.no/)
**Total Violations:** 5

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 3

#### Affected Elements:

- `img[alt="Besøkssteder"]`
- `img[alt="Utstillinger"]`
- `.column-3[itemscope="itemscope"][itemtype="http://schema.org/Article"] > .idium-linked-post > .attachment-shortcuts.size-shortcuts.wp-post-image`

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

- `.accessibility-top`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 2

#### Affected Elements:

- `.btn-next`
- `.btn-prev`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 13

#### Affected Elements:

- `#slider > .idium-section-header.screenreader-container`
- `a[href$="#skip-slider"]`
- `.slide.cycle-slide:nth-child(6)`
- `.cycle-slide-active`
- `#\34 27FB41B-47BE-489F-81CA-C584AF206B0D`
- `#\33 4DD46D8-2940-438C-9F97-1BAC62AC2024`
- `.gm-style > div:nth-child(14)`
- `.gmnoprint:nth-child(2) > .gm-style-cc[draggable="false"] > div:nth-child(2) > span`
- `.gm-style-cc.gmnoprint[draggable="false"]`
- `#shortcut`
- `#event`
- `#news`
- `#idium-cookies-notification-show`
