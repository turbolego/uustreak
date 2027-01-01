# WCAG Violations Report for Dagsavisen AS

**Timestamp:** 2027-01-01T19:50:53.493Z
**URL:** [https://www.dagsavisen.no/](https://www.dagsavisen.no/)
**Total Violations:** 7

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

- `#offer_aff27b1ec2cf21cba864-0`
- `#offer_aff27b1ec2cf21cba864-2`
- `#offer_aff27b1ec2cf21cba864-3`
- `iframe[data-testid="embed-iframe"]`
- `#offer_aff27b1ec2cf21cba864-1`
- `#offer_d56847f096b2ab1c682e-0`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 3

#### Affected Elements:

- `.has-row-header.bg-white.color_mobile_bg-white:nth-child(13) > h5`
- `.has-row-header.bg-white.color_mobile_bg-white:nth-child(19) > h5`
- `.has-row-header.bg-white.color_mobile_bg-white:nth-child(88) > h5`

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
- **Count:** 1

#### Affected Elements:

- `.singleline.font-PTSans.tm17 > a[href$="dagsavisen"][target="_blank"]`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 199

#### Affected Elements:

- `h1`
- `.placement-top > .google-ad.display-label.large-abs-12 > .ad-label`
- `div[title="2026 ble tidenes bilår"] > h2`
- `div[title="2026 ble tidenes bilår"] > .meta`
- `#notice-10706226 > .content > h2`
- `#notice-10706226 > .content > .meta`
- `#notice-10706205 > .content > h2`
- `#notice-10706205 > .content > .meta`
- `#notice-10706147 > .content > h2`
- `#notice-10706147 > .content > .meta`
- `#notice-10706112 > .content > h2`
- `#notice-10706112 > .content > .meta`
- `#notice-10706055 > .content > h2`
- `#notice-10706055 > .content > .meta`
- `#notice-10705919 > .content > h2`
- `time[datetime="2027-01-01T11:47:05.000Z"]`
- `#notice-10705784 > .content > h2`
- `time[datetime="2027-01-01T11:39:21.000Z"]`
- `#notice-10705783 > .content > h2`
- `time[datetime="2027-01-01T08:42:41.000Z"]`
- `#notice-10705749 > .content > h2`
- `time[datetime="2027-01-01T08:13:42.000Z"]`
- `div[title="Nyttårsbarn født i Trøndelag"] > h2`
- `time[datetime="2027-01-01T08:41:57.000Z"]`
- `#notice-10705732 > .content > h2`
- `#notice-10705732 > .content > .meta`
- `#notice-10705729 > .content > h2`
- `#notice-10705729 > .content > .meta`
- `div[title="Norge får formannskapet i OSSE"] > h2`
- `div[title="Norge får formannskapet i OSSE"] > .meta`
- `#notice-10705589 > .content > h2`
- `#notice-10705589 > .content > .meta`
- `#notice-10705580 > .content > h2`
- `#notice-10705580 > .content > .meta`
- `#notice-10705518 > .content > h2`
- `time[datetime="2026-12-31T12:19:06.000Z"]`
- `div[title="Uføre skal slippe egenandel"] > h2`
- `time[datetime="2026-12-31T11:33:01.000Z"]`
- `div[title="Trump vurderer nye Iran-angrep"] > h2`
- `time[datetime="2026-12-31T11:27:04.000Z"]`
- `div[title="Minst 65 omkom i snøskred"] > h2`
- `time[datetime="2026-12-31T11:21:54.000Z"]`
- `.row.large-12.small-12:nth-child(2)`
- `.row.large-12.small-12:nth-child(3)`
- `.row.large-12.small-12:nth-child(4)`
- `#offer_aff27b1ec2cf21cba864-0, img`
- `#offer_aff27b1ec2cf21cba864-0, .pw-text`
- `.row.large-12.small-12:nth-child(7)`
- `.row.large-12.small-12:nth-child(8)`
- `.row.large-12.small-12:nth-child(9)`
- `.row.large-12.small-12:nth-child(10)`
- `.row.large-12.small-12:nth-child(11)`
- `.has-row-header.bg-white.color_mobile_bg-white:nth-child(13)`
- `.row.large-12.small-12:nth-child(14)`
- `#offer_aff27b1ec2cf21cba864-2, img`
- `#offer_aff27b1ec2cf21cba864-2, .pw-text`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(16)`
- `.color_mobile_bg-quaternary`
- `.border-bg-quinary-light.mobile_border-bg-quinary-light.hasBorder > ul`
- `.border-bg-quinary-light.mobile_border-bg-quinary-light.hasBorder > .columns.large-4.large-abs-4`
- `#markup_9880678`
- `.has-row-header.bg-white.color_mobile_bg-white:nth-child(19)`
- `.lab-scrollbox-headline.t28.font-InterTight`
- `#markup_10703856 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10703849"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10703850 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10703846"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10698622 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10698621"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10698608 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10698607"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10691012 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10691011"] > .content > .floatingTextSubset.media > .floatingText`
- `#markup_10685310 > .fullwidthTarget.content > unite-player,#status-container`
- `article[data-instance="10685308"] > .content > .floatingTextSubset.media > .floatingText`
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
- `.row.large-12.small-12:nth-child(21)`
- `.articlescroller-header.t25.tm18`
- `#articlescroller_10188193 > .inner.fullwidthTarget.content > .articles.count_4.scroll-container`
- `.row.large-12.small-12:nth-child(23)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding > .lab-scrollbox-headline.t25.font-InterTight`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding > .scroll-container.swipehelper.snap-container-x`
- `.mobile_no_border_color.color_mobile_no_bg_color.row:nth-child(26)`
- `.lab-scrollbox-headline.t25.tm18`
- `#article_list_10184114 > .content > .scroll-container.swipehelper.snap-container-x`
- `.articlescroller-header.t34.font-InterTight`
- `#articlescroller_10643235 > .inner.fullwidthTarget.content > .articles.count_4.scroll-container`
- `.row.large-12.small-12:nth-child(29)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(31)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(32)`
- `.row.large-12.small-12:nth-child(33)`
- `.row.large-12.small-12:nth-child(34)`
- `.row.large-12.small-12:nth-child(35)`
- `.row.large-12.small-12:nth-child(37)`
- `.row.large-12.small-12:nth-child(38)`
- `.row.large-12.small-12:nth-child(39)`
- `.row.large-12.small-12:nth-child(40)`
- `#offer_aff27b1ec2cf21cba864-3, img`
- `#offer_aff27b1ec2cf21cba864-3, .pw-text`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(43)`
- `.row.large-12.small-12:nth-child(44)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(45)`
- `.row.large-12.small-12:nth-child(46)`
- `.row.large-12.small-12:nth-child(47)`
- `.row.large-12.small-12:nth-child(49)`
- `.row.large-12.small-12:nth-child(50)`
- `.row.large-12.small-12:nth-child(51)`
- `.row.large-12.small-12:nth-child(52)`
- `.row.large-12.small-12:nth-child(53)`
- `.row.large-12.small-12:nth-child(55)`
- `.row.large-12.small-12:nth-child(56)`
- `#article_list_10372156 > .content > .lab-scrollbox-headline.t25.font-InterTight`
- `#article_list_10372156 > .content > .scroll-container.swipehelper.snap-container-x`
- `.row.large-12.small-12:nth-child(58)`
- `.row.large-12.small-12:nth-child(59)`
- `.row.large-12.small-12:nth-child(61)`
- `.row.large-12.small-12:nth-child(62)`
- `.row.large-12.small-12:nth-child(63)`
- `.row.large-12.small-12:nth-child(64)`
- `.row.large-12.small-12:nth-child(65)`
- `.row.large-12.small-12:nth-child(66)`
- `.row.large-12.small-12:nth-child(67)`
- `.row.large-12.small-12:nth-child(68)`
- `.row.large-12.small-12:nth-child(69)`
- `.row.large-12.small-12:nth-child(70)`
- `.page-content > .bg-black.color_mobile_bg-black.hasContentPadding`
- `.row.large-12.small-12:nth-child(72)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(73)`
- `.row.large-12.small-12:nth-child(74)`
- `.row.large-12.small-12:nth-child(75)`
- `.row.large-12.small-12:nth-child(76)`
- `.row.large-12.small-12:nth-child(77)`
- `.lab-scrollbox-headline.italic.m-italic`
- `#article_list_10291490 > .content > .scroll-container.swipehelper.snap-container-x`
- `.tm20`
- `#articlescroller_9904930 > .inner.fullwidthTarget.content > .articles.count_4.scroll-container`
- `.row.large-12.small-12:nth-child(80)`
- `.row.large-12.small-12:nth-child(81)`
- `.row.large-12.small-12:nth-child(82)`
- `.bg-quinary.color_mobile_bg-quinary.hasContentPadding:nth-child(83)`
- `.row.large-12.small-12:nth-child(84)`
- `.row.large-12.small-12:nth-child(85)`
- `article[data-instance="10692695"]`
- `article[data-tag="nyheter"]`
- `.row.large-12.small-12:nth-child(87)`
- `.has-row-header.bg-white.color_mobile_bg-white:nth-child(88)`
- `.row.large-12.small-12:nth-child(89)`
- `.row.large-12.small-12:nth-child(90)`
- `.bg-white.color_mobile_bg-white.hasContentPadding:nth-child(91)`
- `.row.large-12.small-12:nth-child(92)`
- `.row.large-12.small-12:nth-child(93)`
- `#offer_aff27b1ec2cf21cba864-1, img`
- `#offer_aff27b1ec2cf21cba864-1, .pw-text`
- `#offer_d56847f096b2ab1c682e-0, img`
- `#offer_d56847f096b2ab1c682e-0, .pw-subtitle`
- `#offer_d56847f096b2ab1c682e-0, .pw-offer`
- `#offer_d56847f096b2ab1c682e-0, #pw-countdown`
- `.powered-by`

### Scrollable region must have keyboard access

- **Impact:** serious
- **Description:** Ensure elements that have scrollable content are accessible by keyboard in Safari
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/scrollable-region-focusable?application=playwright
- **Tags:** cat.keyboard, wcag2a, wcag211, wcag213, TTv5, TT4.a, EN-301-549, EN-9.2.1.1, EN-9.2.1.3, RGAAv4, RGAA-7.3.2
- **Count:** 1

#### Affected Elements:

- `#article_list_10614247 > .content > .scroll-container.swipehelper.snap-container-x`
