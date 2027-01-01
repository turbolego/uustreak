# WCAG Violations Report for Holmestrand kommune

**Timestamp:** 2027-01-01T20:01:19.256Z
**URL:** [https://holmestrand.kommune.no/](https://holmestrand.kommune.no/)
**Total Violations:** 3

## Violation Details

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 1

#### Affected Elements:

- `.default-logo--desktop > .logo[alt="Holmestrand kommune"]`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 4

#### Affected Elements:

- `a[data-id="45"]`
- `a[data-id="46"]`
- `a[data-id="47"]`
- `a[data-id="4601"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 20

#### Affected Elements:

- `#Sone2501`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl01_WebpartId_299_WebpartId_299_txtSearch`
- `.has-description.toplevel:nth-child(1)`
- `.has-description.toplevel:nth-child(2)`
- `.has-description.toplevel:nth-child(3)`
- `.has-description.toplevel:nth-child(4)`
- `.has-description.toplevel:nth-child(5)`
- `.has-description.toplevel:nth-child(6)`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl03_WebpartId_45`
- `.wrapper-outer.zone-container:nth-child(4)`
- `.wrapper-outer.zone-container:nth-child(5)`
- `#ctl00_ctl00_ctl00_innhold_MidtSone_ctl06_WebpartId_55 > .webPartTittel`
- `.container > ul`
- `.webPartBunnLink`
- `.wrapper-outer.zone-container:nth-child(7)`
- `#ctl00_ctl00_ctl00_innhold_ctl10_WebpartId_49 > .webPartTittel`
- `#ctl00_ctl00_ctl00_innhold_ctl10_WebpartId_50`
- `#vFact_audioFrame, #vfact_testaudio`
- `#vFact_audioFrame, #vfact_bkaudio`
- `#vFact_audioFrame, h1`
