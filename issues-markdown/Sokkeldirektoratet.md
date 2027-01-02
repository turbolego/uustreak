# WCAG Violations Report for Sokkeldirektoratet

**Timestamp:** 2027-01-02T08:49:58.292Z
**URL:** [https://www.sodir.no/](https://www.sodir.no/)
**Total Violations:** 4

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.frontpage__campaign-figcaption-link > h3`
  - **HTML:** `<h3>Ny rapport bekrefter betydelige mineralressurser på sokkelen</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 7

#### Affected Elements:

- **Target:** `img[alt="Faktasider"]`
  - **HTML:** `<img class="img" src="/4b00ce/globalassets/1-sodir/ikoner/faktasider.svg" alt="Faktasider" title="Faktasider">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Faktakart"]`
  - **HTML:** `<img class="img" src="/4a460b/globalassets/1-sodir/ikoner/faktakart.svg" alt="Faktakart" title="Faktakart">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Resultat av leteboring"]`
  - **HTML:** `<img class="img" src="/4a460b/globalassets/1-sodir/ikoner/resultat-av-leteboring.svg" alt="Resultat av leteboring" title="Resultat av leteboring">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Geofysiske undersøkelser"]`
  - **HTML:** `<img class="img" src="/4a460b/globalassets/1-sodir/ikoner/geofysiske-undersokelser.svg" alt="Geofysiske undersøkelser" title="Geofysiske undersøkelser">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="CO2-lagring"]`
  - **HTML:** `<img class="img" src="/4ae41f/globalassets/1-sodir/ikoner/co-2-lagring.svg" alt="CO2-lagring" title="CO2-lagring">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Havbunnsmineraler"]`
  - **HTML:** `<img class="img" src="/4a460b/globalassets/1-sodir/ikoner/havbunnsmineraler.svg" alt="Havbunnsmineraler" title="Havbunnsmineraler">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Data og analyser"]`
  - **HTML:** `<img class="img" src="/4a460b/globalassets/1-sodir/ikoner/apne-data.svg" alt="Data og analyser" title="Data og analyser">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 8

#### Affected Elements:

- **Target:** `h1`
  - **HTML:** `<h1 class="visually-hidden">Sokkeldirektoratet</h1>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#chart-container-zing-oil-3482d565-7c97-401e-ad7a-1e8d5fea7cfb-text-ruler`
  - **HTML:** `<div id="chart-container-zing-oil-3482d565-7c97-401e-ad7a-1e8d5fea7cfb-text-ruler" class="zc-text-ruler" style="white-space: nowrap; top: -9999px; left: -9999px; position: absolute; font-size: 18px; font-family: arial; font-weight: normal;…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#chart-container-zing-liquid-b5c84081-1421-43be-95fa-766a70e7f92c-text-ruler`
  - **HTML:** `<div id="chart-container-zing-liquid-b5c84081-1421-43be-95fa-766a70e7f92c-text-ruler" class="zc-text-ruler" style="white-space: nowrap; top: -9999px; left: -9999px; position: absolute; font-size: 12px; font-family: &quot;Open Sans&quot;; f…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#chart-container-zing-gas-eb37382e-f49f-4c60-a332-65e06a690261-text-ruler`
  - **HTML:** `<div id="chart-container-zing-gas-eb37382e-f49f-4c60-a332-65e06a690261-text-ruler" class="zc-text-ruler" style="white-space: nowrap; top: -9999px; left: -9999px; position: absolute; font-size: 12px; font-family: &quot;Open Sans&quot;; font…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.cookie-consent-modal-header > h2`
  - **HTML:** `<h2>Godta informasjonskapsler</h2>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.cookie-consent-language-switcher`
  - **HTML:** `<div class="cookie-consent-language-switcher"> <a class="logo-row-tool logo-row-tool-language" href="/en">English</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.cookie-consent-modal-description`
  - **HTML:** `<div class="cookie-consent-modal-description">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.cookie-consent-actions`
  - **HTML:** `<div class="cookie-consent-actions"> <a id="consent-accept-all" class="button expand primary">Godkjenn alle</a> <a id="consent-accept-necessary" class="button expand secondary">Bare nødvendige</a> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks


### Elements should not have tabindex greater than zero

- **Impact:** serious
- **Description:** Ensure tabindex attribute values are not greater than 0
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/tabindex?application=playwright
- **Tags:** cat.keyboard, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.skip-link`
  - **HTML:** `<a href="#main" class="skip-link" tabindex="1">Til hovedinnhold</a>`
  - **Failure summary:** Fix any of the following: Element has a tabindex greater than 0

