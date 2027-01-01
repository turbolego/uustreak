# WCAG Violations Report for Norwegian Air Shuttle ASA

**Timestamp:** 2027-01-01T20:16:19.597Z
**URL:** [https://www.norwegian.com/](https://www.norwegian.com/)
**Total Violations:** 6

## Violation Details

### ARIA attributes must be used as specified for the element's role

- **Impact:** serious
- **Description:** Ensure ARIA attributes are used as described in the specification of the element's role
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-conditional-attr?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- `#ot-bnr-grp-id-C0001`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- `.smartbanner__button__label`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#ot-bnr-hdr-id-C0001`

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 13

#### Affected Elements:

- `img[data-src$="dk.svg"]`
- `img[data-src$="de.svg"]`
- `img[data-src$="es.svg"]`
- `img[data-src$="fi.svg"]`
- `img[data-src$="fr.svg"]`
- `img[data-src$="it.svg"]`
- `img[data-src$="nl.svg"]`
- `img[data-src$="no.svg"]`
- `img[data-src$="en.svg"]`
- `img[data-src$="pl.svg"]`
- `img[data-src$="se.svg"]`
- `img[data-src$="uk.svg"]`
- `img[data-src$="us.svg"]`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- `.smartbanner__exit`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `.smartbanner`
