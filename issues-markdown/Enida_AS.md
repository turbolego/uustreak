# WCAG Violations Report for Enida AS

**Timestamp:** 2027-01-02T08:55:33.895Z
**URL:** [https://enida.no/](https://enida.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 8

#### Affected Elements:

- **Target:** `.left-list._l6:nth-child(1) > p`
  - **HTML:** `<p>Feil på strømnettet</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.09 (foreground color: #0080a3, background color: #f3f3f3, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.left-list._l6:nth-child(2) > p`
  - **HTML:** `<p>Strømtilknytninger</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.09 (foreground color: #0080a3, background color: #f3f3f3, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.left-list._l6:nth-child(3) > p`
  - **HTML:** `<p>Jordfeil</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.09 (foreground color: #0080a3, background color: #f3f3f3, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.left-list._l6:nth-child(4) > p`
  - **HTML:** `<p>Spenningsproblemer</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.09 (foreground color: #0080a3, background color: #f3f3f3, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.left-list._l6:nth-child(5) > p`
  - **HTML:** `<p>Byggestrøm</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.09 (foreground color: #0080a3, background color: #f3f3f3, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.left-list._l6:nth-child(6) > p`
  - **HTML:** `<p>Gravemelding</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.09 (foreground color: #0080a3, background color: #f3f3f3, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.left-list._l6:nth-child(7) > p`
  - **HTML:** `<p>Nær ved avtale</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.09 (foreground color: #0080a3, background color: #f3f3f3, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.left-list._l6:nth-child(8) > p`
  - **HTML:** `<p>Andre hendvendelser</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.09 (foreground color: #0080a3, background color: #f3f3f3, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.no-image._m4.article-card:nth-child(1) > .article-card-in > .content > .art-title > h5`
  - **HTML:** `<h5>Nye Nettleiepriser fra 1. februar 2027</h5>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 12

#### Affected Elements:

- **Target:** `.header-btn:nth-child(4)`
  - **HTML:** `<a aria-label="https://esmart24web.no/Enida/Touch/Login?ReturnURL=Home%2FIndex&queryString=" href="https://esmart24web.no/Enida/Touch/Login?ReturnURL=Home%2FIndex&queryString=" class="header-btn ">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.bot-cta.home-entry > a[href$="norgespris"]`
  - **HTML:** `<a aria-label="Gå til https://enida.no/norgespris" href="https://enida.no/norgespris"> Les mer </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#module-2 > .wrapper > ._w > ._m5.mid > .arrow-link-external.bot-cta.home-entry > a`
  - **HTML:** `<a aria-label="Gå til https://enida.atlassian.net/servicedesk/customer/portal/2" href="https://enida.atlassian.net/servicedesk/customer/portal/2"> Logg inn på din kundeportal </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#module-3 > .wrapper > ._w > ._m5.mid > .arrow-link-external.bot-cta.home-entry > a`
  - **HTML:** `<a aria-label="Gå til https://esmart24web.no/Enida/Touch/Login?ReturnURL=Home%2FIndex&queryString=" href="https://esmart24web.no/Enida/Touch/Login?ReturnURL=Home%2FIndex&queryString=">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._l4._s6:nth-child(1) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://enida.no/nye-nettleiepriser-fra-1-februar-2027" href="https://enida.no/nye-nettleiepriser-fra-1-februar-2027" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._l4._s6:nth-child(2) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://enida.no/williams-forste-host-som-energimontorlaerling" href="https://enida.no/williams-forste-host-som-energimontorlaerling" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._l4._s6:nth-child(3) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://enida.no/artikkel/norgespris-i-2027-du-ma-bestille-pa-nytt" href="https://enida.no/artikkel/norgespris-i-2027-du-ma-bestille-pa-nytt" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.no-image._m4.article-card:nth-child(1) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://enida.no/nye-nettleiepriser-fra-1-februar-2027" href="https://enida.no/nye-nettleiepriser-fra-1-februar-2027" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.no-image._m4.article-card:nth-child(2) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://enida.no/williams-forste-host-som-energimontorlaerling" href="https://enida.no/williams-forste-host-som-energimontorlaerling" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.no-image._m4.article-card:nth-child(3) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://enida.no/benjamin-fikk-prove-elkraftfaget-i-praksis-2" href="https://enida.no/benjamin-fikk-prove-elkraftfaget-i-praksis-2" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `._xl4.ql:nth-child(2) > a`
  - **HTML:** `<a aria-label="Gå til https://enida.no/tilbakemeldinger" href="https://enida.no/tilbakemeldinger"> Gi tilbakemeldinger </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `._xl4.ql:nth-child(3) > a[target="_blank"]`
  - **HTML:** `<a aria-label="Gå til https://enida.atlassian.net/servicedesk/customer/portal/2" href="https://enida.atlassian.net/servicedesk/customer/portal/2" target="_blank"> Til Kundeportalen </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `div[data-cm-view="default"] > .cm__content:nth-child(1)`
  - **HTML:** `<div class="cm__content "> <h3>Denne nettsiden benytter seg av tredjeparts cookies</h3> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[data-cm-view="default"] > .cm__content:nth-child(2)`
  - **HTML:** `<div class="cm__content " style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

