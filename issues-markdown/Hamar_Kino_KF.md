# WCAG Violations Report for Hamar Kino KF

**Timestamp:** 2027-01-01T19:59:05.273Z
**URL:** [https://www.hamarkino.no/](https://www.hamarkino.no/)
**Total Violations:** 3

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 19

#### Affected Elements:

- `a[aria-label="Sal 1 12:30 Norsk tale"]`
- `a[aria-label="Sal 5 13:00 Norsk tale"]`
- `a[aria-label="Sal 4 13:00 Norsk tale"]`
- `a[aria-label="Sal 3 13:30 Norsk tale"]`
- `a[aria-label="Sal 2 14:00"]`
- `a[aria-label="Sal 1 15:00 Norsk tale"]`
- `a[data-edi="EDI20260849"]`
- `a[aria-label="Sal 4 15:30"]`
- `a[aria-label="Sal 3 15:45"]`
- `a[aria-label="Sal 2 17:00"]`
- `a[aria-label="Sal 1 17:30 Infinity Vision"]`
- `a[aria-label="Sal 5 17:30"]`
- `a[aria-label="Sal 4 18:00 Norsk tale"]`
- `a[aria-label="Sal 3 18:20 Norsk tale"]`
- `a[aria-label="Sal 4 20:15"]`
- `a[aria-label="Sal 2 20:30"]`
- `a[aria-label="Sal 5 20:30"]`
- `a[aria-label="Sal 3 20:30"]`
- `a[aria-label="Sal 1 21:00 Dolby Atmos"]`

### Form elements should have a visible label

- **Impact:** serious
- **Description:** Ensure that every form element has a visible label and is not solely labeled using hidden labels, or the title or aria-describedby attributes
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright
- **Tags:** cat.forms, best-practice
- **Count:** 1

#### Affected Elements:

- `#mydf1nxqb25gkq1wp88-contact\:phoneNumber`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `.K4R6PG_CookieConsentForm > div:nth-child(1)`
