# WCAG Violations Report for Vestfold interkommunale brannvesen IKS

**Timestamp:** 2027-01-02T05:51:50.715Z
**URL:** [https://www.vibr.no/](https://www.vibr.no/)
**Total Violations:** 7

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 10

#### Affected Elements:

- **Target:** `.foxtrot_top_links:nth-child(1)`
  - **HTML:** `<a href="index.php?action=showtopic&amp;topic=RP8V8STs" class="foxtrot_top_links">Hvem svarer på hva</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.17 (foreground color: #fbd2d3, background color: #ed1d24, font size: 10.0pt (13.3333px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.foxtrot_top_links:nth-child(2)`
  - **HTML:** `<a href="index.php?action=showtopic&amp;topic=gFraSZiP" class="foxtrot_top_links">Kontakt oss</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.17 (foreground color: #fbd2d3, background color: #ed1d24, font size: 10.0pt (13.3333px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.foxtrot_top_links:nth-child(3)`
  - **HTML:** `<a href="index.php?action=showtopic&amp;topic=bGwFs7AL" class="foxtrot_top_links">For ansatte</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.17 (foreground color: #fbd2d3, background color: #ed1d24, font size: 10.0pt (13.3333px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.foxtrot_top_links:nth-child(4)`
  - **HTML:** `<a href="index.php?action=showtopic&amp;topic=YuLX5ZB4" class="foxtrot_top_links">Ledige stillinger</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.17 (foreground color: #fbd2d3, background color: #ed1d24, font size: 10.0pt (13.3333px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href$="iuavestfold.no/"]`
  - **HTML:** `<a href="http://iuavestfold.no/" class="foxtrot_top_links">IUA Vestfold</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.17 (foreground color: #fbd2d3, background color: #ed1d24, font size: 10.0pt (13.3333px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.foxtrot_top_links:nth-child(6)`
  - **HTML:** `<a href="index.php?action=showtopic&amp;topic=RRuwchNG" class="foxtrot_top_links">Personvernerklæring</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.17 (foreground color: #fbd2d3, background color: #ed1d24, font size: 10.0pt (13.3333px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href$="branntips.no/"]`
  - **HTML:** `<a href="https://branntips.no/" class="foxtrot_top_links">Branntips</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.17 (foreground color: #fbd2d3, background color: #ed1d24, font size: 10.0pt (13.3333px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.component_news_headline_date`
  - **HTML:** `<div class="component_news_headline_date">21.08.2026 13:23</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.45 (foreground color: #999999, background color: #eeeeee, font size: 7.5pt (10px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.vibrbottom`
  - **HTML:** `<div class="vibrbottom">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.37 (foreground color: #ffffff, background color: #ed1d24, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.vibrbottom > a:nth-child(2)`
  - **HTML:** `<a href="https://uustatus.no/nb/erklaringer/publisert/163825bd-5d05-4687-adbf-4eabd2d4c36a" style="color:white;display:block;margin-top:8px">Tilgjengelighetserklæring</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.37 (foreground color: #ffffff, background color: #ed1d24, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1


### <html> element must have a lang attribute

- **Impact:** serious
- **Description:** Ensure every HTML document has a lang attribute
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright
- **Tags:** cat.language, wcag2a, wcag311, TTv5, TT11.a, EN-301-549, EN-9.3.1.1, ACT, RGAAv4, RGAA-8.3.1
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html style="height:100%">`
  - **Failure summary:** Fix any of the following: The <html> element does not have a lang attribute


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 11

#### Affected Elements:

- **Target:** `.foxtrot_book_image_smaller`
  - **HTML:** `<img src="image.php?type=booklogo" class="foxtrot_book_image_smaller">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.foxtrot_fp_container:nth-child(1) > .foxtrot_fp > .image_div > .image`
  - **HTML:** `<img class="image" src="showfile.php?type=chapterimage&amp;image=fiZgTFge">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.foxtrot_fp_container:nth-child(2) > .foxtrot_fp > .image_div > .image`
  - **HTML:** `<img class="image" src="showfile.php?type=chapterimage&amp;image=8Nqu5Jcn">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.foxtrot_fp_container:nth-child(3) > .foxtrot_fp > .image_div > .image`
  - **HTML:** `<img class="image" src="showfile.php?type=chapterimage&amp;image=qGw7TvMd">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.foxtrot_fp_container:nth-child(4) > .foxtrot_fp > .image_div > .image`
  - **HTML:** `<img class="image" src="showfile.php?type=chapterimage&amp;image=QfGGVByb">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.foxtrot_fp_container:nth-child(5) > .foxtrot_fp > .image_div > .image`
  - **HTML:** `<img class="image" src="showfile.php?type=chapterimage&amp;image=jtCnx3NN">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.foxtrot_fp_container:nth-child(6) > .foxtrot_fp > .image_div > .image`
  - **HTML:** `<img class="image" src="showfile.php?type=chapterimage&amp;image=pNhVcWAW">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.foxtrot_fp_container:nth-child(7) > .foxtrot_fp > .image_div > .image`
  - **HTML:** `<img class="image" src="showfile.php?type=chapterimage&amp;image=xbAW6uK5">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.foxtrot_fp_container:nth-child(8) > .foxtrot_fp > .image_div > .image`
  - **HTML:** `<img class="image" src="showfile.php?type=chapterimage&amp;image=iz38vAdC">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `img[border="0"]`
  - **HTML:** `<img src="showfile.php?image=rmNULTui&amp;type=newsimage_16_9" style="width:300px;position:relative;top:-35px;" border="0">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="right"] > img`
  - **HTML:** `<img src="showfile.php?type=image&amp;book=publikumvibr&amp;value=FegvWbDt.png" style="border:0;width:150px;margin-left:250px;margin-top:10px;margin-bottom:10px;">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html style="height:100%">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark

- **Target:** `iframe[name="f18a0b3f0673a929b"], #facebook`
  - **HTML:** `<html lang="nb" id="facebook" class="no_svg ">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `iframe[name="f18a0b3f0673a929b"], #u_0_1_J\+`
  - **HTML:** `<a href="https://www.facebook.com/brannvesenet?ref=embed_page" target="_blank" id="u_0_1_J+"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[href$="right"]`
  - **HTML:** `<a href="right"><img src="showfile.php?type=image&amp;book=publikumvibr&amp;value=FegvWbDt.png" style="border:0;width:150px;margin-left:250px;margin-top:10px;margin-bottom:10px;"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html style="height:100%">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading

- **Target:** `iframe[name="f18a0b3f0673a929b"], #facebook`
  - **HTML:** `<html lang="nb" id="facebook" class="no_svg ">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 47

#### Affected Elements:

- **Target:** `.foxtrot_background`
  - **HTML:** `<div class="fullwidth_container foxtrot_background">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="index.php"]`
  - **HTML:** `<a href="index.php">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.foxtrot_fp_container:nth-child(1)`
  - **HTML:** `<div class="foxtrot_fp_container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.foxtrot_fp_container:nth-child(2)`
  - **HTML:** `<div class="foxtrot_fp_container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.foxtrot_fp_container:nth-child(3)`
  - **HTML:** `<div class="foxtrot_fp_container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.foxtrot_fp_container:nth-child(4)`
  - **HTML:** `<div class="foxtrot_fp_container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.foxtrot_fp_container:nth-child(5)`
  - **HTML:** `<div class="foxtrot_fp_container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.foxtrot_fp_container:nth-child(6)`
  - **HTML:** `<div class="foxtrot_fp_container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.foxtrot_fp_container:nth-child(7)`
  - **HTML:** `<div class="foxtrot_fp_container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.foxtrot_fp_container:nth-child(8)`
  - **HTML:** `<div class="foxtrot_fp_container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.component_news_headline`
  - **HTML:** `<div class="component_news_headline">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(4) > .component_news_headline_header`
  - **HTML:** `<div class="component_news_headline_header">VIB på Facebook</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x3pnbk8`
  - **HTML:** `<div class="x78zum5 xdt5ytf x3pnbk8 x98rzlu xeuugli x1diwwjn x1rhet7l">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .xjkvuk6`
  - **HTML:** `<div class="xz9dl7a x1g0dm76 xpdmqnj xjkvuk6">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1s688f.xzsf02u.x1nxh6w3:nth-child(2)`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa x1s688f xzsf02u" dir="auto">Brannstasjon</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1s688f.xzsf02u.x1nxh6w3:nth-child(3)`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa x1s688f xzsf02u" dir="auto"> · </span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1s688f.xzsf02u.x1nxh6w3:nth-child(5)`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa x1s688f xzsf02u" dir="auto">+47 33 00 36 00</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .xyinxu5`
  - **HTML:** `<div class="x1g0dm76 xpdmqnj xyinxu5 x1hhzuzn x78zum5 xmtq7g5">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(1) > .xfex06f.xz9dl7a.xwib8y2 > .x1r0jzty.xdt5ytf.xl56j7k`
  - **HTML:** `<div class="x78zum5 xdt5ytf xl56j7k x1r0jzty">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(1) > .xwib8y2.x1g0dm76.xpdmqnj:nth-child(2)`
  - **HTML:** `<div class="x1g0dm76 xpdmqnj xwib8y2">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(1) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(1) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">120</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(1) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(2) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">1</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(1) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(3) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">1</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .xfex06f.xz9dl7a.xwib8y2 > .x1r0jzty.xdt5ytf.xl56j7k`
  - **HTML:** `<div class="x78zum5 xdt5ytf xl56j7k x1r0jzty">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .xwib8y2.x1g0dm76.xpdmqnj:nth-child(2)`
  - **HTML:** `<div class="x1g0dm76 xpdmqnj xwib8y2">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .x1y5e3q9.x1hohm31.x139c44z`
  - **HTML:** `<div class="xh8yej3 x1y5e3q9 x6ikm8r x10wlt62 x178xt8z x13fuv20 x1hohm31 xso031l x1q0q8m5 x139c44z">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(1) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">594</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(2) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">47</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(3) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">18</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(3) > .xfex06f.xz9dl7a.xwib8y2 > .x1r0jzty.xdt5ytf.xl56j7k`
  - **HTML:** `<div class="x78zum5 xdt5ytf xl56j7k x1r0jzty">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(3) > .xwib8y2.x1g0dm76.xpdmqnj:nth-child(2)`
  - **HTML:** `<div class="x1g0dm76 xpdmqnj xwib8y2">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(3) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(1) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">86</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(3) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(2) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">3</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(3) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(3) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">2</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(4) > .xfex06f.xz9dl7a.xwib8y2 > .x1r0jzty.xdt5ytf.xl56j7k`
  - **HTML:** `<div class="x78zum5 xdt5ytf xl56j7k x1r0jzty">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(4) > .xwib8y2.x1g0dm76.xpdmqnj:nth-child(2)`
  - **HTML:** `<div class="x1g0dm76 xpdmqnj xwib8y2">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(4) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(1) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">97</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(4) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(2) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">2</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(4) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(3) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">5</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(5) > .xfex06f.xz9dl7a.xwib8y2 > .x1r0jzty.xdt5ytf.xl56j7k`
  - **HTML:** `<div class="x78zum5 xdt5ytf xl56j7k x1r0jzty">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(5) > .xwib8y2.x1g0dm76.xpdmqnj:nth-child(2)`
  - **HTML:** `<div class="x1g0dm76 xpdmqnj xwib8y2">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .xqo3gd`
  - **HTML:** `<div class="x10l6tqk xqo3gd x11dcrhx x1frzhxr xjwep3j x1t39747 x1wcsgtt x1pczhz8 x1nn3v0j x1120s5i x25sj25 x1icxu4v">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(5) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(1) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">99</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(5) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(2) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">2</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(5) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(3) > .xi81zsa.x1nxh6w3.x1sibtaa`
  - **HTML:** `<span class="x193iq5w xeuugli x13faqbe x1vvkbs x1xmvt09 x1lliihq x1s928wv xhkezso x1gmr53x x1cpjm7i x1fgarty x1943h6x x4zkp8e x676frb x1nxh6w3 x1sibtaa xo1l8bm xi81zsa" dir="auto">16</span>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `iframe[name="f18a0b3f0673a929b"], .xyamay9`
  - **HTML:** `<div class="x78zum5 xl56j7k xyamay9 xv54qhq x1l90r2v xf7dkkf x1n2onr6 xhtitgo x178xt8z x13fuv20 xqvba61">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.foxtrot_bottom_fullwidth_container`
  - **HTML:** `<div class="foxtrot_bottom_fullwidth_container">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

