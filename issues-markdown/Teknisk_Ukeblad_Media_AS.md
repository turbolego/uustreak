# WCAG Violations Report for Teknisk Ukeblad Media AS

**Timestamp:** 2026-12-01T15:14:15.501Z
**URL:** [https://www.tu.no/](https://www.tu.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- `#sp_message_iframe_1517700, .acceptButton`
- `#sp_message_iframe_1517700, .rejectButton`
- `#sp_message_iframe_1517700, .customiseButton`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 2

#### Affected Elements:

- `img[width="80"]`
- `img[width="128"]`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.grid-vas-center`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 206

#### Affected Elements:

- `h1`
- `.placement-top > .google-ad.display-label.disable-initial-load > .ad-label`
- `.page-content > .row.large-12.small-12:nth-child(1)`
- `.row.large-12.small-12:nth-child(2)`
- `.t30.tm22`
- `.t27.tm25`
- `a[data-k5a-url="https://www.tu.no/a/7189084"] > .media`
- `.tm33.t29`
- `a[data-k5a-url="https://www.digi.no/a/7189876"] > .below.kicker`
- `.tm23.t32`
- `unite-player,#status-container`
- `.t29.tm29`
- `a[data-k5a-url="https://www.tu.no/a/7190390"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7190390"] > .t34`
- `.tm29.t38`
- `.row.large-12.small-12:nth-child(7) > .google-ad.display-label.disable-initial-load > .ad-label`
- `.row.large-12.small-12:nth-child(9)`
- `article[data-instance="7190241"]`
- `a[data-k5a-url="https://www.tu.no/a/7190080"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7190080"] > .t56`
- `.tm36.t38`
- `.tm21.t26`
- `a[data-k5a-url="https://www.digi.no/a/7185725"] > .media`
- `a[data-k5a-url="https://www.digi.no/a/7185725"] > .t48`
- `a[data-k5a-url="https://www.tu.no/a/7188912"] > .media`
- `.t26.tm24`
- `.row.large-12.small-12:nth-child(14) > .google-ad.display-label.disable-initial-load > .ad-label`
- `.row.large-12.small-12:nth-child(15)`
- `article[data-instance="7189903"]`
- `a[data-k5a-url="https://www.tu.no/a/7178802"] > .media`
- `.adZone-parallax > .ad-label`
- `a[data-k5a-url="https://www.tu.no/a/7178759"] > .media`
- `.tm32.t45`
- `a[data-k5a-url="https://www.tu.no/a/7188541"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7190084"] > .t45`
- `.t32.tm20`
- `article[data-tag="debatt,kunstig intelligens"]`
- `article[data-tag="bergensbanen,samferdsel"]`
- `.row.large-12.small-12:nth-child(22) > .google-ad.display-label.disable-initial-load > .ad-label`
- `a[data-k5a-url="https://www.tu.no/a/7186110"] > .desktop-floatLeft.media`
- `.t37.tm21`
- `article[data-tag="klima,fra forskning"]`
- `a[data-k5a-url="https://www.tu.no/a/7187518"] > .mobile-floatLeft.media`
- `.t29.tm26`
- `article[data-instance="7189756"]`
- `.row.large-12.small-12:nth-child(25) > .google-ad.display-label.disable-initial-load > .ad-label`
- `a[data-k5a-url="https://www.tu.no/a/7187974"] > .desktop-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7189540"] > .below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7189540"] > .t36.tm25`
- `.row.large-12.small-12:nth-child(27)`
- `.row.large-12.small-12:nth-child(28)`
- `.row.large-12.small-12:nth-child(29) > .google-ad.display-label.disable-initial-load > .ad-label`
- `.tm23.t46`
- `article[data-tag="debatt,gruvedrift"]`
- `article[data-instance="7187393"]`
- `a[data-k5a-url="https://www.tu.no/a/7189509"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7189509"] > .t28`
- `.row.large-12.small-12:nth-child(32)`
- `article[data-instance="7187904"]`
- `.t33.tm27`
- `a[data-k5a-url="https://www.tu.no/a/7185492"] > .t22.below.kicker`
- `.align-left.mobile_text_align_align-left.t40`
- `article[data-instance="7188404"]`
- `article[data-tag="vannkraft,energi"]`
- `article[data-instance="7189314"]`
- `a[data-k5a-url="https://www.tu.no/a/7189040"] > .t20.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7189040"] > .t34.tm25`
- `.row.large-12.small-12:nth-child(36)`
- `.row.large-12.small-12:nth-child(37)`
- `.t49.tm26`
- `article[data-tag="innenriks,luftfart,ntb"]`
- `.t63`
- `.row.large-12.small-12:nth-child(40)`
- `.row.large-12.small-12:nth-child(41)`
- `article[data-section="universet"]`
- `.tm27.t38`
- `a[data-k5a-url="https://www.tu.no/a/7188436"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7188436"] > .t38.tm24`
- `article[data-instance="7188887"]`
- `a[data-k5a-url="https://www.tu.no/a/7188899"] > .desktop-floatLeft.media`
- `.t41.tm21`
- `.tm32.t41`
- `a[data-k5a-url="https://www.tu.no/a/7188564"] > .t30.tm21`
- `.row.large-12.small-12:nth-child(46)`
- `a[data-k5a-url="https://www.digi.no/a/7188195"] > .t53.tm29`
- `.tm17.t26`
- `a[data-k5a-url="https://www.tu.no/a/7188964"] > .t53.tm29`
- `.row.large-12.small-12:nth-child(49)`
- `.row.large-12.small-12:nth-child(50)`
- `a[data-k5a-url="https://www.tu.no/a/7188247"] > .t22.below.kicker`
- `.t36.tm28`
- `a[data-k5a-url="https://www.tu.no/a/7188622"] > .mobile-floatLeft.media`
- `.t39.tm27`
- `.row.large-12.small-12:nth-child(52)`
- `a[data-k5a-url="https://www.tu.no/a/7183537"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7183537"] > .t20.below.kicker`
- `.t42.tm30`
- `a[data-k5a-url="https://www.tu.no/a/7187372"] > .t20.below.kicker`
- `.t38.tm26`
- `.row.large-12.small-12:nth-child(54)`
- `.row.large-12.small-12:nth-child(55)`
- `a[data-k5a-url="https://www.digi.no/a/7188587"] > .tm18`
- `.row.large-12.small-12:nth-child(57)`
- `a[data-k5a-url="https://www.digi.no/a/7185581"] > .t36.tm25`
- `.t52.tm36`
- `a[data-k5a-url="https://www.tu.no/a/7185405"] > .t22.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7185405"] > .t40.tm22`
- `a[data-k5a-url="https://www.digi.no/a/7185195"] > .t23.below.kicker`
- `.t50.tm25`
- `a[data-k5a-url="https://www.tu.no/a/7185340"] > .media`
- `.t27.tm22`
- `.row.large-12.small-12:nth-child(62)`
- `.row.large-12.small-12:nth-child(63)`
- `.tm34.t38`
- `article[data-tag="forsvar,krigen i ukraina"]`
- `article[data-instance="7187338"]`
- `.tm30.t35`
- `a[data-k5a-url="https://www.digi.no/a/7185736"] > .mobile-floatLeft.media`
- `.tm19.below.kicker`
- `a[data-k5a-url="https://www.digi.no/a/7185736"] > .tm34.t30`
- `.row.large-12.small-12:nth-child(66)`
- `a[data-k5a-url="https://www.tu.no/a/7187004"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7187004"] > .t23.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7187004"] > .t36`
- `article[data-instance="7178448"]`
- `.t30.tm26`
- `a[data-k5a-url="https://www.digi.no/a/7185681"] > .below.kicker`
- `.t44.tm25`
- `a[data-k5a-url="https://www.tu.no/a/7187124"] > .desktop-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7187124"] > .t35.tm26`
- `a[data-k5a-url="https://www.digi.no/a/7185621"] > .media`
- `article[data-tag="sikkerhet,nsm"]`
- `article[data-instance="7187289"]`
- `a[data-k5a-url="https://www.tu.no/a/7179588"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7183981"] > .media`
- `article[data-tag="beredskap,helse"]`
- `a[data-k5a-url="https://www.tu.no/a/7186721"] > .t34.tm25`
- `.row.large-12.small-12:nth-child(74)`
- `.row.large-12.small-12:nth-child(75)`
- `.t43.tm24`
- `article[data-instance="7186147"]`
- `.row.large-12.small-12:nth-child(77)`
- `a[data-k5a-url="https://www.tu.no/a/7185713"] > .tm26`
- `a[data-k5a-url="https://www.tu.no/a/7185304"] > .t24.below.kicker`
- `.t36.tm24`
- `a[data-k5a-url="https://www.tu.no/a/7185659"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7185659"] > .tm18.t26`
- `article[data-instance="7186667"]`
- `a[data-k5a-url="https://www.tu.no/a/7186725"] > .desktop-floatLeft.media`
- `.t39.tm21`
- `.t37.tm27`
- `a[data-k5a-url="https://www.tu.no/a/7186087"] > .tm18.below.kicker`
- `.tm19.t30.color_mobile_no_bg_color`
- `article[data-tag="klima,eu,energi"]`
- `.t36.tm18`
- `a[data-k5a-url="https://www.tu.no/a/7183863"] > .t24.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7183863"] > .t32`
- `article[data-section="it"]`
- `a[data-k5a-url="https://www.tu.no/a/7186345"] > .t24.below.kicker`
- `.t71`
- `a[data-k5a-url="https://www.digi.no/a/7185375"] > .media`
- `a[data-k5a-url="https://www.digi.no/a/7185375"] > .tm18.t26`
- `a[data-k5a-url="https://www.tu.no/a/7185358"] > .below.kicker`
- `.t34.tm25.color_mobile_no_bg_color`
- `a[data-k5a-url="https://www.tu.no/a/7185997"] > .mobile-floatLeft.media`
- `.t19.tm19`
- `article[data-instance="7186089"]`
- `a[data-k5a-url="https://www.tu.no/a/7182506"] > .t24.below.kicker`
- `.tm37.t56`
- `a[data-k5a-url="https://www.tu.no/a/7143482"] > .below.kicker`
- `.t45.tm19`
- `.tm23.t34.color_mobile_no_bg_color`
- `a[data-k5a-url="https://www.digi.no/a/7180122"] > .t44`
- `a[data-k5a-url="https://www.digi.no/a/7185677"] > .t22.below.kicker`
- `a[data-k5a-url="https://www.digi.no/a/7185677"] > .t38.tm24`
- `.row.large-12.small-12:nth-child(89)`
- `a[data-k5a-url="https://www.tu.no/a/7185356"] > .t26.below.kicker`
- `.tm37.t36`
- `article[data-tag="ntb,innenriks,luftfart"]`
- `.row.large-12.small-12:nth-child(91)`
- `article[data-instance="7185360"]`
- `a[data-k5a-url="https://www.digi.no/a/7184775"] > .t35.tm26`
- `.t58.tm30`
- `a[data-k5a-url="https://www.tu.no/a/7185269"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7185269"] > .t24.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7185269"] > .t28`
- `a[data-k5a-url="https://www.tu.no/a/7184923"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7184923"] > .t26.below.kicker`
- `.t48.tm26`
- `article[data-tag="romfart"]`
- `a[data-k5a-url="https://www.tu.no/a/7184225"] > .t28`
- `article[data-instance="7185107"]`
- `.t25.below.kicker`
- `.t36.tm20`
- `a[data-k5a-url="https://www.tu.no/a/7185176"] > .below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7185176"] > .tm17.t24`
- `.row.large-12.small-12:nth-child(97)`
- `a[data-k5a-url="https://www.digi.no/a/7185165"] > .media`
- `a[data-k5a-url="https://www.digi.no/a/7185165"] > .t30`
- `article[data-tag="ntb,datasenter,utenriks,energi"]`
- `.tm19.t32`
- `.t46.tm22`
- `.row.large-12.small-12:nth-child(100)`
- `a[data-k5a-url="https://www.digi.no/a/7182335"] > .t46`
- `.hasTextPadding`
- `.powered-by`
