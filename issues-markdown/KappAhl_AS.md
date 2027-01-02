# WCAG Violations Report for KappAhl AS

**Timestamp:** 2027-01-02T05:27:08.386Z
**URL:** [https://www.kappahl.com/nb-no](https://www.kappahl.com/nb-no)
**Total Violations:** 2

## Violation Details

### ARIA attributes must conform to valid values

- **Impact:** critical
- **Description:** Ensure all ARIA attributes have valid values
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr-value?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#flyout-menu-item-dame-button`
  - **HTML:** `<button role="tab" id="flyout-menu-item-dame-button" aria-controls="flyout-menu-item-dame" aria-selected="true" tabindex="0" type="button" class="a3 a4 a5 a6 a7 a8 bg il bc bd be bf p ft t bi u bk im ai eo bn bo ec d2 br bs ab bt bu bv bw …`
  - **Failure summary:** Fix all of the following: Invalid ARIA attribute value: aria-controls="flyout-menu-item-dame"


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 1

#### Affected Elements:

- **Target:** `button[data-test-id="minicart-button"]`
  - **HTML:** `<button aria-label="Åpne handlekurven. Handlekurven er tom." aria-haspopup="dialog" data-test-id="minicart-button" type="button" class="ba bb bc bd be bf b7 a3 a4 a5 a6 a7 a8 bg bh t bi bj bk bl ah ai bm bn bo bp bq br bs ab bt bu bv a2 bw…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

