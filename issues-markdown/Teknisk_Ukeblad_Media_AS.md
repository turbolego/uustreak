# WCAG Violations Report for Teknisk Ukeblad Media AS

**Timestamp:** 2026-12-20T04:51:01.770Z
**URL:** [https://www.tu.no/](https://www.tu.no/)
**Total Violations:** 6

## Violation Details

### ARIA commands must have an accessible name

- **Impact:** serious
- **Description:** Ensure every ARIA button, link and menuitem has an accessible name
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-command-name?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- `#google_ads_iframe_\/33423651\/tu_f_toppbanner_0, #cbb`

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

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.grid-vas-center`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- `#google_ads_iframe_\/33423651\/tu_f_toppbanner_0, #aw0`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 240

#### Affected Elements:

- `h1`
- `.placement-top > .google-ad.display-label.disable-initial-load > .ad-label`
- `.page-content > .row.large-12.small-12:nth-child(1)`
- `a[data-k5a-url="https://www.tu.no/a/7187260"] > .media`
- `article[data-tag="elbil"]`
- `article[data-tag="luftfart,industri,brann"]`
- `a[data-k5a-url="https://www.tu.no/a/7196049"] > .media`
- `.t43.tm26.headline`
- `a[data-k5a-url="https://www.tu.no/a/7195696"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7195696"] > .t45.headline[itemprop="headline"]`
- `article[data-tag="samferdsel,infrastruktur"]`
- `a[data-k5a-url="https://www.tu.no/a/7196325"] > .t41.headline[itemprop="headline"]`
- `article[data-section="it"]`
- `.row.large-12.small-12:nth-child(7) > .google-ad.display-label.disable-initial-load > .ad-label`
- `.row.large-12.small-12:nth-child(9)`
- `.t45.tm22.headline`
- `.t27.tm25.headline`
- `a[data-k5a-url="https://www.tu.no/a/7195948"] > .mobile-floatLeft.media`
- `.tm33.t43.headline`
- `.t45.tm20.headline`
- `a[data-k5a-url="https://www.tu.no/a/7196095"] > .below.kicker`
- `.t41.tm20.headline`
- `.row.large-12.small-12:nth-child(14) > .google-ad.display-label.disable-initial-load > .ad-label`
- `a[data-k5a-url="https://www.digi.no/a/7195542"] > .below.kicker`
- `a[data-k5a-url="https://www.digi.no/a/7195542"] > .t34.headline[itemprop="headline"]`
- `.t30.tm25.headline`
- `.row.large-12.small-12:nth-child(16)`
- `.adZone-parallax > .ad-label`
- `a[data-k5a-url="https://www.tu.no/a/7195955"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7195955"] > .t38.tm27.headline`
- `article[data-tag="industri,gruvedrift"]`
- `a[data-k5a-url="https://www.tu.no/a/7195700"] > .t34.headline[itemprop="headline"]`
- `article[data-tag="energi,arktis,olje og gass"]`
- `a[data-k5a-url="https://www.tu.no/a/7195628"] > .t20.below.kicker`
- `.t41.tm28.headline`
- `a[data-k5a-url="https://www.tu.no/a/7195458"] > .t20.below.kicker`
- `.t41.tm29.headline`
- `.row.large-12.small-12:nth-child(22) > .google-ad.display-label.disable-initial-load > .ad-label`
- `.tm24.t32.headline`
- `a[data-k5a-url="https://www.tu.no/a/7195540"] > .mobile-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7195540"] > .t43.tm22.headline`
- `.t31.tm24.headline`
- `article[data-instance="7193540"]`
- `.row.large-12.small-12:nth-child(25) > .google-ad.display-label.disable-initial-load > .ad-label`
- `.t56`
- `.row.large-12.small-12:nth-child(27)`
- `.t42.tm25.headline`
- `.t26.tm29.headline`
- `a[data-k5a-url="https://www.tu.no/a/7195255"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7195255"] > .below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7195255"] > .t30.headline[itemprop="headline"]`
- `a[data-k5a-url="https://www.tu.no/a/7195271"] > .desktop-floatLeft.media`
- `.t45.tm27.headline`
- `article[data-tag="samferdsel,jernbane"]`
- `a[data-k5a-url="https://www.tu.no/a/7194615"] > .mobile-floatLeft.media`
- `.t30.tm28.headline`
- `article[data-tag="energi,strøm"]`
- `a[data-k5a-url="https://www.tu.no/a/7194883"] > .desktop-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7194883"] > .t53.headline[itemprop="headline"]`
- `article[data-tag="elbil,energi,debatt"]`
- `a[data-k5a-url="https://www.tu.no/a/7194485"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7194485"] > .t23.tm26.headline`
- `article[data-instance="7192424"]`
- `a[data-k5a-url="https://www.digi.no/a/7194826"] > .desktop-floatLeft.media`
- `a[data-k5a-url="https://www.digi.no/a/7194826"] > .t51.tm22.headline`
- `.color_mobile_no_bg_color.fullwidthTarget.content > unite-player,#status-container`
- `.text_multiline`
- `article[data-tag="elbil,selvkjørende biler"]`
- `.t31.tm27.headline`
- `a[data-k5a-url="https://www.tu.no/a/7194617"] > .media`
- `.t47`
- `article[data-tag="hacking,sikkerhet,energi"]`
- `a[data-k5a-url="https://www.tu.no/a/7194531"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7194531"] > .t40.tm21.headline`
- `article[data-instance="7194459"]`
- `article[data-tag="atomkraft,energi"]`
- `a[data-k5a-url="https://www.tu.no/a/7191392"] > .t22.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7191392"] > .t52.headline[itemprop="headline"]`
- `a[data-k5a-url="https://www.digi.no/a/7193729"] > .desktop-floatLeft.media`
- `.t38.tm29.headline`
- `a[data-k5a-url="https://www.digi.no/a/7194692"] > .media`
- `a[data-k5a-url="https://www.digi.no/a/7194692"] > .t22.below.kicker`
- `.tm31.t32.headline`
- `a[data-k5a-url="https://www.tu.no/a/7179968"] > .t27.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7179968"] > .t48.tm23.headline`
- `.row.large-12.small-12:nth-child(42)`
- `a[data-k5a-url="https://www.tu.no/a/7193447"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7193634"] > .t38.headline[itemprop="headline"]`
- `.row.large-12.small-12:nth-child(44)`
- `a[data-k5a-url="https://www.tu.no/a/7193741"] > .below.kicker`
- `.tm32`
- `article[data-tag="fra forskning,helse,bakterier"]`
- `a[data-k5a-url="https://www.tu.no/a/7193000"] > .media`
- `.t38.tm26.headline`
- `article[data-tag="luftfart"]`
- `.row.large-12.small-12:nth-child(47)`
- `.row.large-12.small-12:nth-child(48)`
- `.row.large-12.small-12:nth-child(49)`
- `article[data-instance="7192750"]`
- `a[data-k5a-url="https://www.tu.no/a/7193762"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7193762"] > .t35.headline[itemprop="headline"]`
- `a[data-k5a-url="https://www.digi.no/a/7192963"] > .media`
- `a[data-k5a-url="https://www.digi.no/a/7192963"] > .below.kicker`
- `.t24.tm25.headline`
- `.row.large-12.small-12:nth-child(51)`
- `article[data-instance="7194003"]`
- `a[data-k5a-url="https://www.tu.no/a/7193140"] > .media`
- `.t33.tm22.headline`
- `a[data-k5a-url="https://www.tu.no/a/7193078"] > .t24.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7193078"] > .t48.tm23.headline`
- `article[data-tag="brann,bygg"]`
- `.t48.tm25.headline`
- `a[data-k5a-url="https://www.digi.no/a/7193564"] > .t39.headline[itemprop="headline"]`
- `article[data-instance="7192436"]`
- `article[data-instance="7193667"]`
- `.t50.tm23.headline`
- `.row.large-12.small-12:nth-child(57)`
- `a[data-k5a-url="https://www.tu.no/a/7193290"] > .below.kicker`
- `.t53.tm29.color_mobile_no_bg_color`
- `a[data-k5a-url="https://www.tu.no/a/7192277"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7192277"] > .t23.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7192277"] > .t38.tm23.headline`
- `a[data-k5a-url="https://www.tu.no/a/7192198"] > .t24.below.kicker`
- `.t39.tm21.headline`
- `article[data-tag="energi,olje og gass"]`
- `a[data-k5a-url="https://www.tu.no/a/7187492"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7187492"] > .t24.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7187492"] > .t46.headline[itemprop="headline"]`
- `a[data-k5a-url="https://www.tu.no/a/7191204"] > .t38.tm27.headline`
- `.t36.tm20.headline`
- `a[data-k5a-url="https://www.digi.no/a/7193060"] > .t35.tm29.headline`
- `article[data-instance="7193285"]`
- `a[data-k5a-url="https://www.tu.no/a/7192708"] > .t24.below.kicker`
- `.t28.tm20.headline`
- `.row.large-12.small-12:nth-child(64)`
- `article[data-tag="datasenter,debatt,energi"]`
- `.t27.tm20.headline`
- `span[data-lab-text_size_mobile="20"]`
- `span[data-lab-text_size_mobile="26"]`
- `.t63.tm22.headline`
- `a[data-k5a-url="https://www.digi.no/a/7192725"] > .media`
- `a[data-k5a-url="https://www.digi.no/a/7192725"] > .below.kicker`
- `a[data-k5a-url="https://www.digi.no/a/7192725"] > .t38.tm23.headline`
- `.t46.tm25.headline`
- `article[data-tag="elbil,sikkerhet,forsvar"]`
- `a[data-k5a-url="https://www.digi.no/a/7192695"] > .below.kicker`
- `.t37.tm26.headline`
- `article[data-instance="7192909"]`
- `a[data-k5a-url="https://www.tu.no/a/7192917"] > .t51.tm22.headline`
- `article[data-tag="arktis,energi"]`
- `a[data-k5a-url="https://www.tu.no/a/7192926"] > .t22.below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7192926"] > .t32.tm22.headline`
- `a[data-k5a-url="https://www.tu.no/a/7192882"] > .below.kicker`
- `.tm19.t37.headline`
- `a[data-k5a-url="https://www.tu.no/a/7192737"] > .below.kicker`
- `.t39.tm28.headline`
- `a[data-k5a-url="https://www.tu.no/a/7191467"] > .media`
- `.t60`
- `a[data-k5a-url="https://www.tu.no/a/7192776"] > .mobile-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7192776"] > .t28.headline[itemprop="headline"]`
- `a[data-k5a-url="https://www.digi.no/a/7192332"] > .media`
- `.t21.below.kicker`
- `a[data-k5a-url="https://www.digi.no/a/7192332"] > .t27.headline[itemprop="headline"]`
- `.row.large-12.small-12:nth-child(75)`
- `a[data-k5a-url="https://www.tu.no/a/7192705"] > .media`
- `.tm18`
- `article[data-instance="7192741"]`
- `.t30.tm23.headline`
- `article[data-instance="7190800"]`
- `.t43.tm22.color_mobile_no_bg_color`
- `article[data-instance="7192394"]`
- `.tm31.t27.color_mobile_no_bg_color`
- `article[data-tag="innenriks,ntb,industri,equinor"]`
- `a[data-k5a-url="https://www.tu.no/a/7191396"] > .media`
- `a[data-k5a-url="https://www.tu.no/a/7191396"] > .below.kicker`
- `.t43.tm24.headline`
- `article[data-section="politikk"]`
- `a[data-k5a-url="https://www.tu.no/a/7192310"] > .below.kicker`
- `a[data-k5a-url="https://www.tu.no/a/7192310"] > .tm21.headline[itemprop="headline"]`
- `.t27.tm21.below`
- `.tm34.t52.headline`
- `a[data-k5a-url="https://www.tu.no/a/7191702"] > .desktop-floatLeft.media`
- `.t51.tm27.headline`
- `a[data-k5a-url="https://www.tu.no/a/7192134"] > .below.kicker`
- `.t54.tm33.color_mobile_no_bg_color`
- `a[data-k5a-url="https://www.tu.no/a/7192295"] > .t20.below.kicker`
- `.t54.tm24.headline`
- `.t45.tm28.headline`
- `article[data-tag="krigen i ukraina,energi"]`
- `a[data-k5a-url="https://www.tu.no/a/7192084"] > .t29.headline[itemprop="headline"]`
- `article[data-instance="7192072"]`
- `a[data-k5a-url="https://www.tu.no/a/7192118"] > .tm19.headline[itemprop="headline"]`
- `.row.large-12.small-12:nth-child(88)`
- `.row.large-12.small-12:nth-child(89)`
- `a[data-k5a-url="https://www.tu.no/a/7190828"] > .tm17.t22.below`
- `.tm45`
- `article[data-tag="industri,mercedes benz,elbil"]`
- `.row.large-12.small-12:nth-child(91)`
- `a[href="/historie/atomkanonen/7185814"] > .media`
- `article[data-instance="7191948"]`
- `a[data-k5a-url="https://www.digi.no/a/7191519"] > .below.kicker`
- `.tm33.t38.headline`
- `.row.large-12.small-12:nth-child(94)`
- `a[data-k5a-url="https://www.tu.no/a/7191632"] > .mobile-floatLeft.media`
- `.tm33.t45.headline`
- `a[data-k5a-url="https://www.tu.no/a/7188994"] > .t31.tm28.headline`
- `a[data-k5a-url="https://www.digi.no/a/7190629"] > .media`
- `article[data-instance="7191166"]`
- `a[data-k5a-url="https://www.tu.no/a/7191149"] > .headline[itemprop="headline"]`
- `.t50.tm27.headline`
- `article[data-instance="7191024"]`
- `.t24.tm28.headline`
- `.row.large-12.small-12:nth-child(99)`
- `.tm34.t42.headline`
- `.tm20.below.kicker`
- `a[data-k5a-url="https://www.digi.no/a/7189418"] > .t23.tm26.headline`
- `article[data-tag="kryptering,sikkerhet,nsm"]`
- `a[data-k5a-url="https://www.tu.no/a/7189096"] > .media`
- `.t55.tm27.headline`
- `article[data-section="podkast"]`
- `.tm19.t28.headline`
- `.t52.tm20.headline`
- `.t19`
- `.t36.tm21.headline`
- `a[data-k5a-url="https://www.tu.no/a/7190773"] > .mobile-floatLeft.media`
- `a[data-k5a-url="https://www.tu.no/a/7190773"] > .t30.tm21.headline`
- `.row.large-12.small-12:nth-child(105)`
- `a[data-k5a-url="https://www.tu.no/a/7190780"] > .t25.tm23.headline`
- `a[data-k5a-url="https://www.digi.no/a/7190303"] > .t21.tm23.headline`
- `article[data-instance="7190125"]`
- `.t69`
- `a[data-k5a-url="https://www.tu.no/a/7189552"] > .t40.tm21.headline`
- `.t46.tm29.headline`
- `a[data-k5a-url="https://www.tu.no/a/7189084"] > .media`
- `.tm33.t29.headline`
- `a[data-k5a-url="https://www.digi.no/a/7189876"] > .below.kicker`
- `.t39.tm23.headline`
- `#markup_7190540 > .fullwidthTarget.content > unite-player,#status-container`
- `.t29.tm29.headline`
- `.powered-by`
