# WCAG Violations Report for Ål kommune kultursektor

**Timestamp:** 2026-12-28T12:22:17.167Z
**URL:** [https://aal.kulturhus.no/](https://aal.kulturhus.no/)
**Total Violations:** 7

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
- **Count:** 26

#### Affected Elements:

- **Target:** `.landscape-image-top > .title`
  - **HTML:** `<div class="title">Få nyheitsbrev frå Ål kulturhus</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.83 (foreground color: #84343d, background color: #ca4c4f, font size: 27.0pt (36px), font weight: bold). Expected contrast ratio of 3:1

- **Target:** `.primary-button`
  - **HTML:** `<a type="button" class="primary-button" href="https://yaabi.io/form/web?id=e43befe3-8fe0-4595ae48-4a77&amp;form_id=32&amp;rec_form_id=52" target="">Registrer deg her</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.53 (foreground color: #000000, background color: #84343d, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.LandscapeCard:nth-child(1) > .landscapeCard-links > div:nth-child(1) > a`
  - **HTML:** `<a href="https://checkout.ebillett.no/308/events/34761/purchase?kanal=dxf">Kjøp billettar </a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.65 (foreground color: #ca4c4f, background color: #ede6e4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.LandscapeCard:nth-child(1) > .landscapeCard-links > div:nth-child(2) > a`
  - **HTML:** `<a href="/operalavens-nyttarskonsert-nz95hr"> Les meir </a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.65 (foreground color: #ca4c4f, background color: #ede6e4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.LandscapeCard:nth-child(2) > .landscapeCard-links > div:nth-child(2) > a`
  - **HTML:** `<a href="/opning-av-utstilling-foto-fra-hallingdal-sine-bygdearkiv-lp98qe"> Les meir </a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.65 (foreground color: #ca4c4f, background color: #ede6e4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.LandscapeCard:nth-child(3) > .landscapeCard-links > div:nth-child(1) > a`
  - **HTML:** `<a href="https://checkout.ebillett.no/308/events/34900/purchase?kanal=dxf">Kjøp billettar </a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.65 (foreground color: #ca4c4f, background color: #ede6e4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.landscapeCard-links > div:nth-child(2) > a[href$="the-baltic-sisters-w3pjy2"]`
  - **HTML:** `<a href="/the-baltic-sisters-w3pjy2"> Les meir </a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.65 (foreground color: #ca4c4f, background color: #ede6e4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
  - **HTML:** `<div class="badge ">Norsk Tale</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
  - **HTML:** `<div class="badge ">2D</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
  - **HTML:** `<div class="badge ">Norsk Tekst</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(4)`
  - **HTML:** `<div class="badge ">6 År</div>`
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
  - **HTML:** `<div class="badge ">Original Tale</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
  - **HTML:** `<div class="badge ">2D</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
  - **HTML:** `<div class="badge ">Norsk Tekst</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(1)`
  - **HTML:** `<div class="badge ">Original Tale</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(2)`
  - **HTML:** `<div class="badge ">2D</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(3)`
  - **HTML:** `<div class="badge ">Norsk Tekst</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-lg-5.is-md-7.column > .badge-list > .badge:nth-child(4)`
  - **HTML:** `<div class="badge ">12</div>`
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
  - **HTML:** `<div class="badge ">15</div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.85 (foreground color: #696969, background color: #d8d8d8, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[_blank\"=""]`
  - **HTML:** `<a href="https://www.yaabi.io/form/web?id=e43befe3-8fe0-4595ae48-4a77&amp;form_id=32&amp;rec_form_id=52=" _blank"="" style="text-decoration: none; color: #ffa000;">Meld deg på nyheitsbrevet vårt</a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.04 (foreground color: #ffa000, background color: #84343d, font size: 13.5pt (18px), font weight: bold). Expected contrast ratio of 4.5:1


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
- **Count:** 8

#### Affected Elements:

- **Target:** `a[href=""] > img`
  - **HTML:** `<img src="https://dx-cw-static-files.imgix.net/308/20230417-143731.jpg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.LandscapeCard:nth-child(1) > .landscapeCard-image > a > img`
  - **HTML:** `<img src="https://mff.dx.no/216383.jpeg?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=focalpoint&amp;fp-x=0.562172&amp;fp-y=0.360771&amp;crop=faces,top&amp;auto=compress">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.LandscapeCard:nth-child(2) > .landscapeCard-image > a > img`
  - **HTML:** `<img src="https://mff.dx.no/220768.png?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=faces,top&amp;crop=faces,top&amp;auto=compress">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="the-baltic-sisters-w3pjy2"] > img`
  - **HTML:** `<img src="https://mff.dx.no/218626.jpg?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=focalpoint&amp;fp-x=0.466745&amp;fp-y=0.304729&amp;crop=faces,top&amp;auto=compress">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.QuickLinksCard[href$="gavekort"][target=""] > .icon`
  - **HTML:** `<img class="icon" src="https://cw-static-assets.dxweb.no/icons/present.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="aldersgrenser"] > .icon`
  - **HTML:** `<img class="icon" src="https://dx-cw-static-files.imgix.net/308/c-info.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `a[href$="mobileapp"] > .icon`
  - **HTML:** `<img class="icon" src="https://cw-static-assets.dxweb.no/icons/mobile-button.svg">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `.is-md-4.is-xs-6.is-lg-3:nth-child(4) > .QuickLinksCard[target=""] > .icon`
  - **HTML:** `<img class="icon" src="https://cw-static-assets.dxweb.no/icons/question.svg">`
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
- **Count:** 11

#### Affected Elements:

- **Target:** `.container > .logo[href="/"]`
  - **HTML:** `<a href="/" class="logo"><img src="https://dx-cw-static-files.imgix.net/308/logo.png?fit=clamp&amp;w=350" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[href=""]`
  - **HTML:** `<a href="" target="_blank"> <img src="https://dx-cw-static-files.imgix.net/308/20230417-143731.jpg"> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.LandscapeCard:nth-child(1) > .landscapeCard-image > a`
  - **HTML:** `<a href="/operalavens-nyttarskonsert-nz95hr"><img src="https://mff.dx.no/216383.jpeg?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=focalpoint&amp;fp-x=0.562172&amp;fp-y=0.360771&amp;crop=faces,top&amp;auto=compress"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.LandscapeCard:nth-child(2) > .landscapeCard-image > a`
  - **HTML:** `<a href="/opning-av-utstilling-foto-fra-hallingdal-sine-bygdearkiv-lp98qe"><img src="https://mff.dx.no/220768.png?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=faces,top&amp;crop=faces,top&amp;auto=compress"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.landscapeCard-image > a[href$="the-baltic-sisters-w3pjy2"]`
  - **HTML:** `<a href="/the-baltic-sisters-w3pjy2"><img src="https://mff.dx.no/218626.jpg?w=370&amp;h=250&amp;fit=crop&amp;fit=crop&amp;crop=focalpoint&amp;fp-x=0.466745&amp;fp-y=0.304729&amp;crop=faces,top&amp;auto=compress"></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.event-row:nth-child(1) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
  - **HTML:** `<a href="/viqueens-DXM20250991?cw-movie-info-from=2026-12-28"><img src="https://mff.dx.no/219482.jpg?w=180&amp;h=320&amp;fit=crop&amp;auto=compress" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.event-row:nth-child(2) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
  - **HTML:** `<a href="/julenissens-verksted-DXM20250903?cw-movie-info-from=2026-12-28"><img src="https://mff.dx.no/217395.jpg?w=180&amp;h=320&amp;fit=crop&amp;auto=compress" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.event-row:nth-child(3) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
  - **HTML:** `<a href="/jumanji-open-world-DXM20241011?cw-movie-info-from=2026-12-28"><img src="https://mff.dx.no/215238.png?w=180&amp;h=320&amp;fit=crop&amp;auto=compress" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.event-row:nth-child(4) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
  - **HTML:** `<a href="/wicker-DXM20260187?cw-movie-info-from=2026-12-28"><img src="https://mff.dx.no/217491.jpg?w=180&amp;h=320&amp;fit=crop&amp;auto=compress" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.event-row:nth-child(5) > .event-item > .is-hidden-mobile.event.row > .is-md-2.is-lg-1.column > a`
  - **HTML:** `<a href="/violent-night-2-DXM20260372?cw-movie-info-from=2026-12-28"><img src="https://mff.dx.no/211589.jpg?w=180&amp;h=320&amp;fit=crop&amp;auto=compress" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.is-vertical-mobile.is-lg-3.column > .logo[href="/"]`
  - **HTML:** `<a class="logo" href="/"><img src="https://dx-cw-static-files.imgix.net/308/logo.png" alt=""></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### <li> elements must be contained in a <ul> or <ol>

- **Impact:** serious
- **Description:** Ensure <li> elements are used semantically
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright
- **Tags:** cat.structure, wcag2a, wcag131, EN-301-549, EN-9.1.3.1, RGAAv4, RGAA-9.3.1
- **Count:** 4

#### Affected Elements:

- **Target:** `#\31 567601692453903`
  - **HTML:** `<li id="1567601692453903" class="menu-link with-sub-menu">Kinoprogram &nbsp; <i class="arrowParent down"></i></li>`
  - **Failure summary:** Fix any of the following: List item does not have a <ul> or <ol> parent element. Ensure the <li> is a direct child of a <ul> or <ol>, or that the parent has role="list".

- **Target:** `#\31 738057479992471`
  - **HTML:** `<li id="1738057479992471" class="menu-link with-sub-menu">Museum/galleri &nbsp; <i class="arrowParent down"></i></li>`
  - **Failure summary:** Fix any of the following: List item does not have a <ul> or <ol> parent element. Ensure the <li> is a direct child of a <ul> or <ol>, or that the parent has role="list".

- **Target:** `#\31 560429263447828`
  - **HTML:** `<li id="1560429263447828" class="menu-link with-sub-menu">Om Ål kulturhus &nbsp; <i class="arrowParent down"></i></li>`
  - **Failure summary:** Fix any of the following: List item does not have a <ul> or <ol> parent element. Ensure the <li> is a direct child of a <ul> or <ol>, or that the parent has role="list".

- **Target:** `#\31 567600840067104`
  - **HTML:** `<li id="1567600840067104" class="menu-link with-sub-menu">Billettinformasjon &nbsp; <i class="arrowParent down"></i></li>`
  - **Failure summary:** Fix any of the following: List item does not have a <ul> or <ol> parent element. Ensure the <li> is a direct child of a <ul> or <ol>, or that the parent has role="list".

