# WCAG Violations Report for Interkommunalt politisk råd for Nord-Gudbrandsdal

**Timestamp:** 2027-01-01T20:03:30.944Z
**URL:** [https://www.nord-gudbrandsdal.no/](https://www.nord-gudbrandsdal.no/)
**Total Violations:** 4

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- `#customLogo > img[role="presentation"]`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 5

#### Affected Elements:

- `#mainMenuToggle > span`
- `a[data-id="69061"]`
- `a[data-id="9056"]`
- `a[data-id="7859"]`
- `a[data-id="83605"]`

### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `html`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 9

#### Affected Elements:

- `#middleBoxes`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580 > h2`
- `.container > ul > li:nth-child(1)`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580_WebpartId_580_rptArtikler_ctl02_hlLink`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580_WebpartId_580_rptArtikler_ctl03_hlLink`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl04_WebpartId_580_WebpartId_580_rptArtikler_ctl04_hlLink`
- `.webPartBunnLink`
- `#Sone7001`
- `.container-floating-notifications`
