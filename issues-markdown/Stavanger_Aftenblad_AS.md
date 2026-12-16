# WCAG Violations Report for Stavanger Aftenblad AS

**Timestamp:** 2026-12-16T12:21:42.893Z
**URL:** [https://www.aftenbladet.no/](https://www.aftenbladet.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 7

#### Affected Elements:

- `iframe[title="Skatt-frontboks"], li:nth-child(1) > a`
- `iframe[title="Skatt-frontboks"], li:nth-child(2) > a`
- `iframe[title="Skatt-frontboks"], li:nth-child(3) > a`
- `iframe[title="Skatt-frontboks"], li:nth-child(4) > a`
- `iframe[title="Skatt-frontboks"], li:nth-child(5) > a`
- `iframe[title="Skatt-frontboks"], li:nth-child(6) > a`
- `iframe[title="Tips oss"], .headline`

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 40

#### Affected Elements:

- `._container_adooa_1:nth-child(1) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(2) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(3) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(4) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(5) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(6) > ._poster_adooa_17[loading="lazy"]`
- `img[alt="Helsedirektøren med klar tale"]`
- `._container_adooa_1:nth-child(8) > ._poster_adooa_17[loading="lazy"]`
- `img[alt="Trenger du boktips til jul?"]`
- `._container_adooa_1:nth-child(10) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(11) > ._poster_adooa_17[loading="lazy"]`
- `img[alt="Leser folk? "]`
- `._container_adooa_1:nth-child(13) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(14) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(15) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(16) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(17) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(18) > ._poster_adooa_17[loading="lazy"]`
- `img[alt="– Hele klubben står på hodet"]`
- `._container_adooa_1:nth-child(20) > ._poster_adooa_17[loading="lazy"]`
- `img[alt="– Gå rett i strupen på dem"]`
- `._container_adooa_1:nth-child(22) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(23) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(24) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(25) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(26) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(27) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(28) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(29) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(30) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(31) > ._poster_adooa_17[loading="lazy"]`
- `img[alt="Skattemeldingen er ute!"]`
- `._container_adooa_1:nth-child(33) > ._poster_adooa_17[loading="lazy"]`
- `._container_adooa_1:nth-child(34) > ._poster_adooa_17[loading="lazy"]`
- `img[alt="Den store pinnekjøttesten"]`
- `img[alt="Her pakker de hele døgnet"]`
- `._container_adooa_1:nth-child(37) > ._poster_adooa_17[loading="lazy"]`
- `img[alt="Blir du lurt på Black Friday?"]`
- `img[alt="Kan man drikke seg rynkefri?"]`
- `._container_adooa_1:nth-child(40) > ._poster_adooa_17[loading="lazy"]`

### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 3

#### Affected Elements:

- `track-element[data-track-id="teaser:114102"] > ._podcast_drfin_1 > ._meta_drfin_64 > ._root_me3cj_65._small_me3cj_88[vendor="sa"]`
- `audio-play-button[title="– Vi har aldri\a sett maken"]`
- `track-element[data-track-id="teaser:114089"] > ._podcast_drfin_1 > ._meta_drfin_64 > ._root_me3cj_65._small_me3cj_88[vendor="sa"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- `.sch-datacontroller__text`
