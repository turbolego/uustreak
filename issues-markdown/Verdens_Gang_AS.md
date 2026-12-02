# WCAG Violations Report for Verdens Gang AS

**Timestamp:** 2026-12-02T21:05:01.573Z
**URL:** [https://www.vg.no/](https://www.vg.no/)
**Total Violations:** 2

## Violation Details

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `.sch-datacontroller__text`

### <svg> elements with an img or image role must have alternative text

- **Impact:** serious
- **Description:** Ensure <svg> elements with an img, image, graphics-document or graphics-symbol role have accessible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.5
- **Count:** 3

#### Affected Elements:

- `svg[viewBox="0 0 90 45"]`
- `track-element[data-track-id="teaser:bknqov"] > ._half_1844t_36._image-top_1844t_42._teaser_1844t_6 > ._link_1844t_76.color-text-primary > ._overlap_18zt4_123._badges_1844t_52._row_18zt4_4 > ._vglive_1jziz_48._badge_1jziz_4 > svg[role="img"][viewBox="0 0 24 24"]`
- `track-element[data-track-id="teaser:6Pzl1O"] > ._half_1844t_36._image-top_1844t_42._teaser_1844t_6 > ._link_1844t_76.color-text-primary > ._overlap_18zt4_123._badges_1844t_52._row_18zt4_4 > ._vglive_1jziz_48._badge_1jziz_4 > svg[role="img"][viewBox="0 0 24 24"]`
