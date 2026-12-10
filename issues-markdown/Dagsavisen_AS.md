# WCAG Violations Report for Dagsavisen AS

**Timestamp:** 2026-12-10T13:26:36.899Z
**URL:** [https://www.dagsavisen.no/](https://www.dagsavisen.no/)
**Total Violations:** 8

## Violation Details

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- `.text_singleline.large-8.large-abs-8 > .singleline`

### Frames must have an accessible name

- **Impact:** serious
- **Description:** Ensure <iframe> and <frame> elements have an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag412, section508, section508.22.i, TTv5, TT12.d, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-2.1.1
- **Count:** 5

#### Affected Elements:

- `#offer_00c7379d983c39c932ac-0`
- `#offer_59dc168a95d88c084eeb-0`
- `iframe[data-testid="embed-iframe"]`
- `#offer_59dc168a95d88c084eeb-1`
- `#offer_00c7379d983c39c932ac-1`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `.has-row-header.bg-white.color_mobile_bg-white:nth-child(11) > h5`
- `.has-row-header.bg-white.color_mobile_bg-white:nth-child(37) > h5`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 4

#### Affected Elements:

- `#offer_00c7379d983c39c932ac-0, img`
- `#offer_59dc168a95d88c084eeb-0, img`
- `#offer_59dc168a95d88c084eeb-1, img`
- `#offer_00c7379d983c39c932ac-1, img`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.customMenu2`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 5

#### Affected Elements:

- `#offer_00c7379d983c39c932ac-0, a`
- `#offer_59dc168a95d88c084eeb-0, a`
- `#offer_59dc168a95d88c084eeb-1, a`
- `#offer_00c7379d983c39c932ac-1, a`
- `.singleline.font-PTSans.tm17 > a[href$="dagsavisen"][target="_blank"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 165

#### Affected Elements:

- `h1`
- `.placement-top > .google-ad.display-label.large-abs-12 > .ad-label`
- `#notice-10677604 > .content > h2`
- `time[datetime="2026-12-10T13:21:47.000Z"]`
- `#notice-10677075 > .content > h2`
- `time[datetime="2026-12-10T11:41:09.000Z"]`
- `div[title="Kutter lønna til Jensen Huang"] > h2`
- `time[datetime="2026-12-10T11:08:00.000Z"]`
- `div[title="«Black Doves» får en ny sesong"] > h2`
- `time[datetime="2026-12-10T11:06:22.000Z"]`
- `div[title="Putin i gang med maratonseanse"] > h2`
- `time[datetime="2026-12-10T10:26:15.000Z"]`
- `div[title="Høysesong for omgangssyke"] > h2`
- `time[datetime="2026-12-10T09:20:19.000Z"]`
- `#notice-10676226 > .content > h2`
- `time[datetime="2026-12-10T08:12:32.000Z"]`
- `#notice-10676190 > .content > h2`
- `time[datetime="2026-12-10T07:57:32.000Z"]`
- `#notice-10676069 > .content > h2`
- `time[datetime="2026-12-10T06:18:16.000Z"]`
- `div[title="Oslo: Skadet av innbruddstyv"] > h2`
- `time[datetime="2026-12-10T06:17:46.000Z"]`
- `#notice-10676067 > .content > h2`
- `time[datetime="2026-12-10T06:16:33.000Z"]`
- `div[title="Grønland ønsker seg Nato-baser"] > h2`
- `div[title="Grønland ønsker seg Nato-baser"] > .meta`
- `#notice-10675770 > .content > h2`
- `#notice-10675770 > .content > .meta`
- `div[title="Få har fulgt rådene til NSM"] > h2`
- `div[title="Få har fulgt rådene til NSM"] > .meta`
- `div[title="Norges eldste person er død"] > h2`
- `div[title="Norges eldste person er død"] > .meta`
- `div[title="Durek Verrett hasteoperert"] > h2`
- `div[title="Durek Verrett hasteoperert"] > .meta`
- `div[title="Advarer mot Svampebob-dop"] > h2`
- `time[datetime="2026-12-09T12:23:35.000Z"]`
- `#notice-10674817 > .content > h2`
- `time[datetime="2026-12-09T11:43:15.000Z"]`
- `div[title="61 tonn fyrverkeri beslaglagt "] > h2`
- `time[datetime="2026-12-09T11:41:55.000Z"]`
- `div[title="Aktivister siktet etter aksjon"] > h2`
- `time[datetime="2026-12-09T10:15:46.000Z"]`
- `.row.large-12.small-12:nth-child(2)`
- `.row.large-12.small-12:nth-child(3)`
- `.row.large-12.small-12:nth-child(4)`
- `.row.large-12.small-12:nth-child(5)`
- `.row.large-12.small-12:nth-child(7)`
- `.bg-white.color_mobile_bg-white.hasContentPadding:nth-child(8)`
- `#offer_00c7379d983c39c932ac-0, div[ng-show="!terminalError"]`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(10)`
- `.has-row-header.bg-white.color_mobile_bg-white:nth-child(11)`
- `.row.large-12.small-12:nth-child(13)`
- `#offer_59dc168a95d88c084eeb-0, div[ng-show="!terminalError"]`
- `.color_mobile_bg-quaternary`
- `.border-bg-quinary-light.mobile_border-bg-quinary-light.hasBorder > ul`
- `.border-bg-quinary-light.mobile_border-bg-quinary-light.border-side-top > .columns.large-4.large-abs-4`
- `#markup_9880678`
- `.t28.lab-scrollbox-headline.font-InterTight`
- `#markup_10664035 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10664034"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10664024 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10664023"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10656856 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10656855"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10652143 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10652142"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10651004 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10651003"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10648253 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10648252"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10644340 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10644339"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10644332 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10644331"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10644334 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10644333"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10614273 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614272"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10614253 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614252"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10614255 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614254"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10614257 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614256"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10614251 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614250"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10614259 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614258"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10614261 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614260"] > .mobile_text_align_align-center.align-center.content > .floatingTextSubset.media > .floatingText`
- `#markup_10614263 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614262"] > .mobile_text_align_align-center.align-center.content > .floatingTextSubset.media > .floatingText`
- `#markup_10614265 > .fullwidthTarget.content > unite-player,#status-container`
- `.color_mobile_no_bg_color.mobile_text_align_align-center.align-center > .floatingTextSubset.media > .floatingText`
- `#markup_10614267 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614266"] > .mobile_text_align_align-center.align-center.content > .floatingTextSubset.media > .floatingText`
- `#markup_10614269 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614268"] > .mobile_text_align_align-center.align-center.content > .floatingTextSubset.media > .floatingText`
- `#markup_10614271 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614270"] > .mobile_text_align_align-center.align-center.content > .floatingTextSubset.media > .floatingText`
- `.row.large-12.small-12:nth-child(19)`
- `.row.large-12.small-12:nth-child(20)`
- `.articlescroller-header.t25.tm18`
- `#article_list_10188193 > .inner.fullwidthTarget.content > .articles.count_4.scroll-container`
- `.row.large-12.small-12:nth-child(22)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding > .lab-scrollbox-headline.t25.font-InterTight`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding > .scroll-container.swipehelper.snap-container-x`
- `.mobile_no_border_color.color_mobile_no_bg_color.row:nth-child(25)`
- `.lab-scrollbox-headline.t25.tm18`
- `#article_list_10184114 > .content > .scroll-container.swipehelper.snap-container-x`
- `.articlescroller-header.t34.font-InterTight`
- `#article_list_10643235 > .inner.fullwidthTarget.content > .articles.count_4.scroll-container`
- `.row.large-12.small-12:nth-child(28)`
- `.row.large-12.small-12:nth-child(29)`
- `.row.large-12.small-12:nth-child(31)`
- `.row.large-12.small-12:nth-child(32)`
- `.row.large-12.small-12:nth-child(33)`
- `.color_mobile_no_bg_color.row.large-12:nth-child(34)`
- `.row.large-12.small-12:nth-child(35)`
- `.has-row-header.bg-white.color_mobile_bg-white:nth-child(37)`
- `.row.large-12.small-12:nth-child(38)`
- `.row.large-12.small-12:nth-child(39)`
- `#offer_59dc168a95d88c084eeb-1, div[ng-show="!terminalError"]`
- `.row.large-12.small-12:nth-child(41)`
- `.row.large-12.small-12:nth-child(43)`
- `.row.large-12.small-12:nth-child(44)`
- `.color_mobile_no_bg_color.row.large-12:nth-child(45)`
- `.row.large-12.small-12:nth-child(46)`
- `.row.large-12.small-12:nth-child(47)`
- `.color_mobile_no_bg_color.row.large-12:nth-child(49)`
- `.row.large-12.small-12:nth-child(50)`
- `.row.large-12.small-12:nth-child(51)`
- `.row.large-12.small-12:nth-child(52)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(53)`
- `.row.large-12.small-12:nth-child(55)`
- `#article_list_10372156 > .content > .lab-scrollbox-headline.t25.font-InterTight`
- `#article_list_10372156 > .content > .scroll-container.swipehelper.snap-container-x`
- `.row.large-12.small-12:nth-child(57)`
- `.row.large-12.small-12:nth-child(58)`
- `.row.large-12.small-12:nth-child(59)`
- `.row.large-12.small-12:nth-child(61)`
- `.row.large-12.small-12:nth-child(62)`
- `.row.large-12.small-12:nth-child(63)`
- `.row.large-12.small-12:nth-child(64)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(65)`
- `.row.large-12.small-12:nth-child(66)`
- `.row.large-12.small-12:nth-child(67)`
- `.row.large-12.small-12:nth-child(68)`
- `.row.large-12.small-12:nth-child(69)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(70)`
- `.row.large-12.small-12:nth-child(71)`
- `.color_mobile_no_bg_color.row.large-12:nth-child(72)`
- `.row.large-12.small-12:nth-child(73)`
- `.row.large-12.small-12:nth-child(74)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(75)`
- `.row.large-12.small-12:nth-child(76)`
- `.lab-scrollbox-headline.italic.m-italic`
- `#article_list_10291490 > .content > .scroll-container.swipehelper.snap-container-x`
- `.tm20`
- `#article_list_9904930 > .inner.fullwidthTarget.content > .articles.count_4.scroll-container`
- `.row.large-12.small-12:nth-child(79)`
- `.bg-secondary.color_mobile_bg-secondary.hasContentPadding`
- `.row.large-12.small-12:nth-child(81)`
- `#offer_00c7379d983c39c932ac-1, div[ng-show="!terminalError"]`
- `.powered-by`

### Scrollable region must have keyboard access

- **Impact:** serious
- **Description:** Ensure elements that have scrollable content are accessible by keyboard in Safari
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/scrollable-region-focusable?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag211, wcag213, TTv5, TT4.a, EN-301-549, EN-9.2.1.1, EN-9.2.1.3, RGAAv4, RGAA-7.3.2
- **Count:** 1

#### Affected Elements:

- `#article_list_10614247 > .content > .scroll-container.swipehelper.snap-container-x`
