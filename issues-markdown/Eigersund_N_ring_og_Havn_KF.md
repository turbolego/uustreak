# WCAG Violations Report for Eigersund Næring og Havn KF

**Timestamp:** 2027-01-02T05:16:41.805Z
**URL:** [https://enhkf.no/](https://enhkf.no/)
**Total Violations:** 1

## Violation Details

### Users should be able to zoom and scale the text up to 500%

- **Impact:** minor
- **Description:** Ensure <meta name="viewport"> can scale a significant amount
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/meta-viewport-large?application=playwright
- **Tags:** cat.sensory-and-visual-cues, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `meta[name="viewport"]:nth-child(48)`
  - **HTML:** `<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=2.0, user-scalable=1">`
  - **Failure summary:** Fix any of the following: <meta> tag limits zooming on mobile devices

