# WCAG Violations Report for Nordreisa kommune

**Timestamp:** 2026-12-28T12:31:58.552Z
**URL:** [https://www.nordreisa.kommune.no/](https://www.nordreisa.kommune.no/)
**Total Violations:** 5

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 6

#### Affected Elements:

- **Target:** `.view-header > a[href$="nyheter"]`
  - **HTML:** `<a href="/nyheter">Se alle nyheter</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.3 (foreground color: #448760, background color: #ffffff, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.card--article_node_teaser.card.card--grid-item:nth-child(3) > .article__link > .card__copy > .field-ingress`
  - **HTML:** `<div class="field-ingress"> Hvordan ser behovet for helse- og omsorgstjenester ut i Nordreisa i årene som kommer? Nå kan du gi innspill til kunnskapsgrunnlaget som skal danne grunnlaget for kommunens nye helse- og omsorgsplan. Høringsfrist…`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.08 (foreground color: #448760, background color: #f9f9f9, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href$="kalender"]`
  - **HTML:** `<a href="/kalender">Se alle arrangementer</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.3 (foreground color: #448760, background color: #ffffff, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `p > span > a[rel="noopener"][target="_blank"]`
  - **HTML:** `<a href="/personvern-og-informasjonskapsler-0" target="_blank" rel="noopener">Personvernerklæring</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.12 (foreground color: #448760, background color: #fafafa, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `.cm-btn-decline`
  - **HTML:** `<button type="button" class="cm-btn cm-btn-decline cm-btn-danger cn-decline">Avslå</button>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.12 (foreground color: #448760, background color: #fafafa, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.cm-btn-success`
  - **HTML:** `<button type="button" class="cm-btn cm-btn-success cm-btn-info cm-btn-accept">Aksepter alle</button>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.3 (foreground color: #ffffff, background color: #448760, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 16

#### Affected Elements:

- **Target:** `a[href="/node/245"]`
  - **HTML:** `<a href="/node/245" class="tile__link" aria-label="Link (opens in a new window)">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/231"]`
  - **HTML:** `<a href="/node/231" class="tile__link" aria-label="Link (opens in a new window)">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/289"]`
  - **HTML:** `<a href="/node/289" class="tile__link" aria-label="Link (opens in a new window)">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href$="avfallsservice.no/"]`
  - **HTML:** `<a href="https://www.avfallsservice.no/" target="_blank" rel="noopener noreferrer" class="tile__link" aria-label="Link (opens in a new window)">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/259"]`
  - **HTML:** `<a href="/node/259" class="tile__link" aria-label="Link (opens in a new window)">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/296"]`
  - **HTML:** `<a href="/node/296" class="tile__link" aria-label="Link (opens in a new window)">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/232"]`
  - **HTML:** `<a href="/node/232" class="tile__link" aria-label="Link (opens in a new window)">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/280"]`
  - **HTML:** `<a href="/node/280" class="tile__link" aria-label="Link (opens in a new window)">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/306"]`
  - **HTML:** `<a href="/node/306" class="tile__link" aria-label="Link (opens in a new window)"><h3 class="tile__title">Kommunale avgifter</h3><p class="tile__intro-text">Se faktura, satser og betalingsfrister.</p></a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/39"]`
  - **HTML:** `<a href="/node/39" class="tile__link" aria-label="Link (opens in a new window)"><h3 class="tile__title">Søk om barnehageplass</h3><p class="tile__intro-text">Finn barnehage og søk om plass</p></a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/282"]`
  - **HTML:** `<a href="/node/282" class="tile__link" aria-label="Link (opens in a new window)"><h3 class="tile__title">Finn skjema</h3><p class="tile__intro-text">Finn og send inn digitalt skjema.</p></a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/286"]`
  - **HTML:** `<a href="/node/286" class="tile__link" aria-label="Link (opens in a new window)"><h3 class="tile__title">Priser på kommunale tjenester</h3><p class="tile__intro-text">Se gjeldende gebyrer og priser.</p></a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.has-4-columns.wp-block-columns:nth-child(9) > .is-25-column.wp-block-column:nth-child(1) > .is-style-arrow.wp-block-rm-gutenberg-landingpage-builder-tile > .tile__link[aria-label="Link (opens in a new window)"]`
  - **HTML:** `<a href="https://arealplaner.no/nordreisa5544/arealplaner/search" class="tile__link" aria-label="Link (opens in a new window)"><h3 class="tile__title">Areal- og reguleringsplaner</h3><p class="tile__intro-text">Se planer og finn hva som gj…`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/308"]`
  - **HTML:** `<a href="/node/308" class="tile__link" aria-label="Link (opens in a new window)"><h3 class="tile__title">Kartportal</h3><p class="tile__intro-text">Søk etter adresse eller eiendom i kartet</p></a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `a[href="/node/293"]`
  - **HTML:** `<a href="/node/293" class="tile__link" aria-label="Link (opens in a new window)"><h3 class="tile__title">Meld om feil eller mangler</h3><p class="tile__intro-text">Meld fra om noe som bør utbedres</p></a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.has-4-columns.wp-block-columns:nth-child(9) > .is-25-column.wp-block-column:nth-child(4) > .is-style-arrow.wp-block-rm-gutenberg-landingpage-builder-tile > .tile__link[aria-label="Link (opens in a new window)"]`
  - **HTML:** `<a href="https://innsynpluss.onacos.no/nordreisa/" class="tile__link" aria-label="Link (opens in a new window)"><h3 class="tile__title">Innsynsportalen</h3><p class="tile__intro-text">Søk i postliste og offentlige dokumenter</p></a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `header`
  - **HTML:** `<header class="header animated headroom--top headroom--not-bottom">`
  - **Failure summary:** Fix any of the following: Document has more than one banner landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `header`
  - **HTML:** `<header class="header animated headroom--top headroom--not-bottom">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#main-content`
  - **HTML:** `<div class="main main--front" id="main-content" aria-label="Etapside, Aktuelt, snarveier og arrangementer">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

