# WCAG Violations Report for Alver kommune

**Timestamp:** 2027-01-01T19:45:17.211Z
**URL:** [https://alverbibliotek.no/nn](https://alverbibliotek.no/nn)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- `#avatar\:_R_16ldeelfainqb5tcnpfjtivb_\:fallback`
- `.css-1rfvysa > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span`
- `.css-22qciw > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span`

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

- `#bibbi-work\:064ad16e-efb6-43c0-899c-e2bc529e45c6 > .css-196lorf[lang="nob"]`
- `#bibbi-work\:fad7e5a5-8230-4cc6-ab38-4e50fe051550 > .css-196lorf[lang="nob"]`
- `#bibbi-work\:21bf6f2c-fe23-4638-99a8-d5d5397835fd > .css-196lorf[lang="nob"]`
