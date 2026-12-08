# WCAG Violations Report for Stavanger Aftenblad AS

**Timestamp:** 2026-12-08T10:40:47.720Z
**URL:** [https://www.aftenbladet.no/](https://www.aftenbladet.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Embedded code from Innhold i iframe
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 7

#### Affected Elements:

- **Target:** `iframe[title="Skatt-frontboks"], li:nth-child(1) > a`
  - **HTML:** `<a target="_top" class="svelte-a0hs2a" href="//www.aftenbladet.no/i/KLyzrX#/2025/11/1103">Stavanger</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.92 (foreground color: #ffffff, background color: #1a7cfd, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `iframe[title="Skatt-frontboks"], li:nth-child(2) > a`
  - **HTML:** `<a target="_top" class="svelte-a0hs2a" href="//www.aftenbladet.no/i/KLyzrX#/2025/11/1108">Sandnes</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.92 (foreground color: #ffffff, background color: #1a7cfd, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `iframe[title="Skatt-frontboks"], li:nth-child(3) > a`
  - **HTML:** `<a target="_top" class="svelte-a0hs2a" href="//www.aftenbladet.no/i/KLyzrX#/2025/11/1124">Sola</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.92 (foreground color: #ffffff, background color: #1a7cfd, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `iframe[title="Skatt-frontboks"], li:nth-child(4) > a`
  - **HTML:** `<a target="_top" class="svelte-a0hs2a" href="//www.aftenbladet.no/i/KLyzrX#/2025/11/1120">Klepp</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.92 (foreground color: #ffffff, background color: #1a7cfd, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `iframe[title="Skatt-frontboks"], li:nth-child(5) > a`
  - **HTML:** `<a target="_top" class="svelte-a0hs2a" href="//www.aftenbladet.no/i/KLyzrX#/2025/11/1121">Time</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.92 (foreground color: #ffffff, background color: #1a7cfd, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `iframe[title="Skatt-frontboks"], li:nth-child(6) > a`
  - **HTML:** `<a target="_top" class="svelte-a0hs2a" href="//www.aftenbladet.no/i/KLyzrX#/2025/11/1119">Hå</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.92 (foreground color: #ffffff, background color: #1a7cfd, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `iframe[title="Tips oss"], .headline`
  - **HTML:** `<span class="headline">Tips oss</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.1 (foreground color: #ffffff, background color: #0083cc, font size: 12.6pt (16.8px), font weight: bold). Expected contrast ratio of 4.5:1


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#application`
  - **HTML:** `<main id="application">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 3

#### Affected Elements:

- **Target:** `track-element[data-track-id="teaser:114058"] > ._podcast_drfin_1 > ._meta_drfin_64 > ._root_me3cj_65._small_me3cj_88[vendor="sa"]`
  - **HTML:** `<audio-play-button asset-id="114058" vendor="sa" provider="sa" title="Livepod fra Viking-trening før Feyenoord-kampen" class="label-medium _root_me3cj_65 _small_me3cj_88" role="button" tabindex="0" data-track-click="" data-state="idle">`
  - **Failure summary:** Fix any of the following: Using a negative tabindex on an element inside an interactive control does not prevent assistive technologies from focusing the element (even with aria-hidden="true")

- **Target:** `track-element[data-track-id="teaser:114036"] > ._podcast_drfin_1 > ._meta_drfin_64 > ._root_me3cj_65._small_me3cj_88[vendor="sa"]`
  - **HTML:** `<audio-play-button asset-id="114036" vendor="sa" provider="sa" title="Begynner du også å bli lei av KI, Inga Strümke?" class="label-medium _root_me3cj_65 _small_me3cj_88" role="button" tabindex="0" data-track-click="" data-state="idle">`
  - **Failure summary:** Fix any of the following: Using a negative tabindex on an element inside an interactive control does not prevent assistive technologies from focusing the element (even with aria-hidden="true")

- **Target:** `track-element[data-track-id="teaser:114045"] > ._podcast_drfin_1 > ._meta_drfin_64 > ._root_me3cj_65._small_me3cj_88[vendor="sa"]`
  - **HTML:** `<audio-play-button asset-id="114045" vendor="sa" provider="sa" title="Vikings «Hawaii-seier»: – Det betyr så mye!" class="label-medium _root_me3cj_65 _small_me3cj_88" role="button" tabindex="0" data-track-click="" data-state="idle">`
  - **Failure summary:** Fix any of the following: Using a negative tabindex on an element inside an interactive control does not prevent assistive technologies from focusing the element (even with aria-hidden="true")


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.sch-datacontroller__text`
  - **HTML:** `<span class="sch-datacontroller__text">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

