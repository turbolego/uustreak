# WCAG Violations Report for Interkommunalt arkiv Troms IKS

**Timestamp:** 2027-01-01T20:02:46.827Z
**URL:** [https://tidsmaskintroms.no/](https://tidsmaskintroms.no/)
**Total Violations:** 6

## Violation Details

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- `h4:nth-child(6)`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 6

#### Affected Elements:

- `#\31 882 > .col-lg-7.col-md-7.col-sm-12 > h4:nth-child(3)`
- `#\31 917 > .col-lg-7.col-md-7.col-sm-12 > h4`
- `#\31 953 > .col-lg-7.col-md-7.col-sm-12 > h4`
- `#\31 964 > .col-lg-7.col-md-7.col-sm-12 > h4`
- `#\32 014 > .col-lg-7.col-md-7.col-sm-12 > h4`
- `#\32 017 > .col-lg-7.col-md-7.col-sm-12 > h4`

### Document should not have more than one contentinfo landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one contentinfo landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#yellow`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#yellow`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 3

#### Affected Elements:

- `#\31 898 > .col-lg-5.col-md-5.ev_image > a[rel="lightbox"]`
- `#\32 014 > .col-lg-5.col-md-5.ev_image > a[rel="lightbox"]`
- `#\32 017 > .col-lg-5.col-md-5.ev_image > a[rel="lightbox"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 2

#### Affected Elements:

- `.skip-link`
- `#byline`
