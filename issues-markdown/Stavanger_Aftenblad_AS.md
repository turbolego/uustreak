# WCAG Violations Report for Stavanger Aftenblad AS

**Timestamp:** 2026-12-16T12:21:42.893Z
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


### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 40

#### Affected Elements:

- **Target:** `._container_adooa_1:nth-child(1) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Mann omkom i boligbrann i Oltedal" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/4a2ed01ded085d2f3602d9b0920e63f8.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(2) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Karsten Blomvik reagerer: - Utrolig frustrerende" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/45f9af43b4e5e76fc90b7179cb6b60f1.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(3) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Samler skolen til iskald juletradisjon" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/b52b00972f0e16aa77b44fb6aca52365.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(4) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Tripic om rivaliseringen med Glimt" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/6cc3a4b2535f132d290cd57880d4f5be.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(5) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Speedometeret viste hele 145 km/t" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/b78178a9d6fa0e1dfe2c317387e6a74b.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(6) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Deler morsom historie om trenersønnen" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/0f520dadbb5fade16cca30526a82e870.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Helsedirektøren med klar tale"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Helsedirektøren med klar tale" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/8be9162c01ab127e758809567d9857c8.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(8) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Slik skal Viking bruke juleferien" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/f773c3116b86330867a28b6d83a70b7b.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Trenger du boktips til jul?"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Trenger du boktips til jul?" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/b148843b3648459999c0fe9a4f92b4dd.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(10) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Kongsgård og St. Olav kan få felles rektor og skolenavn" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/b0f197a500e83ddc48adddd2b5f5af12.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(11) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Equinors nye oljefunn i Nordsjøen" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/76dd4b5265799e73731a99949b63fee4.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Leser folk? "]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Leser folk? " loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/1c0bbb74c1133cadc654435459c09d61.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(13) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="91-åringen kom seg endelig på sin første kamp" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/a1b1918f1fe9339c5cc28bbdab2b165f.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(14) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Disse julekalenderne ser flest på i år" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/339784d8321146c78c134d952434e33c.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(15) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Tok fullstendig av etter annulleringen" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/951b8da5e35b779ae57fbce28d0d2bdf.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(16) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="- For et par dager siden var jeg veldig mot VAR" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/d2e3fd50317a65918c726b08da5e0d4c.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(17) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Supporterne er håpefulle før kampen" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/9f4d32d2dce19fcb2daaeaac512275c3.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(18) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Da Svartnissen ble syk, måtte Kathrine steppe inn" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/5f0e73f995af7cc978a2dbc2e55cf562.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="– Hele klubben står på hodet"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="– Hele klubben står på hodet" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/835f1f0c79a29e5d321a4c60ef7b5ff5.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(20) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="– Vi kan slå alle på hjemmebane" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/ec0e423d06526007b807fe2e3e6d2760.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="– Gå rett i strupen på dem"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="– Gå rett i strupen på dem" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/898fd33a02ca1f702a6ad8ef923c33d9.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(22) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Tar fullstendig av etter Tripic-perle" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/6a83450e4aa85d163fe39f47353f44c2.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(23) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Da huset ble stille, kom Isabelle" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/c0a0db0f4a906442fd63eca2ca7bad1b.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(24) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="De går på landets største videregående skole" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/8a6a2c5aba66cf64d1d085ef51b43da1.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(25) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Ronny Sigbjørnsen driver ti McDonald's-restauranter" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/c56d2fb5b0c342f82721337a9ad2cd62.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(26) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Tripic avslører sin juletradisjon" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/614b9f29071baf42f1d6e81c89442dc1.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(27) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Utvider kokevarselet i Stavanger" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/86065ee97d5056ddbde899b893a9085c.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(28) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Jakob og Filip Ingebrigtsen bryter med Sandnes IL" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/b8be70b13925c1507ba5fb44cd7fe00e.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(29) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Disse artistene kommer til Vaulen i 2027" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/e74e0b8dd6b5f758f52bcf0346adda82.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(30) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Ståle Kyllingstad bryr seg lite om skattelistene" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/c893dd5bd74e9f875583a6cb35693ed7.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(31) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Har det blitt vanskeligere å få jobb?" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/22ee90bd6f4f8f6142989c468ef462ad.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Skattemeldingen er ute!"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Skattemeldingen er ute!" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/55941b5bf3526def01bea5b1b855abef.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(33) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Dette tjente Viking-spillerne i 2025" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/1a4a48d04571e477191a0b1b99357541.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(34) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="– Har vært en tung, tung periode" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/9baaa004d1c7ee6cb031cfbad60a64c8.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Den store pinnekjøttesten"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Den store pinnekjøttesten" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/2f1ce4c52413d0081b42994552c7244c.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Her pakker de hele døgnet"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Her pakker de hele døgnet" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/63a9d3e55f1324a06fc579b2f30606a8.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(37) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Styres Humor-Norge av en liten Oslo-gjeng?" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/6ea0b579a522617ed3534a119cdd81a7.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Blir du lurt på Black Friday?"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Blir du lurt på Black Friday?" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/61a3b59d99665491cb0dab4a4dabe5e8.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `img[alt="Kan man drikke seg rynkefri?"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Kan man drikke seg rynkefri?" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/b0e9cf7a9849b01644006ce52608173f.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text

- **Target:** `._container_adooa_1:nth-child(40) > ._poster_adooa_17[loading="lazy"]`
  - **HTML:** `<img class="_poster_adooa_17" alt="Viking-supporterne på vei til stadion" loading="lazy" src="https://images.stream.schibsted.media/users/sa_/images/ae403aa83e6a48411424af660af5b41c.jpg?t[]=c296x444q50">`
  - **Failure summary:** Fix all of the following: Element contains <img> element with alt text that duplicates existing text


### Interactive controls must not be nested

- **Impact:** serious
- **Description:** Ensure interactive controls are not nested as they are not always announced by screen readers or can cause focus problems for assistive technologies
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/nested-interactive?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 3

#### Affected Elements:

- **Target:** `track-element[data-track-id="teaser:114102"] > ._podcast_drfin_1 > ._meta_drfin_64 > ._root_me3cj_65._small_me3cj_88[vendor="sa"]`
  - **HTML:** `<audio-play-button asset-id="114102" vendor="sa" provider="sa" title="Hvem bestemmer hva som er løye, Karsten Blomvik?" class="label-medium _root_me3cj_65 _small_me3cj_88" role="button" tabindex="0" data-track-click="" data-state="idle">`
  - **Failure summary:** Fix any of the following: Using a negative tabindex on an element inside an interactive control does not prevent assistive technologies from focusing the element (even with aria-hidden="true")

- **Target:** `audio-play-button[title="– Vi har aldri\a sett maken"]`
  - **HTML:** `<audio-play-button asset-id="114099" vendor="sa" provider="sa" title="– Vi har aldri sett maken" class="label-medium _root_me3cj_65 _small_me3cj_88" role="button" tabindex="0" data-track-click="" data-state="idle">`
  - **Failure summary:** Fix any of the following: Using a negative tabindex on an element inside an interactive control does not prevent assistive technologies from focusing the element (even with aria-hidden="true")

- **Target:** `track-element[data-track-id="teaser:114089"] > ._podcast_drfin_1 > ._meta_drfin_64 > ._root_me3cj_65._small_me3cj_88[vendor="sa"]`
  - **HTML:** `<audio-play-button asset-id="114089" vendor="sa" provider="sa" title="Hvordan er det å være ansiktet på en krise, Inger Cathrine Bryne?" class="label-medium _root_me3cj_65 _small_me3cj_88" role="button" tabindex="0" data-track-click="" dat…`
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

