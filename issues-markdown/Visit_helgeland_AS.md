# WCAG Violations Report for Visit helgeland AS

**Timestamp:** 2027-01-01T20:30:23.742Z
**URL:** [https://visithelgeland.com/no/](https://visithelgeland.com/no/)
**Total Violations:** 8

## Violation Details

### ARIA role should be appropriate for the element

- **Impact:** minor
- **Description:** Ensure role attribute has an appropriate value for the element
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright
- **Tags:** cat.aria, best-practice
- **Count:** 1

#### Affected Elements:

- `#declineButton`

### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `h5:nth-child(1)`

### <html> element must have a valid value for the lang attribute

- **Impact:** serious
- **Description:** Ensure the lang attribute of the <html> element has a valid value
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/html-lang-valid?application=playwright
- **Tags:** cat.language, wcag2a, wcag311, TTv5, TT11.a, EN-301-549, EN-9.3.1.1, ACT, RGAAv4, RGAA-8.4.1
- **Count:** 1

#### Affected Elements:

- `html`

### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 1

#### Affected Elements:

- `.pr-4`

### Document should not have more than one banner landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one banner landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- `#coiOverlay`

### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 2

#### Affected Elements:

- `#coiOverlay`
- `.navbar-dark`

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 1

#### Affected Elements:

- `.wp-block-group > .wp-block-paragraph > a`

### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 84

#### Affected Elements:

- `#jump_to_content`
- `.video-banner`
- `.text_content:nth-child(1)`
- `.wp-block-media-text`
- `.big-teaser.alignfull:nth-child(3)`
- `.card-row.card-deck.alignwide:nth-child(4) > .columns-3:nth-child(1) > .border-0.card > .card-under.card-body`
- `.card-row.card-deck.alignwide:nth-child(4) > .columns-3:nth-child(2) > .border-0.card > .card-under.card-body`
- `a[title="Snille toppturer"]`
- `.big-teaser.alignfull:nth-child(5)`
- `a[title="Nordlys på Helgeland"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Nordlys på Helgeland"] > .border-0.card > .card-under.card-body`
- `a[title="Alpinsenter"]`
- `a[title="Skitur, lysløyper og langrenn"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Skitur, lysløyper og langrenn"] > .border-0.card > .card-under.card-body`
- `a[title="Hundekjøring"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Hundekjøring"] > .border-0.card > .card-under.card-body`
- `.card-6b380cd6d8e85 > .columns-4[title="Badstuer"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `.card-6b380cd6d8e85 > .columns-4[title="Badstuer"] > .border-0.card > .card-under.card-body`
- `.card-6b380cd6d8e85 > .columns-4[title="Båttur med seilbåt eller RIB"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `.card-6b380cd6d8e85 > .columns-4[title="Båttur med seilbåt eller RIB"] > .border-0.card > .card-under.card-body`
- `a[title="Topptur på Helgeland"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Topptur på Helgeland"] > .border-0.card > .card-under.card-body`
- `a[title="Vinteraktiviteter"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Vinteraktiviteter"] > .border-0.card > .card-under.card-body`
- `a[title="Snøscooter"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Snøscooter"] > .border-0.card > .card-under.card-body`
- `.big-teaser.alignfull:nth-child(8)`
- `a[title="Gastronomiske opplevelser"] > .border-0.card > .card-under.card-body`
- `a[title="Kule og koselige kaféer"] > .border-0.card > .card-under.card-body`
- `a[title="Historiske spisesteder"] > .border-0.card > .card-under.card-body`
- `.big-teaser.alignfull:nth-child(10)`
- `a[title="Hotell og gjestegård"] > .border-0.card > .card-under.card-body`
- `a[title="Rorbu og sjøhus"] > .border-0.card > .card-under.card-body`
- `a[title="Campingplasser"] > .border-0.card > .card-under.card-body`
- `a[title="Feriehus og hytter"] > .border-0.card > .card-under.card-body`
- `.big-teaser.alignfull:nth-child(12)`
- `a[title="Lokale butikker"] > .border-0.card > .card-under.card-body`
- `a[title="Samisk kultur"] > .border-0.card > .card-under.card-body`
- `a[title="Museer på Helgeland"] > .border-0.card > .card-under.card-body`
- `.big-teaser.alignfull:nth-child(14)`
- `a[title="Finn reiseruter"] > .border-0.card > .card-under.card-body`
- `a[title="Oppdag reisemålene"] > .border-0.card > .card-under.card-body`
- `.big-teaser.alignfull:nth-child(16)`
- `.card-6b380cd705dfc > .columns-4:nth-child(1) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `.card-6b380cd705dfc > .columns-4:nth-child(1) > .border-0.card > .card-under.card-body`
- `.card-6b380cd705dfc > .columns-4[title="Båttur med seilbåt eller RIB"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `.card-6b380cd705dfc > .columns-4[title="Båttur med seilbåt eller RIB"] > .border-0.card > .card-under.card-body`
- `.card-6b380cd705dfc > .columns-4:nth-child(3) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `.card-6b380cd705dfc > .columns-4:nth-child(3) > .border-0.card > .card-under.card-body`
- `.card-6b380cd705dfc > .columns-4:nth-child(4) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `.card-6b380cd705dfc > .columns-4:nth-child(4) > .border-0.card > .card-under.card-body`
- `a[title="Fjellturer og fotturer"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Fjellturer og fotturer"] > .border-0.card > .card-under.card-body`
- `a[title="Nasjonalparker på Helgeland"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Nasjonalparker på Helgeland"] > .border-0.card > .card-under.card-body`
- `a[title="Rafting og elvepadling"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Rafting og elvepadling"] > .border-0.card > .card-under.card-body`
- `.card-6b380cd705dfc > .columns-4:nth-child(8) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `.card-6b380cd705dfc > .columns-4:nth-child(8) > .border-0.card > .card-under.card-body`
- `a[title="Kajakk på Helgelandskysten"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Kajakk på Helgelandskysten"] > .border-0.card > .card-under.card-body`
- `a[title="Fugletitting"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Fugletitting"] > .border-0.card > .card-under.card-body`
- `.columns-4:nth-child(11) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `.columns-4:nth-child(11) > .border-0.card > .card-under.card-body`
- `a[title="Øyhopping på Helgelandskysten"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Øyhopping på Helgelandskysten"] > .border-0.card > .card-under.card-body`
- `a[title="Terrengsykling på Helgeland"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `a[title="Terrengsykling på Helgeland"] > .border-0.card > .card-under.card-body`
- `.card-6b380cd705dfc > .columns-4[title="Badstuer"] > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `.card-6b380cd705dfc > .columns-4[title="Badstuer"] > .border-0.card > .card-under.card-body`
- `.columns-4:nth-child(15) > .border-0.card > .card-background.text-under > .card-img-top.card-img[alt="..."]`
- `.columns-4:nth-child(15) > .border-0.card > .card-under.card-body`
- `.text_content:nth-child(18)`
- `a[title="Sommerferie på Helgeland"] > .border-0.card > .card-under.card-body`
- `a[title="Høstferie på Helgeland"] > .border-0.card > .card-under.card-body`
- `a[title="Vinterferie på Helgeland"] > .border-0.card > .card-under.card-body`
- `.text_content:nth-child(20)`
- `.card-row.card-deck.alignwide:nth-child(21) > .columns-2:nth-child(1) > .border-0.card > .card-under.card-body`
- `.card-row.card-deck.alignwide:nth-child(21) > .columns-2:nth-child(2) > .border-0.card > .card-under.card-body`
- `#omvisithelgeland`
- `.text_content:nth-child(22) > .wp-block-paragraph:nth-child(2)`
- `.btn-more > span`
- `.align`
