# WCAG Violations Report for Nordlandsnett AS

**Timestamp:** 2027-01-01T20:12:37.119Z
**URL:** [https://arva.no/hjem](https://arva.no/hjem)
**Total Violations:** 4

## Violation Details

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 6

#### Affected Elements:

- `a[href$="nettjenester"][data-target-set="1"] > .image-default[loading="lazy"][data-aspect="1"]`
- `a[href="/?id=77442397"] > .image-default[loading="lazy"][data-aspect="1"]`
- `a[href="/?id=210386988"] > .image-default[loading="lazy"][data-aspect="1"]`
- `a[href="/?id=695199517"] > .image-default[loading="lazy"][data-aspect="1"]`
- `a[href$="el-sikkerhet"] > .image-default[loading="lazy"][data-aspect="1"]`
- `img[height="51"]`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 13

#### Affected Elements:

- `figure:nth-child(1) > a[href$="nettjenester"][data-target-set="1"]`
- `a[href="/?id=77442397"]`
- `a[href="/?id=210386988"]`
- `a[href="/?id=695199517"]`
- `a[href$="el-sikkerhet"]`
- `#Article-21309 > .clear[data-v-6833514e=""][data-v-6fb9a7fe=""] > .spacer.w_adjust.content-adjust > .innercol[data-v-6833514e=""] > .media-wrapper[data-v-3e0b142e=""][data-v-6833514e-s=""] > a[target=""][data-v-3e0b142e=""][data-target-set="1"]`
- `#Article-21249 > .clear[data-v-6833514e=""][data-v-6fb9a7fe=""] > .spacer.w_adjust.content-adjust > .innercol[data-v-6833514e=""] > .media-wrapper[data-v-3e0b142e=""][data-v-6833514e-s=""] > a[target=""][data-v-3e0b142e=""][data-target-set="1"]`
- `#Article-21213 > .clear[data-v-6833514e=""][data-v-6fb9a7fe=""] > .spacer.w_adjust.content-adjust > .innercol[data-v-6833514e=""] > .media-wrapper[data-v-3e0b142e=""][data-v-6833514e-s=""] > a[target=""][data-v-3e0b142e=""][data-target-set="1"]`
- `#Article-21131 > .clear[data-v-6833514e=""][data-v-6fb9a7fe=""] > .spacer.w_adjust.content-adjust > .innercol[data-v-6833514e=""] > .media-wrapper[data-v-3e0b142e=""][data-v-6833514e-s=""] > a[target=""][data-v-3e0b142e=""][data-target-set="1"]`
- `#Article-21107 > .clear[data-v-6833514e=""][data-v-6fb9a7fe=""] > .spacer.w_adjust.content-adjust > .innercol[data-v-6833514e=""] > .media-wrapper[data-v-3e0b142e=""][data-v-6833514e-s=""] > a[target=""][data-v-3e0b142e=""][data-target-set="1"]`
- `#Article-21101 > .clear[data-v-6833514e=""][data-v-6fb9a7fe=""] > .spacer.w_adjust.content-adjust > .innercol[data-v-6833514e=""] > .media-wrapper[data-v-3e0b142e=""][data-v-6833514e-s=""] > a[target=""][data-v-3e0b142e=""][data-target-set="1"]`
- `#Article-21088 > .clear[data-v-6833514e=""][data-v-6fb9a7fe=""] > .spacer.w_adjust.content-adjust > .innercol[data-v-6833514e=""] > .media-wrapper[data-v-3e0b142e=""][data-v-6833514e-s=""] > a[target=""][data-v-3e0b142e=""][data-target-set="1"]`
- `#Article-21076 > .clear[data-v-6833514e=""][data-v-6fb9a7fe=""] > .spacer.w_adjust.content-adjust > .innercol[data-v-6833514e=""] > .media-wrapper[data-v-3e0b142e=""][data-v-6833514e-s=""] > a[target=""][data-v-3e0b142e=""][data-target-set="1"]`

### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `html`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 12

#### Affected Elements:

- `.arva-kort:nth-child(1) > h3`
- `.arva-kort:nth-child(1) > p:nth-child(3)`
- `.arva-kort:nth-child(1) > .arva-knapp`
- `.arva-kort:nth-child(2) > h3`
- `.arva-kort:nth-child(2) > p:nth-child(3)`
- `.arva-kort:nth-child(2) > .arva-knapp`
- `figure:nth-child(1)`
- `figure:nth-child(4)`
- `figure:nth-child(5)`
- `figure:nth-child(6)`
- `figure:nth-child(7)`
- `#block-serial-45619389`
