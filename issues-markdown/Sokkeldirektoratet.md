# WCAG Violations Report for Sokkeldirektoratet

**Timestamp:** 2027-01-02T05:41:41.223Z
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
- `#chart-container-zing-oil-795bed0a-7acc-48ae-893f-a7feea0778db-text-ruler`
- `#chart-container-zing-liquid-e3baa638-d878-4a08-be72-9675983f0f70-text-ruler`
- `#chart-container-zing-gas-8a534400-2b15-4807-ae39-b77fbd8a6245-text-ruler`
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
