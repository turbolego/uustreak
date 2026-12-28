# WCAG Violations Report for Roret Ørland kulturforetak KF

**Timestamp:** 2026-12-28T12:23:02.739Z
**URL:** [https://orlandkultursenter.no/](https://orlandkultursenter.no/)
**Total Violations:** 9

## Violation Details

### Buttons must have discernible text

- **Impact:** critical
- **Description:** Ensure buttons have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.9.1
- **Count:** 6

#### Affected Elements:

- **Target:** `.search-button`
  - **HTML:** `<button class="icon-button search-button">`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.menu-button`
  - **HTML:** `<button class="icon-button menu-button">`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.CoverFlow > .card-container > .navigation > .is-large:nth-child(1)`
  - **HTML:** `<button class="icon-button is-large">`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.CoverFlow > .card-container > .navigation > .is-large:nth-child(2)`
  - **HTML:** `<button class="icon-button is-large">`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.calendar > .card-container > .navigation > .is-large:nth-child(1)`
  - **HTML:** `<button class="icon-button is-large">`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…

- **Target:** `.calendar > .card-container > .navigation > .is-large:nth-child(2)`
  - **HTML:** `<button class="icon-button is-large">`
  - **Failure summary:** Fix any of the following: Element does not have inner text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elem…


### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 20

#### Affected Elements:

- **Target:** `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
  - **HTML:** `<div class="badge ">Norsk Tale</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
  - **HTML:** `<div class="badge ">2D</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
  - **HTML:** `<div class="badge ">Uten Tekst</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
  - **HTML:** `<div class="badge ">Norsk Tale</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
  - **HTML:** `<div class="badge ">2D</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
  - **HTML:** `<div class="badge ">Norsk Tekst</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
  - **HTML:** `<div class="badge ">Norsk Tale</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
  - **HTML:** `<div class="badge ">2D</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
  - **HTML:** `<div class="badge ">Norsk Tekst</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(4)`
  - **HTML:** `<div class="badge ">6 År</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
  - **HTML:** `<div class="badge ">Norsk Tale</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
  - **HTML:** `<div class="badge ">2D</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
  - **HTML:** `<div class="badge ">Norsk Tekst</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(5) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
  - **HTML:** `<div class="badge ">Original Tale</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(5) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
  - **HTML:** `<div class="badge ">2D</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(5) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
  - **HTML:** `<div class="badge ">Norsk Tekst</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(5) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(4)`
  - **HTML:** `<div class="badge ">12</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(6) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
  - **HTML:** `<div class="badge ">Original Tale</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(6) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
  - **HTML:** `<div class="badge ">2D</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(6) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
  - **HTML:** `<div class="badge ">Norsk Tekst</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1


### Headings should not be empty

- **Impact:** minor
- **Description:** Ensure headings have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright
- **Tags:** cat.name-role-value, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.CoverFlow > .title`
  - **HTML:** `<h1 class="title"></h1>`
  - **Failure summary:** Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements t…


### Heading levels should only increase by one

- **Impact:** moderate
- **Description:** Ensure the order of headings is semantically correct
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.is-md-4.is-xs-6.is-lg-3:nth-child(1) > .QuickLinksCard[target=""] > h3`
  - **HTML:** `<h3>Kjøp gavekort</h3>`
  - **Failure summary:** Fix any of the following: Heading order invalid


### <html> element must have a lang attribute

- **Impact:** serious
- **Description:** Ensure every HTML document has a lang attribute
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright
- **Tags:** cat.language, wcag2a, wcag311, TTv5, TT11.a, EN-301-549, EN-9.3.1.1, ACT, RGAAv4, RGAA-8.3.1
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html>`
  - **Failure summary:** Fix any of the following: The <html> element does not have a lang attribute


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 9

#### Affected Elements:

- **Target:** `a[href$="bokprat-c3r7day"] > img`
  - **HTML:** `<img src="https://mff.dx.no/195672.jpg?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=faces,top&amp;crop=faces,top&amp;auto=compress">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.LandscapeCard:nth-child(2) > .landscapeCard-image > a > img`
  - **HTML:** `<img src="https://mff.dx.no/217748.jpg?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=faces,top&amp;crop=faces,top&amp;auto=compress">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.LandscapeCard:nth-child(3) > .landscapeCard-image > a > img`
  - **HTML:** `<img src="https://mff.dx.no/219089.jpg?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=faces,top&amp;crop=faces,top&amp;auto=compress">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.is-md-4.is-xs-6.is-lg-3:nth-child(1) > .QuickLinksCard[target=""] > .icon`
  - **HTML:** `<img class="icon" src="https://cw-static-assets.dxweb.no/icons/present.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.is-md-4.is-xs-6.is-lg-3:nth-child(2) > .QuickLinksCard[target=""] > .icon`
  - **HTML:** `<img class="icon" src="https://dx-cw-static-files.imgix.net/163/brev-copy.png">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="mobileapp"] > .icon`
  - **HTML:** `<img class="icon" src="https://cw-static-assets.dxweb.no/icons/mobile-button.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.QuickLinksCard[href$="orland.no/"][target=""] > .icon`
  - **HTML:** `<img class="icon" src="https://cw-static-assets.dxweb.no/icons/question.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[target="_blank"]:nth-child(1) > img`
  - **HTML:** `<img style="width: 29px; margin-right: 8px;" src="https://dx-cw-static-files.imgix.net/118/instagram_icon.png">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[target="_blank"]:nth-child(2) > img`
  - **HTML:** `<img style="width: 29px; margin-right: 8px;" src="https://dx-cw-static-files.imgix.net/118/fb_icon_325x325.png">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.filter`
  - **HTML:** `<nav class="filter">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 13

#### Affected Elements:

- **Target:** `.container > .logo[href="/"]`
  - **HTML:** `<a href="/" class="logo"><img src="https://dx-cw-static-files.imgix.net/163/topp-logo-liggende-kultursenter-hvit.png" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.landscapeCard-image > a[href$="bokprat-c3r7day"]`
  - **HTML:** `<a href="/bokprat-c3r7day"><img src="https://mff.dx.no/195672.jpg?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=faces,top&amp;crop=faces,top&amp;auto=compress"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.LandscapeCard:nth-child(2) > .landscapeCard-image > a`
  - **HTML:** `<a href="/reservasjon-luftforsvarets-musikkorps-nyttarskonsert-lj6q7bq"><img src="https://mff.dx.no/217748.jpg?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=faces,top&amp;crop=faces,top&amp;auto=compress"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.LandscapeCard:nth-child(3) > .landscapeCard-image > a`
  - **HTML:** `<a href="/musikklaget-kornetten-nyttarskonsert-k4cfw8"><img src="https://mff.dx.no/219089.jpg?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=faces,top&amp;crop=faces,top&amp;auto=compress"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
  - **HTML:** `<a href="/asterix-kongeriket-nubia-DXM20260464?cw-movie-info-from=2026-12-28"><img src="https://mff.dx.no/207287.jpg?w=180&amp;h=320&amp;fit=crop&amp;auto=compress" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
  - **HTML:** `<a href="/bukkene-bruse-drar-til-syden-DXM20240670?cw-movie-info-from=2026-12-28"><img src="https://mff.dx.no/213133.jpg?w=180&amp;h=320&amp;fit=crop&amp;auto=compress" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
  - **HTML:** `<a href="/viqueens-DXM20250991?cw-movie-info-from=2026-12-28"><img src="https://mff.dx.no/219482.jpg?w=180&amp;h=320&amp;fit=crop&amp;auto=compress" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
  - **HTML:** `<a href="/the-angry-birds-movie-3-DXM20251036?cw-movie-info-from=2026-12-28"><img src="https://mff.dx.no/217098.jpg?w=180&amp;h=320&amp;fit=crop&amp;auto=compress" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.event-row:nth-child(5) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
  - **HTML:** `<a href="/avengers-doomsday-DXM20260002?cw-movie-info-from=2026-12-28"><img src="https://mff.dx.no/219157.jpg?w=180&amp;h=320&amp;fit=crop&amp;auto=compress" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.event-row:nth-child(6) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
  - **HTML:** `<a href="/pensjonskuppet-DXM20250107?cw-movie-info-from=2026-12-28"><img src="https://mff.dx.no/216693.jpg?w=180&amp;h=320&amp;fit=crop&amp;auto=compress" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.is-vertical-mobile.is-lg-3.column > .logo[href="/"]`
  - **HTML:** `<a class="logo" href="/"><img src="https://dx-cw-static-files.imgix.net/163/roret-2025-hvit-staende.png" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[target="_blank"]:nth-child(1)`
  - **HTML:** `<a style="display: inline" target="_blank" href="https://www.instagram.com/orlandkultursenter/"><img style="width: 29px; margin-right: 8px;" src="https://dx-cw-static-files.imgix.net/118/instagram_icon.png"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[target="_blank"]:nth-child(2)`
  - **HTML:** `<a style="display: inline" target="_blank" href="https://www.facebook.com/orlandkultursenter/"><img style="width: 29px; margin-right: 8px;" src="https://dx-cw-static-files.imgix.net/118/fb_icon_325x325.png"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### <li> elements must be contained in a <ul> or <ol>

- **Impact:** serious
- **Description:** Ensure <li> elements are used semantically
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 2

#### Affected Elements:

- **Target:** `#\31 581083039666570`
  - **HTML:** `<li id="1581083039666570" class="menu-link with-sub-menu">Kino &nbsp; <i class="arrowParent down"></i></li>`
  - **Failure summary:** Fix any of the following: List item does not have a <ul> or <ol> parent element. Ensure the <li> is a direct child of a <ul> or <ol>, or that the parent has role="list".

- **Target:** `#\31 599646227740499`
  - **HTML:** `<li id="1599646227740499" class="menu-link with-sub-menu">Arrangementer &nbsp; <i class="arrowParent down"></i></li>`
  - **Failure summary:** Fix any of the following: List item does not have a <ul> or <ol> parent element. Ensure the <li> is a direct child of a <ul> or <ol>, or that the parent has role="list".

