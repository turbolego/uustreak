# WCAG Violations Report for If Skadeforsikring NUF

**Timestamp:** 2026-12-03T00:51:06.753Z
**URL:** [https://www.if.no/privat](https://www.if.no/privat)
**Total Violations:** 3

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 6

#### Affected Elements:

- **Target:** `img[alt="Bilforsikring"]`
  - **HTML:** `<img class="if size-100p object-cover" loading="lazy" alt="Bilforsikring" src="https://v.imgi.no/d2t6q4aul3-MOODBOARD/2042" srcset="https://v.imgi.no/d2t6q4aul3-MOODBOARD/300 300w, https://v.imgi.no/d2t6q4aul3-MOODBOARD/660 660w" role="pre…`
  - **Failure summary:** Fix any of the following: ARIA role presentation is not allowed for given element

- **Target:** `img[alt="Møbler i en stue"]`
  - **HTML:** `<img class="if size-100p object-cover" loading="lazy" alt="Møbler i en stue" src="https://v.imgi.no/leuqjlyxrv-MOODBOARD/2042" srcset="https://v.imgi.no/leuqjlyxrv-MOODBOARD/300 300w, https://v.imgi.no/leuqjlyxrv-MOODBOARD/660 660w" role="…`
  - **Failure summary:** Fix any of the following: ARIA role presentation is not allowed for given element

- **Target:** `img[alt="Best i test på skadeoppgjør!"]`
  - **HTML:** `<img class="if size-100p object-..." loading="lazy" alt="Best i test på skade..." src="https://v.imgi.no/u8..." srcset="https://v.imgi.no/u8..." sizes="(max-width: 450px) 4..." role="presentation">`
  - **Failure summary:** Fix any of the following: ARIA role presentation is not allowed for given element

- **Target:** `img[alt="Mer enn bare forsikring"]`
  - **HTML:** `<img class="if size-100p object-..." loading="lazy" alt="Mer enn bare forsikr..." src="https://v.imgi.no/5c..." srcset="https://v.imgi.no/5c..." sizes="(max-width: 450px) 4..." role="presentation">`
  - **Failure summary:** Fix any of the following: ARIA role presentation is not allowed for given element

- **Target:** `img[alt="Vi forsikrer bedriften din"]`
  - **HTML:** `<img class="if size-100p object-..." loading="lazy" alt="Vi forsikrer bedrift..." src="https://v.imgi.no/yy..." srcset="https://v.imgi.no/yy..." sizes="(max-width: 450px) 4..." role="presentation">`
  - **Failure summary:** Fix any of the following: ARIA role presentation is not allowed for given element

- **Target:** `#\34 918e54c78ff4b6196cc68c37b90a4c7 > .split.small > .gap-0.section-content.op > .image > .size-100p.object-cover[loading="lazy"]`
  - **HTML:** `<img class="if size-100p object-..." loading="lazy" alt="Stressparadokset: vi..." src="https://v.imgi.no/6q..." srcset="https://v.imgi.no/6q..." sizes="(max-width: 450px) 4..." role="presentation">`
  - **Failure summary:** Fix any of the following: ARIA role presentation is not allowed for given element


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#\32 cf3a8de20324547892b3bffed2bad8b > .weight-medium`
  - **HTML:** `<h4 class="if typography ui medium weight-medium">Jeg vil ...</h4>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#\32 cf3a8de20324547892b3bffed2bad8b`
  - **HTML:** `<nav class="if flex-column gap-16" id="2cf3a8de20324547892b3bffed2bad8b">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

