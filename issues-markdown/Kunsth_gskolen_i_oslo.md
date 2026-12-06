# WCAG Violations Report for Kunsthøgskolen i oslo

**Timestamp:** 2026-12-06T07:12:04.312Z
**URL:** [https://khio.no/](https://khio.no/)
**Total Violations:** 4

## Violation Details

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `.two.col:nth-child(1) > h6`

### Alternative text of images should not be repeated as text

- **Impact:** minor
- **Description:** Ensure image alternative is not repeated as text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright
- **Tags:** cat.text-alternatives, best-practice
- **Count:** 21

#### Affected Elements:

- `.design-page.design[data-index="0"] > .slide-image > figure > .image-wrapper.horizontal > img-loader > picture > .loaded[height="682"][width="1024"]`
- `img[title="Bachelorstudium i regi"]`
- `.design-page.design[data-index="2"] > .slide-image > figure > .image-wrapper.horizontal > img-loader > picture > .loaded[height="682"][width="1024"]`
- `.dans-page.dans[data-index="3"] > .slide-image > figure > .image-wrapper.horizontal > img-loader > picture > .loaded[height="682"][width="1024"]`
- `.teaterhogskolen.operahogskolen[data-index="4"] > .slide-image > figure > .image-wrapper.horizontal > img-loader > picture > .loaded[height="682"][width="1024"]`
- `img[title="Årsstudium i opera"]`
- `.kunst-og-handverk-page.kunst-og-handverk[data-index="6"] > .slide-image > figure > .image-wrapper.horizontal > img-loader > picture > img[height="682"][width="1024"][loading="lazy"]`
- `img[title="Masterstudium i teater"]`
- `img[title="Masterstudium i koreografi"]`
- `.design-page.design[data-index="9"] > .slide-image > figure > .image-wrapper.horizontal > img-loader > picture > img[height="682"][width="1024"][loading="lazy"]`
- `img[title="Bachelorstudium i billedkunst"]`
- `.kunst-og-handverk-page.kunst-og-handverk[data-index="11"] > .slide-image > figure > .image-wrapper.horizontal > img-loader > picture > img[height="682"][width="1024"][loading="lazy"]`
- `img[title="Masterstudium i opera"]`
- `.teaterhogskolen-page.teaterhogskolen[data-index="13"] > .slide-image > figure > .image-wrapper.horizontal > img-loader > picture > img[height="682"][width="1024"][loading="lazy"]`
- `img[title="Masterstudium i dans"]`
- `.teaterhogskolen-page.teaterhogskolen[data-index="15"] > .slide-image > figure > .image-wrapper.horizontal > img-loader > picture > img[height="682"][width="1024"][loading="lazy"]`
- `img[title="Masterstudium i design"]`
- `img[title="Bachelorstudium i jazzdans"]`
- `img[title="Masterstudium i billedkunst"]`
- `img[title="Bachelorstudium i samtidsdans"]`
- `.kunst-og-handverk-page.kunst-og-handverk[data-index="20"] > .slide-image > figure > .image-wrapper.horizontal > img-loader > picture > img[height="682"][width="1024"][loading="lazy"]`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `nav[data-sticky-mini-home-button-target="logo"]`

### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `html`
