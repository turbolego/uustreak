# WCAG Violations Report for Dagbladet AS

**Timestamp:** 2026-12-08T10:13:09.518Z
**URL:** [https://www.dagbladet.no/](https://www.dagbladet.no/)
**Total Violations:** 2

## Violation Details

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 5

#### Affected Elements:

- `article[data-instance="85521177"] > .bg-white.color_mobile_bg-white.hasContentPadding > a[rel=""][itemprop="url"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"]`
- `article[data-tag="meninger,leder1"] > .bg-white.color_mobile_bg-white.hasContentPadding > a[rel=""][itemprop="url"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"]`
- `article[data-instance="85518563"] > .bg-white.color_mobile_bg-white.hasContentPadding > a[rel=""][itemprop="url"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"]`
- `article[data-instance="85518544"] > .bg-white.color_mobile_bg-white.hasContentPadding > a[rel=""][itemprop="url"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"]`
- `article[data-element-guid="teaser-85517461"] > .bg-white.color_mobile_bg-white.hasContentPadding > a[rel=""][itemprop="url"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `#am-branding > p`
