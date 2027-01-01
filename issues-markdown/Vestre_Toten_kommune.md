# WCAG Violations Report for Vestre Toten kommune

**Timestamp:** 2027-01-01T20:32:19.254Z
**URL:** [https://fyrverkerietbibliotek.no/nb](https://fyrverkerietbibliotek.no/nb)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- `.css-1dtqrhc > .css-1jc6tns.chakra-stack > span`

### Main landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the main landmark is at top level
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-main-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#main`

### lang attribute must have a valid value

- **Impact:** serious
- **Description:** Ensure lang attributes have valid values
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/valid-lang?application=playwright
- **Tags:** cat.language, wcag2aa, wcag312, TTv5, TT11.b, EN-301-549, EN-9.3.1.2, ACT, RGAAv4, RGAA-8.8.1
- **Count:** 3

#### Affected Elements:

- `#bibbi-work\:a02f72af-68e1-4c1d-8e71-22f7ab0e2256 > .css-196lorf[lang="nob"]`
- `#bibbi-work\:56c8ee5d-9e10-4739-97dc-d8e77843aac3 > .css-196lorf[lang="nob"]`
- `h3[lang="nno"]`
