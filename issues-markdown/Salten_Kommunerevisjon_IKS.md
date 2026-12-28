# WCAG Violations Report for Salten Kommunerevisjon IKS

**Timestamp:** 2026-12-28T12:23:18.963Z
**URL:** [https://salten-revisjon.no/](https://salten-revisjon.no/)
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

- **Target:** `#uub`
  - **HTML:** `<a id="uub" href="https://digitaltbyra.no" target="_blank" aria-label="Universelt utformet nettside fra Digitalt Byrå. Lenke åpnes i nytt vindu"> <span>Universelt utformet nettside<i class="fab fa-accessible-icon"></i></span><span>fra Digi…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.pbconfwrap > h2`
  - **HTML:** `<h2>Personvern og informasjonskapsler</h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.pbconfwrap > p`
  - **HTML:** `<p>Denne siden bruker ikke informasjonskapsler (cookies) foruten de som er nødvendige for å få siden til å fungere.<br> <a href="/ac/personvernerklaering">Les mer om personvern og informasjonskapsler</a></p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bottom-byline`
  - **HTML:** `<div class="bottom-byline">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

