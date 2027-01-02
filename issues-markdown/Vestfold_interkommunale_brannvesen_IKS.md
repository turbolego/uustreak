# WCAG Violations Report for Vestfold interkommunale brannvesen IKS

**Timestamp:** 2027-01-02T05:51:50.715Z
**URL:** [https://www.vibr.no/](https://www.vibr.no/)
**Total Violations:** 7

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 10

#### Affected Elements:

- `.foxtrot_top_links:nth-child(1)`
- `.foxtrot_top_links:nth-child(2)`
- `.foxtrot_top_links:nth-child(3)`
- `.foxtrot_top_links:nth-child(4)`
- `a[href$="iuavestfold.no/"]`
- `.foxtrot_top_links:nth-child(6)`
- `a[href$="branntips.no/"]`
- `.component_news_headline_date`
- `.vibrbottom`
- `.vibrbottom > a:nth-child(2)`

### <html> element must have a lang attribute

- **Impact:** serious
- **Description:** Ensure every HTML document has a lang attribute
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright
- **Tags:** cat.language, wcag2a, wcag311, TTv5, TT11.a, EN-301-549, EN-9.3.1.1, ACT, RGAAv4, RGAA-8.3.1
- **Count:** 1

#### Affected Elements:

- `html`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 11

#### Affected Elements:

- `.foxtrot_book_image_smaller`
- `.foxtrot_fp_container:nth-child(1) > .foxtrot_fp > .image_div > .image`
- `.foxtrot_fp_container:nth-child(2) > .foxtrot_fp > .image_div > .image`
- `.foxtrot_fp_container:nth-child(3) > .foxtrot_fp > .image_div > .image`
- `.foxtrot_fp_container:nth-child(4) > .foxtrot_fp > .image_div > .image`
- `.foxtrot_fp_container:nth-child(5) > .foxtrot_fp > .image_div > .image`
- `.foxtrot_fp_container:nth-child(6) > .foxtrot_fp > .image_div > .image`
- `.foxtrot_fp_container:nth-child(7) > .foxtrot_fp > .image_div > .image`
- `.foxtrot_fp_container:nth-child(8) > .foxtrot_fp > .image_div > .image`
- `img[border="0"]`
- `a[href$="right"] > img`

### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `html`
- `iframe[name="f18a0b3f0673a929b"], #facebook`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 2

#### Affected Elements:

- `iframe[name="f18a0b3f0673a929b"], #u_0_1_J\+`
- `a[href$="right"]`

### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `html`
- `iframe[name="f18a0b3f0673a929b"], #facebook`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 47

#### Affected Elements:

- `.foxtrot_background`
- `a[href="index.php"]`
- `.foxtrot_fp_container:nth-child(1)`
- `.foxtrot_fp_container:nth-child(2)`
- `.foxtrot_fp_container:nth-child(3)`
- `.foxtrot_fp_container:nth-child(4)`
- `.foxtrot_fp_container:nth-child(5)`
- `.foxtrot_fp_container:nth-child(6)`
- `.foxtrot_fp_container:nth-child(7)`
- `.foxtrot_fp_container:nth-child(8)`
- `.component_news_headline`
- `div:nth-child(4) > .component_news_headline_header`
- `iframe[name="f18a0b3f0673a929b"], .x3pnbk8`
- `iframe[name="f18a0b3f0673a929b"], .xjkvuk6`
- `iframe[name="f18a0b3f0673a929b"], .x1s688f.xzsf02u.x1nxh6w3:nth-child(2)`
- `iframe[name="f18a0b3f0673a929b"], .x1s688f.xzsf02u.x1nxh6w3:nth-child(3)`
- `iframe[name="f18a0b3f0673a929b"], .x1s688f.xzsf02u.x1nxh6w3:nth-child(5)`
- `iframe[name="f18a0b3f0673a929b"], .xyinxu5`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(1) > .xfex06f.xz9dl7a.xwib8y2 > .x1r0jzty.xdt5ytf.xl56j7k`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(1) > .xwib8y2.x1g0dm76.xpdmqnj:nth-child(2)`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(1) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(1) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(1) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(2) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(1) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(3) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .xfex06f.xz9dl7a.xwib8y2 > .x1r0jzty.xdt5ytf.xl56j7k`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .xwib8y2.x1g0dm76.xpdmqnj:nth-child(2)`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .x1y5e3q9.x1hohm31.x139c44z`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(1) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(2) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(2) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(3) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(3) > .xfex06f.xz9dl7a.xwib8y2 > .x1r0jzty.xdt5ytf.xl56j7k`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(3) > .xwib8y2.x1g0dm76.xpdmqnj:nth-child(2)`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(3) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(1) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(3) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(2) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(3) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(3) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(4) > .xfex06f.xz9dl7a.xwib8y2 > .x1r0jzty.xdt5ytf.xl56j7k`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(4) > .xwib8y2.x1g0dm76.xpdmqnj:nth-child(2)`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(4) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(1) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(4) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(2) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(4) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(3) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(5) > .xfex06f.xz9dl7a.xwib8y2 > .x1r0jzty.xdt5ytf.xl56j7k`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(5) > .xwib8y2.x1g0dm76.xpdmqnj:nth-child(2)`
- `iframe[name="f18a0b3f0673a929b"], .xqo3gd`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(5) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(1) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(5) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(2) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .x1heor9g.xqvba61[rel="noopener noreferrer"]:nth-child(5) > .xtqikln.x1y1aw1k.xsag5q8 > .x17zd0t2.x6s0dn4.x78zum5:nth-child(3) > .xi81zsa.x1nxh6w3.x1sibtaa`
- `iframe[name="f18a0b3f0673a929b"], .xyamay9`
- `.foxtrot_bottom_fullwidth_container`
