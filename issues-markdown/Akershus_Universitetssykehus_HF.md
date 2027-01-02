# WCAG Violations Report for Akershus Universitetssykehus HF

**Timestamp:** 2027-01-02T05:06:46.325Z
**URL:** [https://ocher.no/](https://ocher.no/)
**Total Violations:** 2

## Violation Details

### Links must be distinguishable without relying on color

- **Impact:** serious
- **Description:** Ensure links are distinguished from surrounding text in a way that does not rely on color
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright
- **Tags:** cat.color, wcag2a, wcag141, TTv5, TT13.a, EN-301-549, EN-9.1.4.1, RGAAv4, RGAA-10.6.1
- **Count:** 6

#### Affected Elements:

- `a[rel="attachment wp-att-1130"]`
- `p:nth-child(2) > a`
- `#post-1109 > .entry-content > p:nth-child(1) > a`
- `p:nth-child(3) > a:nth-child(2)`
- `p:nth-child(3) > a:nth-child(3)`
- `p:nth-child(3) > a:nth-child(4)`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `#cookie-law-info-bar`
