# WCAG Violations Report for Kulturfabrikken sortland KF

**Timestamp:** 2027-01-01T20:05:45.861Z
**URL:** [https://kulturfabrikkensortland.no/](https://kulturfabrikkensortland.no/)
**Total Violations:** 5

## Violation Details

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 1

#### Affected Elements:

- `.btn-outline-secondary`

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 7

#### Affected Elements:

- `.active.carousel-item > .carousel-caption.d-xs-block.text-left > .date > b`
- `.active.carousel-item > .carousel-caption.d-xs-block.text-left > p`
- `.active.carousel-item > .carousel-caption.d-xs-block.text-left > div:nth-child(4)`
- `.active.carousel-item > .carousel-caption.d-xs-block.text-left > div:nth-child(4) > b`
- `.active.carousel-item > .carousel-caption.d-xs-block.text-left > div:nth-child(5)`
- `.active.carousel-item > .carousel-caption.d-xs-block.text-left > div:nth-child(5) > b`
- `.active.carousel-item > .carousel-caption.d-xs-block.text-left > .btn-block.btn-default.btn`

### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- `.active.carousel-item > .carousel-caption.d-xs-block.text-left > h5`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- `p:nth-child(4) > a[rel="noopener"][target="_blank"]:nth-child(4)`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 29

#### Affected Elements:

- `.active.carousel-item`
- `.main-page-navigation`
- `.\35 570.\31 090.item:nth-child(12) > .image-wrapper`
- `.\35 570.\31 090.item:nth-child(12) > .item-link`
- `.\37 915.item.\35 441 > .image-wrapper`
- `.\37 915.item.\35 441 > .item-link`
- `.\35 650.\35 494.\31 090:nth-child(14) > .image-wrapper`
- `.\35 650.\35 494.\31 090:nth-child(14) > .item-link`
- `.\35 490.item.\35 441:nth-child(15) > .image-wrapper`
- `.\35 490.item.\35 441:nth-child(15) > .item-link`
- `.\35 574.\31 090.item:nth-child(16) > .image-wrapper`
- `.\35 574.\31 090.item:nth-child(16) > .item-link`
- `.\35 490.item.\35 441:nth-child(17) > .image-wrapper`
- `.\35 490.item.\35 441:nth-child(17) > .item-link`
- `.\35 495.item.\35 441:nth-child(18) > .image-wrapper`
- `.\35 495.item.\35 441:nth-child(18) > .item-link`
- `.\35 570.\31 090.item:nth-child(19) > .image-wrapper`
- `.\35 570.\31 090.item:nth-child(19) > .item-link`
- `.\35 490.item.\35 441:nth-child(20) > .image-wrapper`
- `.\35 490.item.\35 441:nth-child(20) > .item-link`
- `#grid > .see-all[onclick="ShowAllPrograms(event, this);"][href="#"]`
- `.bottom-section > .container`
- `.order-item.col-sm-6.col-12:nth-child(1) > .order-title`
- `.order-item.col-sm-6.col-12:nth-child(1) > .order-item-body`
- `.order-item.col-sm-6.col-12:nth-child(2) > .order-title`
- `.order-item.col-sm-6.col-12:nth-child(2) > .order-item-body`
- `.news-section`
- `.footer > .container`
- `.cookie-popup-inner`
