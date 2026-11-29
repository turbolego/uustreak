# WCAG Violations Report for Adresseavisen AS

**Timestamp:** 2026-11-29T06:03:51.237Z
**URL:** [https://www.adressa.no/](https://www.adressa.no/)
**Total Violations:** 9

## Violation Details

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 2

#### Affected Elements:

- `.left`
- `.right`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- `.Abobutton`

### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 1

#### Affected Elements:

- `#dakapo_postopbar`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.flipped.OnePlusXTeasers.grid:nth-child(1) > .hot40.gridspotlightside.life40 > a > .t100 > h3`

### Main landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the main landmark is at top level
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-main-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 92

#### Affected Elements:

- `.gridfullsize-bundle.is-section-kultur-skin.card-size-large > a > .t100`
- `.small-items.is-section-kultur-skin.gridfullsize > a > .t100`
- `.breakingvarsel > a > .t100`
- `.Bundles:nth-child(1) > .OnePlusXTeasers.grid > .hot60.gridspotlightside.life40 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(1) > .hot40.gridspotlightside.life40 > a > .t100`
- `.gridfullsize-bundle.opinion.is-rbk-skin > a > .t100`
- `.griddouble.small-items.is-rbk-skin:nth-child(1) > a > .t100`
- `.hot10.griddouble.small-items > a > .t100`
- `.hot60.life20.gridspotlightside > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(1) > .no-image.life20.hot50 > a > .t100`
- `.hot80.is-section-meninger-skin.opinion > a > .t100`
- `.hot70.life20.gridtriple:nth-child(2) > a > .t100`
- `.is-rbk-skin.hot70.life20 > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(8) > .hot80.gridspotlight.card-size-large > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(8) > .is-hendelse-skin.life20.hot50:nth-child(2) > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(8) > .hot70.gridspotlightside.life40 > a > .t100`
- `.is-hendelse-skin.no-image.life20 > a > .t100`
- `.grade.hot60.gridspotlightside > a > .t100`
- `.is-rbk-skin.gridspotlight.card-size-large > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(10) > .is-hendelse-skin.life20.hot50 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(10) > .no-image.life20.hot50 > a > .t100`
- `.ThreeTeasers.grid:nth-child(12) > .hot60.gridtriple.life40 > a > .t100`
- `.ThreeTeasers.grid:nth-child(12) > .no-image.life20.hot50 > a > .t100`
- `.ThreeTeasers.grid:nth-child(12) > .life60.hot50.gridtriple > a > .t100`
- `.AdWithTeaser.grid:nth-child(14) > .hot70.gridtriple.life40 > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(15) > .gridspotlight.card-size-large.hot60 > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(15) > .is-section-kultur-skin.grade.life60 > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(15) > .no-image.life20.hot50 > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(15) > .is-section-meninger-skin.opinion.life20 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(18) > .grade.hot50.gridspotlightside > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(18) > .gridspotlight.card-size-large.hot70 > a > .t100`
- `.is-section-sport-skin.life20.hot50 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(18) > .no-image.life20.hot50 > a > .t100`
- `.ThreeTeasers.grid:nth-child(19) > .no-image.life20.hot50 > a > .t100`
- `.ThreeTeasers.grid:nth-child(19) > .hot60.gridtriple.life40 > a > .t100`
- `.ThreeTeasers.grid:nth-child(19) > .is-hendelse-skin.life20.hot50 > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(21) > .gridspotlight.card-size-large.hot70 > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(21) > .is-section-meninger-skin.opinion.life20 > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(21) > .hot40.life20.gridspotlightside > a > .t100`
- `.ThreeTeasers.grid:nth-child(22) > .is-hendelse-skin.life20.hot50 > a > .t100`
- `.hot10.gridtriple.life40 > a > .t100`
- `.hot40.is-rbk-skin.life20 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(24) > .hot50.gridspotlightside.life40 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(24) > .gridspotlight.card-size-large.life60 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(24) > .hot60.gridspotlightside.life40 > a > .t100`
- `.is-section-sport-skin.gridspotlight.card-size-large > a > .t100`
- `.is-section-mn24-skin > a > .t100`
- `.is-section-sport-skin.hot40.life20 > a > .t100`
- `.ThreeTeasers.grid:nth-child(27) > .life20.hot50.gridtriple > a > .t100`
- `.ThreeTeasers.grid:nth-child(27) > .opinion.is-rbk-skin.hot70 > a > .t100`
- `.variant-b > a > .t100`
- `.AdWithTeaser.flipped.grid:nth-child(28) > .hot70.gridtriple.life40 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(29) > .is-section-kultur-skin.hot50.is-skin > a > .t100`
- `.h-low > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(29) > .hot70.gridspotlightside.life40 > a > .t100`
- `.AdWithTeaser.grid:nth-child(31) > .hot70.gridtriple.life40 > a > .t100`
- `.is-section-meninger-skin.opinion.gridspotlight > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(32) > .is-section-kultur-skin.hot70.is-skin > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(32) > .hot60.gridspotlightside.life40 > a > .t100`
- `.AdWithTeaser.flipped.grid:nth-child(33) > .hot40.gridtriple.life40 > a > .t100`
- `.hot70.gridtriple.life40:nth-child(1) > a > .t100`
- `.ThreeTeasers.grid:nth-child(35) > .is-section-meninger-skin.opinion.hot60 > a > .t100`
- `.variant-a.hot70.gridtriple > a > .t100`
- `.AdWithTeaser.grid:nth-child(36) > .is-rbk-skin.hot70.is-skin > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(37) > .is-section-kultur-skin.grade.life60 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(37) > .gridspotlight.card-size-large.life60 > a > .t100`
- `.hot30.is-hendelse-skin.no-image > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(37) > .hot60.gridspotlightside.life40 > a > .t100`
- `.AdWithTeaser.flipped.grid:nth-child(38) > .hot70.gridtriple.life40 > a > .t100`
- `.ThreeTeasers.grid:nth-child(39) > .hot60.gridtriple.life40 > a > .t100`
- `.ThreeTeasers.grid:nth-child(39) > .hot50.gridtriple.life40:nth-child(2) > a > .t100`
- `.ThreeTeasers.grid:nth-child(39) > .hot50.gridtriple.life40:nth-child(3) > a > .t100`
- `.AdWithTeaser.grid:nth-child(40) > .hot50.gridtriple.life40 > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(41) > .gridspotlight.card-size-large.life60 > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(41) > .grade.hot50.gridspotlightside > a > .t100`
- `.hot50.gridspotlightside.life40:nth-child(3) > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(42) > .hot40.gridspotlightside.life40 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(42) > .gridspotlight.card-size-large.hot70 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(42) > .life60.hot60.gridspotlightside > a > .t100`
- `.hot30.variant-a.is-rbk-skin > a > .t100`
- `.ThreeTeasers.grid:nth-child(44) > .hot40.life60.gridtriple > a > .t100`
- `.customSkin-podcast.hot50.gridtriple > a > .t100`
- `.ThreeTeasers.grid:nth-child(44) > .hot40.is-rbk-skin.is-skin > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(45) > .gridspotlight.card-size-large.life60 > a > .t100`
- `.life60.hot60.gridspotlightside:nth-child(2) > a > .t100`
- `.OnePlusXTeasers.grid:nth-child(45) > .life60.hot60.gridspotlightside:nth-child(3) > a > .t100`
- `.is-section-sport-skin.hot40.life60 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(47) > .life60.hot60.gridspotlightside > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(47) > .gridspotlight.card-size-large.life60 > a > .t100`
- `.flipped.OnePlusXTeasers.grid:nth-child(47) > .life60.hot50.gridspotlightside > a > .t100`
- `a[href$="suksesstopper"] > .t100`
- `.customSkin-podcast.gridfullsize.life60 > a > .t100`

### Document should not have more than one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.Layout`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `.top`
- `.Layout`

### Links must be distinguishable without relying on color

- **Impact:** serious
- **Description:** Ensure links are distinguished from surrounding text in a way that does not rely on color
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright
- **Tags:** cat.color, wcag2a, wcag141, TTv5, TT13.a, EN-301-549, EN-9.1.4.1, RGAAv4, RGAA-10.6.1
- **Count:** 6

#### Affected Elements:

- `a:nth-child(5)`
- `section:nth-child(4) > div > div > .Tips > dl > dd > a[href="tel:46407200"]`
- `div > div > p > a:nth-child(1)`
- `p > a:nth-child(2)`
- `a[href$="medietilsynet.no/"]`
- `p > a:nth-child(4)`

### Elements should not have tabindex greater than zero

- **Impact:** serious
- **Description:** Ensure tabindex attribute values are not greater than 0
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/tabindex?application=playwright
- **Tags:** cat.keyboard, best-practice
- **Count:** 2

#### Affected Elements:

- `.user`
- `.main`
