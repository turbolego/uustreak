# WCAG Violations Report for Bergen kirkelige fellesråd

**Timestamp:** 2027-01-02T05:10:31.308Z
**URL:** [https://www.kirken.no/nb-NO/fellesrad/Bergen](https://www.kirken.no/nb-NO/fellesrad/Bergen)
**Total Violations:** 4

## Violation Details

### Elements must only use permitted ARIA attributes

- **Impact:** serious
- **Description:** Ensure ARIA attributes are not prohibited for an element's role
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 4

#### Affected Elements:

- `.disabled`
- `.cookie_cat_functional > .coi-consent-banner__checkmark`
- `.cookie_cat_statistic > .coi-consent-banner__checkmark`
- `.cookie_cat_marketing > .coi-consent-banner__checkmark`

### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#coiConsentBanner`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 14

#### Affected Elements:

- `.coi-consent-banner__cookie-details:nth-child(1) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(2) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(3) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(4) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(5) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(6) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(7) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(8) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(9) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(10) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(11) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(12) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(13) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`
- `.coi-consent-banner__cookie-details:nth-child(14) > .cookie-details__detail-container-data-processor-privacy-policy.cookie-details__detail-container[title=""] > .cookie-details__detail-content > a[href=""][target="_blank"]`

### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

- **Impact:** serious
- **Description:** Ensure that lists are structured correctly
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/list?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 2

#### Affected Elements:

- `.content-area-float-fix:nth-child(7) > .stand-alone-module > ul`
- `.content-area-float-fix:nth-child(10) > .stand-alone-module > ul`
