# WCAG Violations Report for Tensio AS

**Timestamp:** 2026-12-28T09:09:26.223Z
**URL:** [https://www.tensio.no/](https://www.tensio.no/)
**Total Violations:** 1

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 2

#### Affected Elements:

- **Target:** `.IconActionButton-module-scss-module___HdtCq__ghost`
  - **HTML:** `<a href="/en/customer" class="IconActionButton-module-scss-module___HdtCq__iconActionButton IconActionButton-module-scss-module___HdtCq__ghost IconActionButton-module-scss-module___HdtCq__trailingIcon" aria-label="NO, Bytt til norsk språk"…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `mon-cb-main, mon-cb-home, mon-cb-button:nth-child(1), button[aria-label="Godta kun nødvendige"]`
  - **HTML:** `<button class="mon-cb-button-el primary" aria-label="Godta kun nødvendige"> <!--?lit$620920804$--><span><slot></slot></span> </button>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

