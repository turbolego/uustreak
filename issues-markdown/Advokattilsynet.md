# WCAG Violations Report for Advokattilsynet

**Timestamp:** 2026-12-20T03:59:21.230Z
**URL:** [https://tilsynet.no/](https://tilsynet.no/)
**Total Violations:** 1

## Violation Details

### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 6

#### Affected Elements:

- **Target:** `a[aria-label="Telefonen er stengd i jula"]`
  - **HTML:** `<a class="articleItem" href="/aktuelt/telefonen-er-stengd-i-jula" aria-label="Telefonen er stengd i jula">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.articleItem:nth-child(2)`
  - **HTML:** `<a class="articleItem" href="/aktuelt/korte-og-presise-henvendelser-gir-raskere-svar" aria-label="Korte og presise henvendelser gir raskere svar">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.articleItem:nth-child(3)`
  - **HTML:** `<a class="articleItem" href="/aktuelt/amla-har-publisert-nye-retningslinjer-og-har-to-horinger-ute" aria-label="AMLA har publisert nye retningslinjer og har to høringer ute">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.articleItem:nth-child(4)`
  - **HTML:** `<a class="articleItem" href="/aktuelt/amla-lanserer-oversikt-over-arbeidet-med-eus-felles-hvitvaskingsregelverk" aria-label="AMLA lanserer oversikt over arbeidet med EUs felles hvitvaskingsregelverk">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.articleItem:nth-child(5)`
  - **HTML:** `<a class="articleItem" href="/aktuelt/vedtak-mot-sands-advokatfirma-omgjores" aria-label="Vedtak mot SANDS Advokatfirma AS - Gebyret omgjøres, pålegget og refusjonen står fast">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.articleItem:nth-child(6)`
  - **HTML:** `<a class="articleItem" href="/aktuelt/byter-advokatverksemda-organisasjonsnummer" aria-label="Byter advokatverksemda organisasjonsnummer? Hugs å melde frå i god tid!">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

