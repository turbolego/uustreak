# WCAG Violations Report for Høgskolen i østfold

**Timestamp:** 2026-12-11T18:18:07.374Z
**URL:** [https://www.hiof.no/](https://www.hiof.no/)
**Total Violations:** 2

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `.lang-secondary`
  - **HTML:** `<a class="lang-secondary" lang="en" aria-label="english" href="https://www.hiof.no/english/">en</a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.vrtx-frontpage-box-picture > a`
  - **HTML:** `<a href="https://www.hiof.no/om/hms-sikkerhet-beredskap/sikkerhet-og-beredskap/sikkerhetsmaneden/"> <img src="https://www.hiof.no/studier/etter-og-videreutdanning/bildemappe/videreutdanning-v27.jpg" alt="" loading="lazy"> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

