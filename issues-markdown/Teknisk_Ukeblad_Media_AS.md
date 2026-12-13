# WCAG Violations Report for Teknisk Ukeblad Media AS

**Timestamp:** 2026-12-13T13:46:39.533Z
**URL:** [https://www.tu.no/](https://www.tu.no/)
**Total Violations:** 5

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 6

#### Affected Elements:

- `.placement-top > .google-ad.display-label.disable-initial-load > .ad-label`
- `.row.large-12.small-12:nth-child(7) > .google-ad.display-label.disable-initial-load > .ad-label`
- `.row.large-12.small-12:nth-child(14) > .google-ad.display-label.disable-initial-load > .ad-label`
- `.adZone-parallax > .ad-label`
- `.row.large-12.small-12:nth-child(22) > .google-ad.display-label.disable-initial-load > .ad-label`
- `.row.large-12.small-12:nth-child(25) > .google-ad.display-label.disable-initial-load > .ad-label`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 4

#### Affected Elements:

- `a[data-k5a-url="https://www.digi.no/a/7192436"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"][pinger-seen="true"]`
- `a[data-k5a-url="https://www.tu.no/a/7190800"] > .bylines > .byline[itemtype="http://schema.org/Person"][itemscope=""] > .content > figure > img[itemprop="image"][pinger-seen="true"]`
- `img[width="80"]`
- `img[width="128"]`

### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `html`
- `iframe[title="Tekjobb carousel"], html`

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
- **Count:** 285

#### Affected Elements:

- `h1`
- `.placement-top > .google-ad.display-label.disable-initial-load > .ad-label`
- `article[data-tag="samferdsel,trafikksikkerhet"]`
- `.t35.tm26`
- `.row.large-12.small-12:nth-child(2)`
- `.row.large-12.small-12:nth-child(3)`
- `a[data-k5a-url="https://www.tu.no/a/7193000"] > .below.kicker`
- `.t55.tm19`
- `article[data-tag="debatt,samferdsel"]`
- `a[data-k5a-url="https://www.tu.no/a/7193762"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7193762"] > .t35`
- `a[data-k5a-url="https://www.digi.no/a/7192963"] > .media`
- `a[data-k5a-url="https://www.digi.no/a/7192963"] > .below.kicker`
- `.t30.tm25`
- `.row.large-12.small-12:nth-child(7) > .google-ad.display-label.disable-initial-load > .ad-label`
- `.row.large-12.small-12:nth-child(9)`
- `article[data-instance="7194003"]`
- `a[data-k5a-url="https://www.tu.no/a/7193140"] > .media`
- `.t19.tm22`
- `a[data-k5a-url="https://www.tu.no/a/7193078"] > .t24.below.kicker`
- `.t48.tm23`
- `article[data-tag="brann,bygg"]`
- `a[data-k5a-url="https://www.digi.no/a/7193564"] > h2`
- `a[data-k5a-url="https://www.tu.no/a/7193447"] > .below.kicker`
- `.tm34.t40`
- `.row.large-12.small-12:nth-child(14) > .google-ad.display-label.disable-initial-load > .ad-label`
- `.row.large-12.small-12:nth-child(15)`
- `.t48.tm25`
- `.adZone-parallax > .ad-label`
- `a[data-k5a-url="https://www.tu.no/a/7193634"] > .t22.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7193634"] > .t39`
- `article[data-instance="7192436"]`
- `article[data-instance="7193667"]`
- `.t50.tm23`
- `.row.large-12.small-12:nth-child(21)`
- `.row.large-12.small-12:nth-child(22) > .google-ad.display-label.disable-initial-load > .ad-label`
- `a[data-k5a-url="https://www.tu.no/a/7193290"] > .below.kicker`
- `.t53.tm29.color_mobile_no_bg_color`
- `a[data-k5a-url="https://www.tu.no/a/7192277"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7192277"] > .t23.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7192277"] > .t38.tm23`
- `.row.large-12.small-12:nth-child(25) > .google-ad.display-label.disable-initial-load > .ad-label`
- `a[data-k5a-url="https://www.tu.no/a/7192198"] > .t24.below.kicker`
- `.t39.tm21`
- `article[data-instance="7193533"]`
- `a[data-k5a-url="https://www.tu.no/a/7187492"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7187492"] > .t24.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7187492"] > .t46`
- `a[data-k5a-url="https://www.tu.no/a/7191204"] > .t38.tm27`
- `.t36.tm20`
- `.t35.tm29`
- `article[data-instance="7193285"]`
- `a[data-k5a-url="https://www.tu.no/a/7192708"] > .t24.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7192708"] > .t28.tm20`
- `.row.large-12.small-12:nth-child(31)`
- `article[data-tag="energi,debatt,datasenter"]`
- `.t27.tm20`
- `span[data-lab-text_size_mobile="20"]`
- `span[data-lab-text_size_mobile="26"]`
- `a[data-k5a-url="https://www.tu.no/a/7189159"] > .t63.tm22`
- `a[data-k5a-url="https://www.digi.no/a/7192725"] > .media`
- `a[data-k5a-url="https://www.digi.no/a/7192725"] > .below.kicker`
- `a[data-k5a-url="https://www.digi.no/a/7192725"] > .t38.tm23`
- `.t46.tm25`
- `article[data-tag="sikkerhet,forsvar,elbil"]`
- `a[data-k5a-url="https://www.digi.no/a/7192695"] > .below.kicker`
- `a[data-k5a-url="https://www.digi.no/a/7192695"] > .t37.tm26`
- `article[data-instance="7192909"]`
- `.t51.tm22`
- `article[data-tag="arktis,energi"]`
- `a[data-k5a-url="https://www.tu.no/a/7192926"] > .t22.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7192926"] > .t32.tm22`
- `a[data-k5a-url="https://www.tu.no/a/7192882"] > .below.kicker`
- `.tm19.t37`
- `a[data-k5a-url="https://www.tu.no/a/7192737"] > .below.kicker`
- `.t39.tm28`
- `a[data-k5a-url="https://www.tu.no/a/7191467"] > .media`
- `.t60`
- `a[data-k5a-url="https://www.tu.no/a/7192776"] > .mobile-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7192776"] > .t28`
- `a[data-k5a-url="https://www.digi.no/a/7192332"] > .media`
- `.t21.below.kicker`
- `a[data-k5a-url="https://www.digi.no/a/7192332"] > .t27`
- `.row.large-12.small-12:nth-child(42)`
- `a[data-k5a-url="https://www.tu.no/a/7192705"] > .media`
- `.tm18.t29`
- `article[data-instance="7192741"]`
- `.t30.tm23`
- `article[data-instance="7190800"]`
- `.t43.tm22.color_mobile_no_bg_color`
- `article[data-instance="7192394"]`
- `.tm31.t27.color_mobile_no_bg_color`
- `article[data-tag="equinor,ntb,innenriks,industri"]`
- `a[data-k5a-url="https://www.tu.no/a/7191396"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7191396"] > .below.kicker`
- `.t43.tm24`
- `article[data-section="politikk"]`
- `a[data-k5a-url="https://www.tu.no/a/7192310"] > .below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7192310"] > .tm21`
- `.t27.tm21.below`
- `a[data-k5a-url="https://www.tu.no/a/7190395"] > .t52.tm34`
- `a[data-k5a-url="https://www.tu.no/a/7191702"] > .desktop-floatLeft.media`
- `.t51.tm27`
- `a[data-k5a-url="https://www.tu.no/a/7192134"] > .below.kicker`
- `.t54.tm33.color_mobile_no_bg_color`
- `a[data-k5a-url="https://www.tu.no/a/7192295"] > .t20.below.kicker`
- `.t54.tm24`
- `.t45.tm28`
- `article[data-tag="energi,krigen i ukraina"]`
- `a[data-k5a-url="https://www.tu.no/a/7192084"] > .t29`
- `article[data-instance="7192072"]`
- `a[data-k5a-url="https://www.tu.no/a/7192118"] > .tm19`
- `.row.large-12.small-12:nth-child(55)`
- `.row.large-12.small-12:nth-child(56)`
- `a[data-k5a-url="https://www.tu.no/a/7190828"] > .tm17.t22.below`
- `.tm45`
- `article[data-tag="elbil,industri,mercedes benz"]`
- `.row.large-12.small-12:nth-child(58)`
- `a[href="/historie/atomkanonen/7185814"] > .media`
- `article[data-instance="7191948"]`
- `a[data-k5a-url="https://www.digi.no/a/7191519"] > .below.kicker`
- `.tm33.t38`
- `.row.large-12.small-12:nth-child(61)`
- `a[data-k5a-url="https://www.tu.no/a/7191632"] > .mobile-floatLeft.media`
- `.tm33.t45`
- `a[data-k5a-url="https://www.tu.no/a/7188994"] > .t31.tm28`
- `a[data-k5a-url="https://www.digi.no/a/7190629"] > .media`
- `article[data-instance="7191166"]`
- `a[data-k5a-url="https://www.tu.no/a/7191149"] > h2`
- `.t50.tm27`
- `article[data-instance="7191024"]`
- `.t24.tm28`
- `.row.large-12.small-12:nth-child(66)`
- `.t42.tm34`
- `.tm20.below.kicker`
- `.t23.tm26`
- `article[data-tag="kryptering,nsm,sikkerhet"]`
- `a[data-k5a-url="https://www.tu.no/a/7189096"] > .media`
- `.t55.tm27`
- `.row.large-12.small-12:nth-child(69)`
- `article[data-instance="7190806"]`
- `.tm19.t28`
- `.t52.tm20`
- `a[data-k5a-url="https://www.tu.no/a/7188534"] > .t19.below.kicker`
- `.t36.tm21`
- `a[data-k5a-url="https://www.tu.no/a/7190773"] > .mobile-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7190773"] > .t30.tm21`
- `.row.large-12.small-12:nth-child(73)`
- `a[data-k5a-url="https://www.tu.no/a/7190595"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7190595"] > .t30.tm21`
- `a[data-k5a-url="https://www.digi.no/a/7191142"] > .t31`
- `a[data-k5a-url="https://www.tu.no/a/7190780"] > .t25.tm23`
- `.t21.tm23`
- `article[data-instance="7190125"]`
- `.row.large-12.small-12:nth-child(76)`
- `.tm18.below.kicker`
- `.tm31.t34`
- `article[data-section="it"]`
- `.t69`
- `a[data-k5a-url="https://www.tu.no/a/7190919"] > .mobile-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7190919"] > .t32.tm20`
- `a[data-k5a-url="https://www.tu.no/a/7190812"] > .t37.tm27`
- `.t40.tm21`
- `.t42.tm23`
- `a[data-k5a-url="https://www.tu.no/a/7190844"] > .mobile-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7190844"] > .t30.tm21`
- `a[data-k5a-url="https://www.digi.no/a/7190479"] > .desktop-floatLeft.media`
- `.t34.tm21`
- `a[data-k5a-url="https://www.tu.no/a/7190757"] > .tm30.t26`
- `.t23.tm24`
- `a[data-k5a-url="https://www.digi.no/a/7190765"] > .t27`
- `a[data-k5a-url="https://www.tu.no/a/7190433"] > .media`
- `.t26.below.kicker`
- `.t109`
- `.row.large-12.small-12:nth-child(85)`
- `.t46.tm29`
- `.tm32.t29`
- `article[data-tag="equinor,olje og gass,energi"]`
- `.tm31.t33`
- `article[data-instance="7190549"]`
- `article[data-tag="debatt,utdanning,sikkerhet"]`
- `.row.large-12.small-12:nth-child(89)`
- `.t30.tm22`
- `.t27.tm25`
- `a[data-k5a-url="https://www.tu.no/a/7189084"] > .media`
- `.tm33.t29`
- `a[data-k5a-url="https://www.digi.no/a/7189876"] > .below.kicker`
- `.t39.tm23`
- `unite-player,#status-container`
- `.t29.tm29`
- `a[data-k5a-url="https://www.tu.no/a/7190390"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7190390"] > .t43`
- `.t38.tm29`
- `.row.large-12.small-12:nth-child(93)`
- `article[data-instance="7190241"]`
- `a[data-k5a-url="https://www.tu.no/a/7190080"] > .media`
- `.t56`
- `.tm36.t38`
- `.t26.tm21`
- `a[data-k5a-url="https://www.digi.no/a/7185725"] > .media`
- `a[data-k5a-url="https://www.digi.no/a/7185725"] > .t48`
- `a[data-k5a-url="https://www.tu.no/a/7188912"] > .media`
- `.t26.tm24`
- `article[data-instance="7189903"]`
- `a[data-k5a-url="https://www.tu.no/a/7178802"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7178759"] > .media`
- `.tm32.t45`
- `a[data-k5a-url="https://www.tu.no/a/7188541"] > .media`
- `.t31.tm25`
- `a[data-k5a-url="https://www.digi.no/a/7186789"] > .t32.tm20`
- `article[data-tag="kunstig intelligens,debatt"]`
- `article[data-tag="bergensbanen,samferdsel"]`
- `a[data-k5a-url="https://www.tu.no/a/7186110"] > .desktop-floatLeft.media`
- `.t37.tm21`
- `article[data-instance="7185308"]`
- `a[data-k5a-url="https://www.tu.no/a/7187518"] > .mobile-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7187518"] > .t29.tm26`
- `article[data-instance="7189756"]`
- `a[data-k5a-url="https://www.tu.no/a/7187974"] > .desktop-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7189540"] > .below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7189540"] > .t36.tm25`
- `.row.large-12.small-12:nth-child(104)`
- `.row.large-12.small-12:nth-child(105)`
- `.t46.tm23`
- `article[data-tag="gruvedrift,debatt"]`
- `article[data-instance="7187393"]`
- `a[data-k5a-url="https://www.tu.no/a/7189509"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7189509"] > .t28`
- `.row.large-12.small-12:nth-child(108)`
- `article[data-instance="7187904"]`
- `a[data-k5a-url="https://www.tu.no/a/7189502"] > .t33.tm27`
- `a[data-k5a-url="https://www.tu.no/a/7185492"] > .t22.below.kicker`
- `.align-left.mobile_text_align_align-left.t40`
- `article[data-instance="7188404"]`
- `article[data-tag="vannkraft,energi"]`
- `article[data-instance="7189314"]`
- `a[data-k5a-url="https://www.tu.no/a/7189040"] > .t20.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7189040"] > .t34.tm25`
- `.row.large-12.small-12:nth-child(112)`
- `.row.large-12.small-12:nth-child(113)`
- `.t49.tm26`
- `article[data-tag="luftfart,innenriks,ntb"]`
- `a[data-k5a-url="https://www.digi.no/a/7188503"] > .t63.tm22`
- `.row.large-12.small-12:nth-child(116)`
- `.row.large-12.small-12:nth-child(117)`
- `article[data-tag="universet,ntb,utenriks"]`
- `a[data-k5a-url="https://www.digi.no/a/7189053"] > .t38.tm27`
- `a[data-k5a-url="https://www.tu.no/a/7188436"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7188436"] > .t38.tm24`
- `article[data-instance="7188887"]`
- `a[data-k5a-url="https://www.tu.no/a/7188899"] > .desktop-floatLeft.media`
- `.t41.tm21`
- `.t41.tm32`
- `a[data-k5a-url="https://www.tu.no/a/7188564"] > .t30.tm21`
- `.row.large-12.small-12:nth-child(122)`
- `a[data-k5a-url="https://www.digi.no/a/7188195"] > .t53.tm29`
- `.tm17.t26`
- `a[data-k5a-url="https://www.tu.no/a/7188964"] > .t53.tm29`
- `.row.large-12.small-12:nth-child(125)`
- `.row.large-12.small-12:nth-child(126)`
- `a[data-k5a-url="https://www.tu.no/a/7188247"] > .t22.below.kicker`
- `.t36.tm28`
- `a[data-k5a-url="https://www.tu.no/a/7188622"] > .mobile-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7188622"] > .t39.tm27`
- `.row.large-12.small-12:nth-child(128)`
- `a[data-k5a-url="https://www.tu.no/a/7183537"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7183537"] > .t20.below.kicker`
- `.t42.tm30`
- `a[data-k5a-url="https://www.tu.no/a/7187372"] > .t20.below.kicker`
- `.tm26.t38`
- `.row.large-12.small-12:nth-child(130)`
- `.row.large-12.small-12:nth-child(131)`
- `a[data-k5a-url="https://www.digi.no/a/7188587"] > .tm18`
- `.row.large-12.small-12:nth-child(133)`
- `a[data-k5a-url="https://www.digi.no/a/7185581"] > .t36.tm25`
- `.tm36.t52`
- `a[data-k5a-url="https://www.tu.no/a/7185405"] > .t22.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7185405"] > .t40.tm22`
- `a[data-k5a-url="https://www.digi.no/a/7185195"] > .t23.below.kicker`
- `.t50.tm25`
- `a[data-k5a-url="https://www.tu.no/a/7185340"] > .media`
- `.t27.tm22`
- `.row.large-12.small-12:nth-child(138)`
- `.row.large-12.small-12:nth-child(139)`
- `.powered-by`
