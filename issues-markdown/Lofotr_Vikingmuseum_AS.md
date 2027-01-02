# WCAG Violations Report for Lofotr Vikingmuseum AS

**Timestamp:** 2027-01-02T09:00:55.332Z
**URL:** [https://www.museumnord.no/.well-known/sgcaptcha/?r=%2Fvare-museer%2Flofotr-vikingmuseum%2F&y=ipc:3.41.210.119:1798880454.093](https://www.museumnord.no/.well-known/sgcaptcha/?r=%2Fvare-museer%2Flofotr-vikingmuseum%2F&y=ipc:3.41.210.119:1798880454.093)
**Total Violations:** 2

## Violation Details

### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `section`
  - **HTML:** `<section>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

