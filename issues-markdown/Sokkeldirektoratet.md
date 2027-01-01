# WCAG Violations Report for Sokkeldirektoratet

**Timestamp:** 2027-01-01T20:20:02.912Z
**URL:** [https://www.sodir.no/](https://www.sodir.no/)
**Total Violations:** 4

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.frontpage__campaign-figcaption-link > h3`

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 7

#### Affected Elements:

- `img[alt="Faktasider"]`
- `img[alt="Faktakart"]`
- `img[alt="Resultat av leteboring"]`
- `img[alt="Geofysiske undersøkelser"]`
- `img[alt="CO2-lagring"]`
- `img[alt="Havbunnsmineraler"]`
- `img[alt="Data og analyser"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 8

#### Affected Elements:

- `h1`
- `#chart-container-zing-oil-b68e0497-3f74-482a-b0e3-896fb0fe011b-text-ruler`
- `#chart-container-zing-liquid-eef934dd-251a-404e-bde8-649c14917058-text-ruler`
- `#chart-container-zing-gas-bc3e46c9-64a2-4a62-9c07-77750ee27343-text-ruler`
- `.cookie-consent-modal-header > h2`
- `.cookie-consent-language-switcher`
- `.cookie-consent-modal-description`
- `.cookie-consent-actions`

### Elements should not have tabindex greater than zero

- **Impact:** serious
- **Description:** Ensure tabindex attribute values are not greater than 0
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/tabindex?application=playwright
- **Tags:** cat.keyboard, best-practice
- **Count:** 1

#### Affected Elements:

- `.skip-link`
