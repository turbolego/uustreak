# WCAG Violations Report for Dagsavisen AS

**Timestamp:** 2026-12-14T21:40:49.425Z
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
- **Count:** 6

#### Affected Elements:

- `#markup_10683339 > .fullwidthTarget.content > iframe[data-testid="embed-iframe"][width="100%"][height="152"]`
- `#offer_00c7379d983c39c932ac-0`
- `#offer_59dc168a95d88c084eeb-0`
- `#markup_10511451 > .fullwidthTarget.content > iframe[data-testid="embed-iframe"][width="100%"][height="152"]`
- `#offer_59dc168a95d88c084eeb-1`
- `#offer_00c7379d983c39c932ac-1`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `h5`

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
- **Count:** 3

#### Affected Elements:

- `.customMenu2`
- `.feedContent > nav[aria-label="Bla gjennom elementer"]`
- `#articlescroller_10188193 > .inner.fullwidthTarget.content > nav`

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
- **Count:** 154

#### Affected Elements:

- `h1`
- `.placement-top > .google-ad.display-label.large-abs-12 > .ad-label`
- `#notice-10683632 > .content > h2`
- `time[datetime="2026-12-14T20:52:52.000Z"]`
- `div[title="Datainnbrudd hos Kondomeriet"] > h2`
- `time[datetime="2026-12-14T19:54:04.000Z"]`
- `div[title="Syria sier de har tatt IS-topp"] > h2`
- `time[datetime="2026-12-14T19:16:29.000Z"]`
- `div[title="Støre med Trump-ros på G20"] > h2`
- `time[datetime="2026-12-14T19:15:56.000Z"]`
- `div[title="Støre møtte Lavrov"] > h2`
- `time[datetime="2026-12-14T18:04:36.000Z"]`
- `div[title="Ny sanksjonspakke mot Russland"] > h2`
- `time[datetime="2026-12-14T15:09:28.000Z"]`
- `#notice-10682940 > .content > h2`
- `time[datetime="2026-12-14T14:12:17.000Z"]`
- `#notice-10682652 > .content > h2`
- `time[datetime="2026-12-14T14:10:55.000Z"]`
- `#notice-10682539 > .content > h2`
- `time[datetime="2026-12-14T12:57:08.000Z"]`
- `#notice-10682262 > .content > h2`
- `time[datetime="2026-12-14T13:16:05.000Z"]`
- `#notice-10682240 > .content > h2`
- `time[datetime="2026-12-14T11:00:09.000Z"]`
- `#notice-10682135 > .content > h2`
- `#notice-10682135 > .content > .meta`
- `#notice-10681938 > .content > h2`
- `time[datetime="2026-12-14T09:17:12.000Z"]`
- `#notice-10681647 > .content > h2`
- `time[datetime="2026-12-14T07:09:25.000Z"]`
- `div[title="Teknisk trøbbel for Meta"] > h2`
- `time[datetime="2026-12-14T07:09:08.000Z"]`
- `div[title="Omkom i brann i Larvik"] > h2`
- `time[datetime="2026-12-14T14:09:58.000Z"]`
- `#notice-10681557 > .content > h2`
- `time[datetime="2026-12-13T21:56:34.000Z"]`
- `#notice-10681556 > .content > h2`
- `time[datetime="2026-12-13T21:55:31.000Z"]`
- `#notice-10681491 > .content > h2`
- `#notice-10681491 > .content > .meta`
- `div[title="Xi har ankommet Miami"] > h2`
- `div[title="Xi har ankommet Miami"] > .meta`
- `.row.large-12.small-12:nth-child(2)`
- `.row.large-12.small-12:nth-child(3)`
- `.row.large-12.small-12:nth-child(4)`
- `article[data-instance="10682751"]`
- `article[data-instance="10682698"]`
- `#markup_10683339 > .fullwidthTarget.content > iframe[data-testid="embed-iframe"][width="100%"][height="152"], .EpisodeOrShowWidget_coverArtContainer__65Ei9`
- `#markup_10683339 > .fullwidthTarget.content > iframe[data-testid="embed-iframe"][width="100%"][height="152"], h1`
- `#markup_10683339 > .fullwidthTarget.content > iframe[data-testid="embed-iframe"][width="100%"][height="152"], .encore-text-body-small.encore-internal-color-text-subdued.e-101111-text`
- `#markup_10683339 > .fullwidthTarget.content > iframe[data-testid="embed-iframe"][width="100%"][height="152"], a[dir="auto"]`
- `#markup_10683339 > .fullwidthTarget.content > iframe[data-testid="embed-iframe"][width="100%"][height="152"], label`
- `.row.large-12.small-12:nth-child(5) > .columns.large-4.large-abs-4`
- `.row.large-12.small-12:nth-child(7)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(8)`
- `#offer_00c7379d983c39c932ac-0, div[ng-show="!terminalError"]`
- `.row.large-12.small-12:nth-child(10)`
- `.row.large-12.small-12:nth-child(11)`
- `.has-row-header`
- `#offer_59dc168a95d88c084eeb-0, div[ng-show="!terminalError"]`
- `.row.large-12.small-12:nth-child(15)`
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
- `article[data-instance="10614260"] > .align-center.mobile_text_align_align-center.content > .floatingTextSubset.media > .floatingText`
- `#markup_10614263 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614262"] > .align-center.mobile_text_align_align-center.content > .floatingTextSubset.media > .floatingText`
- `#markup_10614265 > .fullwidthTarget.content > unite-player,#status-container`
- `.color_mobile_no_bg_color.align-center.mobile_text_align_align-center > .floatingTextSubset.media > .floatingText`
- `#markup_10614267 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614266"] > .align-center.mobile_text_align_align-center.content > .floatingTextSubset.media > .floatingText`
- `#markup_10614269 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614268"] > .align-center.mobile_text_align_align-center.content > .floatingTextSubset.media > .floatingText`
- `#markup_10614271 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10614270"] > .align-center.mobile_text_align_align-center.content > .floatingTextSubset.media > .floatingText`
- `.row.large-12.small-12:nth-child(20)`
- `.articlescroller-header.t25.tm18`
- `#articlescroller_10188193 > .inner.fullwidthTarget.content > .articles.count_4.scroll-container`
- `.bg-white.color_mobile_bg-white.hasContentPadding:nth-child(22)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding > .lab-scrollbox-headline.t25.font-InterTight`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding > .scroll-container.swipehelper.snap-container-x`
- `.mobile_no_border_color.color_mobile_no_bg_color.row:nth-child(25)`
- `.lab-scrollbox-headline.t25.tm18`
- `#article_list_10184114 > .content > .scroll-container.swipehelper.snap-container-x`
- `.t34.articlescroller-header.font-InterTight`
- `#articlescroller_10643235 > .inner.fullwidthTarget.content > .articles.count_4.scroll-container`
- `.row.large-12.small-12:nth-child(28)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(29)`
- `.row.large-12.small-12:nth-child(31)`
- `.row.large-12.small-12:nth-child(32)`
- `.row.large-12.small-12:nth-child(33)`
- `.row.large-12.small-12:nth-child(34)`
- `.row.large-12.small-12:nth-child(35)`
- `.row.large-12.small-12:nth-child(37)`
- `.row.large-12.small-12:nth-child(38)`
- `.row.large-12.small-12:nth-child(39)`
- `#offer_59dc168a95d88c084eeb-1, div[ng-show="!terminalError"]`
- `.row.large-12.small-12:nth-child(41)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(43)`
- `.row.large-12.small-12:nth-child(44)`
- `.row.large-12.small-12:nth-child(45)`
- `.row.large-12.small-12:nth-child(46)`
- `.row.large-12.small-12:nth-child(47)`
- `.row.large-12.small-12:nth-child(49)`
- `.row.large-12.small-12:nth-child(50)`
- `.row.large-12.small-12:nth-child(51)`
- `.color_mobile_no_bg_color.row.large-12:nth-child(52)`
- `.row.large-12.small-12:nth-child(53)`
- `.row.large-12.small-12:nth-child(55)`
- `#article_list_10372156 > .content > .lab-scrollbox-headline.t25.font-InterTight`
- `#article_list_10372156 > .content > .scroll-container.swipehelper.snap-container-x`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(57)`
- `.row.large-12.small-12:nth-child(58)`
- `.row.large-12.small-12:nth-child(59)`
- `.row.large-12.small-12:nth-child(61)`
- `#offer_00c7379d983c39c932ac-1, div[ng-show="!terminalError"]`
- `.lab-scrollbox-headline.italic.m-italic`
- `#article_list_10291490 > .content > .scroll-container.swipehelper.snap-container-x`
- `.tm20`
- `#articlescroller_9904930 > .inner.fullwidthTarget.content > .articles.count_4.scroll-container`
- `.powered-by`

### Scrollable region must have keyboard access

- **Impact:** serious
- **Description:** Ensure elements that have scrollable content are accessible by keyboard in Safari
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/scrollable-region-focusable?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag211, wcag213, TTv5, TT4.a, EN-301-549, EN-9.2.1.1, EN-9.2.1.3, RGAAv4, RGAA-7.3.2
- **Count:** 1

#### Affected Elements:

- `#article_list_10614247 > .content > .scroll-container.swipehelper.snap-container-x`
