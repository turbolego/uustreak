# WCAG Violations Report for Dagbladet AS

**Timestamp:** 2026-12-21T04:35:48.918Z
**URL:** [https://www.dagbladet.no/](https://www.dagbladet.no/)
**Total Violations:** 2

## Violation Details

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 3

#### Affected Elements:

- **Target:** `article[data-instance="85578129"] > .color_mobile_bg-white.bg-white.hasContentPadding > a[itemprop="url"][rel=""] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"]`
  - **HTML:** `<img itemprop="image" src="https://image.dagbladet.no/?imageId=63820915&amp;cropw=100&amp;whRatio=1&amp;bbRatio=0.13671875&amp;croph=79.09604519774&amp;width=90&amp;height=90">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `article[data-instance="85551139"] > .color_mobile_bg-white.bg-white.hasContentPadding > a[itemprop="url"][rel=""] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"]`
  - **HTML:** `<img itemprop="image" src="https://image.dagbladet.no/?imageId=63820915&amp;cropw=100&amp;whRatio=1&amp;bbRatio=0.13671875&amp;croph=79.09604519774&amp;width=90&amp;height=90">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `article[data-section="meninger"] > .color_mobile_bg-white.bg-white.hasContentPadding > a[itemprop="url"][rel=""] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"]`
  - **HTML:** `<img itemprop="image" src="https://image.dagbladet.no/?imageId=85235287&amp;y=15.1&amp;cropw=54&amp;whRatio=0.67&amp;x=19.27&amp;bbRatio=1&amp;croph=54.05&amp;width=90&amp;height=90">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#am-branding > p`
  - **HTML:** `<p> Dagbladet er en del av Aller Media. Aller Media er ansvarlig for dine data på denne nettsiden. &nbsp;<a href="https://personvern.aller.no/personvern">Les mer</a> </p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

