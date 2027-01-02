# WCAG Violations Report for Jæren Everk AS

**Timestamp:** 2027-01-02T05:24:52.889Z
**URL:** [https://jev.no/](https://jev.no/)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `#cb-popup, .cb-tw-text-\[20px\]`
  - **HTML:** `<h1 class="cb-tw-m-0 cb-tw-text-[20px] cb-tw-leading-[1.1] cb-tw-text-[#1e1e1e] cb-tw-font-bold">Spørsmål?</h1>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.11 (foreground color: #e0e0e0, background color: #eeebf0, font size: 15.0pt (20px), font weight: bold). Expected contrast ratio of 3:1

- **Target:** `#cb-popup, .cb-tw-mt-\[3px\]`
  - **HTML:** `<p class="cb-tw-mt-[3px] cb-tw-mb-0 cb-tw-mx-0 cb-tw-text-[13px] cb-tw-text-[#1e1e1e]">Snakk med Netti</p>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.11 (foreground color: #e0e0e0, background color: #eeebf0, font size: 9.8pt (13px), font weight: normal). Expected contrast ratio of 4.5:1


### Elements must have their visible text as part of their accessible name

- **Impact:** serious
- **Description:** Ensure that elements labelled through their content must have their visible text as part of their accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright
- **Tags:** cat.semantics, wcag21a, wcag253, EN-301-549, EN-9.2.5.3, RGAAv4, RGAA-6.1.5
- **Count:** 10

#### Affected Elements:

- **Target:** `.bot-cta > a[target="_blank"]`
  - **HTML:** `<a aria-label="Gå til https://jaereneverk.digpro.se/outagemap2/?cust=jae&app=fpp" href="https://jaereneverk.digpro.se/outagemap2/?cust=jae&app=fpp" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.header-btn:nth-child(4)`
  - **HTML:** `<a aria-label="https://esmart24web.no/Jaren/Touch/Login?ReturnURL=Home%2FIndex&queryString=" href="https://esmart24web.no/Jaren/Touch/Login?ReturnURL=Home%2FIndex&queryString=" class="header-btn ">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.home-entry.bot-cta > a[href$="norgespris"]`
  - **HTML:** `<a aria-label="Gå til https://jev.no/norgespris" href="https://jev.no/norgespris"> Les mer </a>`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#module-2 > .wrapper > ._w > ._m5.mid > .arrow-link-external.home-entry.bot-cta > a`
  - **HTML:** `<a aria-label="Gå til https://powercatch-jaeren.atlassian.net/servicedesk/customer/portal/1" href="https://powercatch-jaeren.atlassian.net/servicedesk/customer/portal/1">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#module-3 > .wrapper > ._w > ._m5.mid > .arrow-link-external.home-entry.bot-cta > a`
  - **HTML:** `<a aria-label="Gå til https://esmart24web.no/Jaren/Touch/Login?ReturnURL=Home%2FIndex&queryString=" href="https://esmart24web.no/Jaren/Touch/Login?ReturnURL=Home%2FIndex&queryString=">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(1) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://jev.no/artikkel/norgespris-i-2027-du-ma-bestille-pa-nytt" href="https://jev.no/artikkel/norgespris-i-2027-du-ma-bestille-pa-nytt" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(2) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://jev.no/artikkel/norgespris" href="https://jev.no/artikkel/norgespris" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `.article-card._s6._l4:nth-child(3) > .article-card-in`
  - **HTML:** `<a aria-label="Gå til https://jev.no/fa-full-kontroll-over-stromforbruket-ditt-pa-min-side-2" href="https://jev.no/fa-full-kontroll-over-stromforbruket-ditt-pa-min-side-2" class="article-card-in">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `._xl4.ql:nth-child(3) > a[target="_blank"]`
  - **HTML:** `<a aria-label="Gå til https://esmart24web.no/Jaren/Touch/Login?ReturnURL=Home%2FIndex&queryString=" href="https://esmart24web.no/Jaren/Touch/Login?ReturnURL=Home%2FIndex&queryString=" target="_blank">`
  - **Failure summary:** Fix any of the following: Text inside the element is not included in the accessible name

- **Target:** `#cb-popup, .cb-tw-h-\[75px\]`
  - **HTML:** `<button type="button" aria-label="Åpne Netti-chat" aria-expanded="false" aria-controls="cb-page-container" aria-hidden="false" tabindex="0" class="cb-tw-h-[75px] cb-tw..." style="z-index: 2147483647;">`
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

