# WCAG Violations Report for Storebrand ASA

**Timestamp:** 2026-12-22T08:59:44.593Z
**URL:** [https://www.storebrand.no/](https://www.storebrand.no/)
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

- **Target:** `.card.cardInteractiveImageCard[data-stb-card="pretzel-v1"]:nth-child(1) > .cardContents > .cardActions.cardContentsActions[data-stb-card-actions="pretzel-v1"] > .font-button-mobile[data-variant="secondary"][data-size="medium"]`
  - **HTML:** `<a href="https://www.storebra..." aria-label="Se hva som er vanlig..." data-trackid="button-articlesectio..." aria-busy="false" class="button font-button-l..." data-stb-button="pretzel-v1" data-size="medium" data-variant="secondary">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `._navbar_48rpq_21`
  - **HTML:** `<nav class="_navbar_48rpq_21 _hfContainer_1y2sh_15 ">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

