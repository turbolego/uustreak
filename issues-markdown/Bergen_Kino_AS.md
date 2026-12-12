# WCAG Violations Report for Bergen Kino AS

**Timestamp:** 2026-12-12T16:34:42.972Z
**URL:** [https://www.bergenkino.no/](https://www.bergenkino.no/)
**Total Violations:** 9

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 258

#### Affected Elements:

- **Target:** `.cookies-prompt__description`
  - **HTML:** `<p class="cookies-prompt__description cookies-prompt__text cookies-prompt__details-description-text mb-2">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.18 (foreground color: #7a7c7f, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.text-dark-primary`
  - **HTML:** `<a href="/vilkar" target="_blank" class="text-dark-primary label-link"> Les mer </a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.26 (foreground color: #6792bd, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1d61f080c97048ae9a83d2093f7b280c_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 55 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104769"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:33</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104770"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:53</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd9e32512dc0b4b658fae09027ee0ef7f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino LUX1 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd9e32512dc0b4b658fae09027ee0ef7f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 14:30 <span class="program__showtime-endtime">-<wbr>17:23</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd9e32512dc0b4b658fae09027ee0ef7f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:23</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd9e32512dc0b4b658fae09027ee0ef7f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd9e32512dc0b4b658fae09027ee0ef7f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104465"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:23</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP2 D-BOX </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 10:45 <span class="program__showtime-endtime">-<wbr>13:38</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:38</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP2 D-BOX </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 14:00 <span class="program__showtime-endtime">-<wbr>16:53</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>16:53</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP2 D-BOX </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 17:30 <span class="program__showtime-endtime">-<wbr>20:23</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:23</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104780"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:43</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb7f3ee222d7e4614834399b12e771573_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.7 fra 17 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP4 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:00 <span class="program__showtime-endtime">-<wbr>12:30</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>12:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP1 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:30 <span class="program__showtime-endtime">-<wbr>13:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino LUX2 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 12:30 <span class="program__showtime-endtime">-<wbr>14:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(4) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino LUX3 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(4) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 13:00 <span class="program__showtime-endtime">-<wbr>14:30</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(4) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(4) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(4) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(5) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP1 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(5) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 13:30 <span class="program__showtime-endtime">-<wbr>15:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(5) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>15:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(5) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(5) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(6) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino LUX2 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(6) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 14:30 <span class="program__showtime-endtime">-<wbr>16:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(6) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>16:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(6) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(6) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(7) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP5 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(7) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:00 <span class="program__showtime-endtime">-<wbr>16:30</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(7) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>16:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(7) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(7) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(8) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP1 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(8) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:30 <span class="program__showtime-endtime">-<wbr>17:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(8) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(8) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(8) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(9) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP12 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(9) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 16:00 <span class="program__showtime-endtime">-<wbr>17:30</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(9) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(9) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(9) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(10) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino LUX2 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(10) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 17:30 <span class="program__showtime-endtime">-<wbr>19:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(10) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>19:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(10) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.showtime-wrap.expired-showtimed:nth-child(10) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104868"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>19:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objad5a4c04125a4d4e96c5beee656f5793_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 21 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104466"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:10</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107076"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:40</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104467"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:55</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb10e9e6594004d48841004f260524df1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP3 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb10e9e6594004d48841004f260524df1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 14:30 <span class="program__showtime-endtime">-<wbr>16:40</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb10e9e6594004d48841004f260524df1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>16:40</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb10e9e6594004d48841004f260524df1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb10e9e6594004d48841004f260524df1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb56a62d09421493bb900792ac35349ab_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.6 fra 70 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP9 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:45 <span class="program__showtime-endtime">-<wbr>13:45</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP8 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:00 <span class="program__showtime-endtime">-<wbr>17:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP9 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 17:30 <span class="program__showtime-endtime">-<wbr>19:30</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>19:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104897"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objdee49d3161d247c4b2632dc005b107d5_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.5 fra 1 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7cb8b0611c36402a9c2cf40fd21a7570 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino LUX5 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7cb8b0611c36402a9c2cf40fd21a7570 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:30 <span class="program__showtime-endtime">-<wbr>17:35</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7cb8b0611c36402a9c2cf40fd21a7570 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:35</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7cb8b0611c36402a9c2cf40fd21a7570 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7cb8b0611c36402a9c2cf40fd21a7570 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104460"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:05</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104461"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:35</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj334a7d0073924bbb9d58643724b01f50_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.4 fra 8 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104801"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:26</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104802"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:11</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb9a1528187a54c4dbbdc0c71b188848e_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.5 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj549c8fe9d5b842428b0a733da26a1afc > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino LUX3 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj549c8fe9d5b842428b0a733da26a1afc > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:00 <span class="program__showtime-endtime">-<wbr>17:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj549c8fe9d5b842428b0a733da26a1afc > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj549c8fe9d5b842428b0a733da26a1afc > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj549c8fe9d5b842428b0a733da26a1afc > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104462"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104463"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj41643364519b466b9c9ec8a9a88865be_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 6 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104902"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:21</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104903"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:51</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj79b5c1b46b7342efa3d6f527eab05674_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.4 fra 12 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP7 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:00 <span class="program__showtime-endtime">-<wbr>14:09</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:09</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP7 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 14:40 <span class="program__showtime-endtime">-<wbr>17:49</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:49</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP5 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 17:00 <span class="program__showtime-endtime">-<wbr>20:09</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:09</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104832"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:54</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd02534fb95434a6b9fe980b6af92a6e9_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.4 fra 4 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd1f8d0f347a040caa7d78b83bf56fb87 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP10 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd1f8d0f347a040caa7d78b83bf56fb87 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:15 <span class="program__showtime-endtime">-<wbr>17:05</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd1f8d0f347a040caa7d78b83bf56fb87 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:05</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd1f8d0f347a040caa7d78b83bf56fb87 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd1f8d0f347a040caa7d78b83bf56fb87 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104879"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:05</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104880"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:20</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obje8266ae653a74359b5f47522521def00_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 51 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP8 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:45 <span class="program__showtime-endtime">-<wbr>14:35</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:35</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP9 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 14:15 <span class="program__showtime-endtime">-<wbr>17:05</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:05</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP8 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 17:30 <span class="program__showtime-endtime">-<wbr>20:20</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:20</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104901"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:50</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1ac80f8eaa574d49a888240a69a08ed3_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 6 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino LUX4 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 12:30 <span class="program__showtime-endtime">-<wbr>14:34</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:34</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino LUX5 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 13:00 <span class="program__showtime-endtime">-<wbr>15:04</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>15:04</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino LUX4 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:00 <span class="program__showtime-endtime">-<wbr>17:04</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:04</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP6 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 10:30 <span class="program__showtime-endtime">-<wbr>12:34</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>12:34</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj29b8470bc6b047469d2b79b54e4f960e_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.8 fra 5 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP11 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 10:45 <span class="program__showtime-endtime">-<wbr>12:26</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>12:26</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP11 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 13:00 <span class="program__showtime-endtime">-<wbr>14:41</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:41</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP11 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:15 <span class="program__showtime-endtime">-<wbr>16:56</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>16:56</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(4) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP11 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(4) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 17:30 <span class="program__showtime-endtime">-<wbr>19:11</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(4) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>19:11</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(4) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(4) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104906"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj31cf8a0e67f6446aa0b8c4876d0855e6_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 6 fra 1 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104816"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:40</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104817"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:25</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3105410"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:22</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP10 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 10:45 <span class="program__showtime-endtime">-<wbr>12:26</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>12:26</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> utekstet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP10 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 13:00 <span class="program__showtime-endtime">-<wbr>14:41</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:41</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> utekstet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP4 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:00 <span class="program__showtime-endtime">-<wbr>16:41</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>16:41</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfb441a19311e413f84a978b52b485701 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> utekstet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104905"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:27</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6994cef40a2b4d95865128a455e88802_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5 fra 55 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104869"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>21:49</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP5 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 10:30 <span class="program__showtime-endtime">-<wbr>12:32</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>12:32</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(1) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> utekstet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP6 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 13:00 <span class="program__showtime-endtime">-<wbr>15:02</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>15:02</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(2) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> utekstet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP6 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:30 <span class="program__showtime-endtime">-<wbr>17:32</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:32</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed:nth-child(3) > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> utekstet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj825c79c14f944c1d8d38c1e1f25a9bf5 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP12 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj825c79c14f944c1d8d38c1e1f25a9bf5 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 13:15 <span class="program__showtime-endtime">-<wbr>15:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj825c79c14f944c1d8d38c1e1f25a9bf5 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>15:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj825c79c14f944c1d8d38c1e1f25a9bf5 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj825c79c14f944c1d8d38c1e1f25a9bf5 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .showtime-wrap.expired-showtimed > .showtime_card.p-2.bg-gray-100 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.px-1.program__showtime-notes:nth-child(3)`
  - **HTML:** `<span class="program__showtime-notes px-1 " style="color:#014a91; font-weight:bold; font-style:normal; font-size:12px; text-transform:capitalize; ">førpremiere</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `.px-1.program__showtime-notes:nth-child(4)`
  - **HTML:** `<span class="program__showtime-notes px-1 " style=" text-transform:capitalize; ">live-sending fra rød løper i oslo kl. 13:30, filmstart kl. 14:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.top-list_subtitle`
  - **HTML:** `<div class="top-list_subtitle pt-0 pb-0">Uke av <span class="text-capitalize">desember 05 - 12</span></div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.23 (foreground color: #7b7b7b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.text-capitalize`
  - **HTML:** `<span class="text-capitalize">desember 05 - 12</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.23 (foreground color: #7b7b7b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 5

#### Affected Elements:

- **Target:** `#obj334a7d0073924bbb9d58643724b01f50_showtimes > .my-3 > .kinoclub > .justify-content-between.w-100.d-flex > .kinoclubb__logo`
  - **HTML:** `<img src="https://images.filmgrail.com/KK2023_Logo_ToLinjer_hvit.svg?width=1200&amp;optimizer=image" class="kinoclubb__logo">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `#obje8266ae653a74359b5f47522521def00_showtimes > .my-3 > .kinoclub > .justify-content-between.w-100.d-flex > .kinoclubb__logo`
  - **HTML:** `<img src="https://images.filmgrail.com/KK2023_Logo_ToLinjer_hvit.svg?width=1200&amp;optimizer=image" class="kinoclubb__logo">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `div:nth-child(1) > .footer__download_btn[rel="noopener noreferrer"][target="_blank"] > .footer__download_img`
  - **HTML:** `<img class="footer__download_img" src="https://images.filmgrail.com/app_store.png?optimizer=image&amp;width=1200&amp;fit=max">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `div:nth-child(2) > .footer__download_btn[rel="noopener noreferrer"][target="_blank"] > .footer__download_img`
  - **HTML:** `<img class="footer__download_img" src="https://images.filmgrail.com/google_play.png?optimizer=image&amp;width=1200&amp;fit=max">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `#\#ticket_icon_id`
  - **HTML:** `<img class="quick-buy-ticket-icon m-2" id="#ticket_icon_id" src="https://images.filmgrail.com/buttonIcon.png?optimizer=image&amp;width=1200">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …


### Document should have one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has a main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Document does not have a main landmark


### Links must be distinguishable without relying on color

- **Impact:** serious
- **Description:** Ensure links are distinguished from surrounding text in a way that does not rely on color
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright
- **Tags:** cat.color, wcag2a, wcag141, TTv5, TT13.a, EN-301-549, EN-9.1.4.1, RGAAv4, RGAA-10.6.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.text-dark-primary`
  - **HTML:** `<a href="/vilkar" target="_blank" class="text-dark-primary label-link"> Les mer </a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 1.28:1 with the surrounding text. (Minimum contrast is 3:1, link text: #6792bd, surrounding text: #7a7c7f) The link has no styling (such as underline) to distinguish it …


### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 24

#### Affected Elements:

- **Target:** `div[aria-label="1 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/you-can-see-everything/3108"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/you-can-see-everything/3108" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="2 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer.position-absolute`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/bukkene-bruse-drar-til-syden/2615" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="3 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/viqueens/2937"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/viqueens/2937" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="4 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/jumanji-open-world/2639"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/jumanji-open-world/2639" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="5 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/angry-birds-3/2935"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/angry-birds-3/2935" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="6 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/julenissens-verksted/2616"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/julenissens-verksted/2616" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-prev > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/hexe-det-magiske-riket/2929"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/hexe-det-magiske-riket/2929" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-active > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/focker-in-law/2641"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/focker-in-law/2641" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-next > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer.position-absolute`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/the-hunger-games-sunrise-on-the-reaping/2642" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="10 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/violent-night-2/2891"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/violent-night-2/2891" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.head-carousel__interactive-zone.cursor-pointer[href="/f/ebenezer/2890"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/ebenezer/2890" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.head-carousel__interactive-zone.cursor-pointer[href="/f/katten-med-hatten/2640"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/katten-med-hatten/2640" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="13 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/you-can-see-everything/3108"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/you-can-see-everything/3108" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="14 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer.position-absolute`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/bukkene-bruse-drar-til-syden/2615" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="15 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/viqueens/2937"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/viqueens/2937" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="16 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/jumanji-open-world/2639"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/jumanji-open-world/2639" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="17 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/angry-birds-3/2935"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/angry-birds-3/2935" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="18 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/julenissens-verksted/2616"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/julenissens-verksted/2616" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-duplicate-prev > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/hexe-det-magiske-riket/2929"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/hexe-det-magiske-riket/2929" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-duplicate-active > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/focker-in-law/2641"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/focker-in-law/2641" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-duplicate-next > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer.position-absolute`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/the-hunger-games-sunrise-on-the-reaping/2642" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="22 / 22"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/violent-night-2/2891"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/violent-night-2/2891" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div:nth-child(1) > .footer__download_btn[rel="noopener noreferrer"][target="_blank"]`
  - **HTML:** `<a href="https://apps.apple.com/us/app/bergen-kino/id1140482736" target="_blank" rel="noopener noreferrer" class="footer__download_btn "> <img class="footer__download_img" src="https://images.filmgrail.com/app_store.png?optimizer=image&amp…`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div:nth-child(2) > .footer__download_btn[rel="noopener noreferrer"][target="_blank"]`
  - **HTML:** `<a href="https://play.google.com/store/apps/details?id=com.Filmgrail.android.bergen_dev&hl=en" target="_blank" rel="noopener noreferrer" class="footer__download_btn">`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### Zooming and scaling must not be disabled

- **Impact:** moderate
- **Description:** Ensure <meta name="viewport"> does not disable text scaling and zooming
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright
- **Tags:** cat.sensory-and-visual-cues, wcag2aa, wcag144, EN-301-549, EN-9.1.4.4, ACT, RGAAv4, RGAA-10.4.2
- **Count:** 2

#### Affected Elements:

- **Target:** `meta[name="viewport"]:nth-child(7)`
  - **HTML:** `<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, shrink-to-fit=no">`
  - **Failure summary:** Fix any of the following: maximum-scale=1.0 on <meta> tag disables zooming on mobile devices

- **Target:** `meta[name="viewport"]:nth-child(34)`
  - **HTML:** `<meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0">`
  - **Failure summary:** Fix any of the following: maximum-scale=1.0 on <meta> tag disables zooming on mobile devices


### Page should contain a level-one heading

- **Impact:** moderate
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `html`
  - **HTML:** `<html lang="no">`
  - **Failure summary:** Fix all of the following: Page must have a level-one heading


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 142

#### Affected Elements:

- **Target:** `.cookies-prompt__main-block`
  - **HTML:** `<div class="cookies-prompt__main-block">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.cookies-prompt__actions-wrap`
  - **HTML:** `<div class="d-flex cookies-prompt__actions-wrap"><div class="cookies-prompt__actions-btn cookies-prompt__actions-btn_danger btn btn-primary rounded-10"> Tillat alle </div> <div class="cookies-prompt__actions-btn btn-secondary btn rounded-1…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.header-transparent`
  - **HTML:** `<div class="header-transparent d-flex justify-content-center">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#swiper-wrapper-f787b4fc8587d22f`
  - **HTML:** `<div class="swiper-wrapper" id="swiper-wrapper-f787b4fc8587d22f" aria-live="off" style="transition-duration: 0ms; transform: translate3d(-9058px, 0px, 0px);">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.obj79f022a962e4411e8a428a77a1a1d321 > section > .flex-row.font-weight-semi-bold.mb-4`
  - **HTML:** `<div class=" font-weight-semi-bold mb-4 d-flex justify-content-between align-items-center flex-row ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card_item__link[href="/f/viqueens/2937"][data-target-partial="true"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">ViQueens</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card_item__link[href="/f/viqueens/2937"][data-target-partial="true"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">Velkommen til verdenspremiere og LIVE-stream fra rød løper i Oslo med Tale &amp; Trygve lørdag 12. desember kl. 13:30. Se stjernene, hør intervjuene og få Hollywood-stemning før filmvisning!</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/avengers-doomsday/2933"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">Avengers: Doomsday</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/avengers-doomsday/2933"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">I Avengers: Doomsday fra Marvel Studios må helter fra tre ulike universer samles for å stå opp mot en eksistensiell trussel ulikt noe annet.</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/dune-part-three/2934"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">Dune: Part Three</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/dune-part-three/2934"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">Alt har ledet til dette øyeblikket.</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(4) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">Jul på Bergen Kino: Her er filmfavorittene!</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(4) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">Finn årets beste filmer for store og små – perfekt for julestemning, familiekvelder og kinomagi i vintermørket. </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(5) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">Bukkene Bruse drar til Syden</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(5) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">De tre Bukkene Bruse bytter ut vafler på sætra med grisefest i Syden i denne helsprø animasjonsfilmen. Storebror, Mellombror og Lillebror Bruse rømmer fra Trollet og sommerregnet for å dra på verdens .…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(6) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">NYHET! Dolby Vision + Atmos i KP1</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(6) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">Bergen Kino først i Norge og Norden med Dolby Vision+Atmos i premium kinosal. Slik har du aldri opplevd bilde og lyd før!</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj75a0ae234db94d84903ce96dd2c039f1_adform`
  - **HTML:** `<div id="obj75a0ae234db94d84903ce96dd2c039f1_adform" class="w-100 mb-2 text-center py-3 adform " style="overflow: hidden; min-height: 332px; background-color: rgb(244, 244, 244); border-radius: 8px;"><span class="adform-text">reklame</span…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.py-4.container > section > .flex-row.font-weight-semi-bold.mb-4`
  - **HTML:** `<div class=" font-weight-semi-bold mb-4 d-flex justify-content-between align-items-center flex-row "> <div class="align-items-center block_title_header d-flex w-100 pb-0"> Kinoprogram </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj82ff7bcee2134eafb4e115c859f8c6af_dates`
  - **HTML:** `<select class="btn filter-dropdown rounded undefined" id="obj82ff7bcee2134eafb4e115c859f8c6af_dates">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj82ff7bcee2134eafb4e115c859f8c6af_sortOptions`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="obj82ff7bcee2134eafb4e115c859f8c6af_sortOptions">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj82ff7bcee2134eafb4e115c859f8c6af_screens`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="obj82ff7bcee2134eafb4e115c859f8c6af_screens">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj75a258ff795f411bbff5fcd2b8e0f3f5`
  - **HTML:** `<div id="obj75a258ff795f411bbff5fcd2b8e0f3f5" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj1d61f080c97048ae9a83d2093f7b280c_showtimes > .movie-title.font-weight-semi-bold.h5`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/the-hunger-games-sunrise-on-the-reaping/2642" data-target-partial="true">The Hunger Games: Sunrise on the Reaping</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj1d61f080c97048ae9a83d2093f7b280c_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 55 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj1d61f080c97048ae9a83d2093f7b280c_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 2t 38m | USA | eventyr, action</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd9e32512dc0b4b658fae09027ee0ef7f`
  - **HTML:** `<div id="objd9e32512dc0b4b658fae09027ee0ef7f" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objef8d371e259d409383578d11222458bd`
  - **HTML:** `<div id="objef8d371e259d409383578d11222458bd" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/julenissens-verksted/2616"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/julenissens-verksted/2616" data-target-partial="true">Julenissens verksted</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb7f3ee222d7e4614834399b12e771573_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.7 fra 17 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb7f3ee222d7e4614834399b12e771573_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 1t 13m | Norge | familiefilm, barnefilm, animasjon</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj9175ef23a5a64ee2b59f79a99cf7693f`
  - **HTML:** `<div id="obj9175ef23a5a64ee2b59f79a99cf7693f" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd3ff3f82b4b44069bf2bc68fd2caf512`
  - **HTML:** `<div id="objd3ff3f82b4b44069bf2bc68fd2caf512" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/ebenezer/2890"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/ebenezer/2890" data-target-partial="true">Ebenezer</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objad5a4c04125a4d4e96c5beee656f5793_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 21 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objad5a4c04125a4d4e96c5beee656f5793_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 1t 55m | USA | sort komedie, fantasy, drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb10e9e6594004d48841004f260524df1`
  - **HTML:** `<div id="objb10e9e6594004d48841004f260524df1" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj5a70e1f56b224e1fa2e820c66870ab31_adform`
  - **HTML:** `<div id="obj5a70e1f56b224e1fa2e820c66870ab31_adform" class="w-100 mb-2 text-center py-3 adform mt-5 mb-4" style="overflow: hidden; min-height: 332px; background-color: rgb(244, 244, 244); border-radius: 8px;"><span class="adform-text">rekl…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj06cdc5fa3bac489d865e098f8b18dbab`
  - **HTML:** `<div id="obj06cdc5fa3bac489d865e098f8b18dbab" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/pensjonskuppet/2645"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/pensjonskuppet/2645" data-target-partial="true">Pensjonskuppet</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb56a62d09421493bb900792ac35349ab_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.6 fra 70 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb56a62d09421493bb900792ac35349ab_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">9 år | 1t 50m | Norge | komedie, action</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objcac2fb7477a9496fbbee66a904cdeed1`
  - **HTML:** `<div id="objcac2fb7477a9496fbbee66a904cdeed1" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj89e656cc34af453390137f7086da2630`
  - **HTML:** `<div id="obj89e656cc34af453390137f7086da2630" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/violent-night-2/2891"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/violent-night-2/2891" data-target-partial="true">Violent Night 2</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objdee49d3161d247c4b2632dc005b107d5_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.5 fra 1 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objdee49d3161d247c4b2632dc005b107d5_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">15 år | 1t 50m | USA | komedie, action</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj7cb8b0611c36402a9c2cf40fd21a7570`
  - **HTML:** `<div id="obj7cb8b0611c36402a9c2cf40fd21a7570" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj9e6b1cbb1ace494a96a6b012bc1f3948`
  - **HTML:** `<div id="obj9e6b1cbb1ace494a96a6b012bc1f3948" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/wild-horse-nine/2889"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/wild-horse-nine/2889" data-target-partial="true">Wild Horse Nine</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj334a7d0073924bbb9d58643724b01f50_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.4 fra 8 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj334a7d0073924bbb9d58643724b01f50_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">15 år | 1t 56m | USA | sort komedie, drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj334a7d0073924bbb9d58643724b01f50_showtimes > .my-3 > .kinoclub`
  - **HTML:** `<div class="kinoclub">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj2d3c7335335c4ae88394c615f2f19002`
  - **HTML:** `<div id="obj2d3c7335335c4ae88394c615f2f19002" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj1c85f0be1a6f47198fd2cfa270deeb96`
  - **HTML:** `<div id="obj1c85f0be1a6f47198fd2cfa270deeb96" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/focker-in-law/2641"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/focker-in-law/2641" data-target-partial="true">Focker In-Law</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb9a1528187a54c4dbbdc0c71b188848e_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.5 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb9a1528187a54c4dbbdc0c71b188848e_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 1t 45m | USA | komedie</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj549c8fe9d5b842428b0a733da26a1afc`
  - **HTML:** `<div id="obj549c8fe9d5b842428b0a733da26a1afc" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[onclick="goTo('/f/bitter-jul/2885')"] > img[alt="poster"][loading="lazy"]`
  - **HTML:** `<img loading="lazy" src="https://images.filmgrail.com/mediaserver/movies/bitter-jul-9209/poster/1794126607414?optimizer=image&amp;height=378&amp;width=241&amp;aspect_ratio=1:1.5684647302904564" class="w-100" alt="poster">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/bitter-jul/2885"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/bitter-jul/2885" data-target-partial="true">Bitter jul</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj41643364519b466b9c9ec8a9a88865be_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 6 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj41643364519b466b9c9ec8a9a88865be_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 1t 51m | Spania | drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj269dbb4f46644aa996caa0058f4b2ceb`
  - **HTML:** `<div id="obj269dbb4f46644aa996caa0058f4b2ceb" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj87b6d4fd2eb2406d985706c192054ce2`
  - **HTML:** `<div id="obj87b6d4fd2eb2406d985706c192054ce2" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/you-can-see-everything/3108"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/you-can-see-everything/3108" data-target-partial="true">You Can See Everything</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj79b5c1b46b7342efa3d6f527eab05674_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.4 fra 12 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj79b5c1b46b7342efa3d6f527eab05674_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 2t 54m | USA | dokumentar, biografi</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj910d2408f86540d0a19d345d54c36d5b`
  - **HTML:** `<div id="obj910d2408f86540d0a19d345d54c36d5b" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj70e4cfc50f114533a9e03ca4715ee8c2`
  - **HTML:** `<div id="obj70e4cfc50f114533a9e03ca4715ee8c2" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/velkommen-til-familien/3110"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/velkommen-til-familien/3110" data-target-partial="true">Velkommen til familien</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd02534fb95434a6b9fe980b6af92a6e9_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.4 fra 4 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd02534fb95434a6b9fe980b6af92a6e9_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">9 år | 1t 37m | Norge | komedie, drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd1f8d0f347a040caa7d78b83bf56fb87`
  - **HTML:** `<div id="objd1f8d0f347a040caa7d78b83bf56fb87" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obje301dd49b172407688b09841f0b4ffd1`
  - **HTML:** `<div id="obje301dd49b172407688b09841f0b4ffd1" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/markens-grode/2860"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/markens-grode/2860" data-target-partial="true">Markens grøde</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obje8266ae653a74359b5f47522521def00_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 51 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obje8266ae653a74359b5f47522521def00_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 2t 35m | Norge | drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obje8266ae653a74359b5f47522521def00_showtimes > .my-3 > .kinoclub`
  - **HTML:** `<div class="kinoclub">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj4316335e5f2f4416a5dd3bc3437a2cf1`
  - **HTML:** `<div id="obj4316335e5f2f4416a5dd3bc3437a2cf1" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj1027aa8a95c54d778a4349b66df5b724`
  - **HTML:** `<div id="obj1027aa8a95c54d778a4349b66df5b724" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/hexe-det-magiske-riket/2929"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/hexe-det-magiske-riket/2929" data-target-partial="true">Hexe: det magiske riket</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj1ac80f8eaa574d49a888240a69a08ed3_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 6 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj1ac80f8eaa574d49a888240a69a08ed3_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">6 år | 1t 49m | USA | familiefilm, eventyr, animasjon</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj1baf7b5584fb4136880e97657070be4f`
  - **HTML:** `<div id="obj1baf7b5584fb4136880e97657070be4f" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj14b2f2bb36f3439f8a60cba729afdced`
  - **HTML:** `<div id="obj14b2f2bb36f3439f8a60cba729afdced" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/mysteriepakken/2863"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/mysteriepakken/2863" data-target-partial="true">Mysteriepakken</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj29b8470bc6b047469d2b79b54e4f960e_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.8 fra 5 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj29b8470bc6b047469d2b79b54e4f960e_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 1t 26m | Norge | familiefilm</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj8abb5d2f91f44706b212dd69ef23ae38`
  - **HTML:** `<div id="obj8abb5d2f91f44706b212dd69ef23ae38" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj51f49b9905aa468d8f5457a1ca225b46`
  - **HTML:** `<div id="obj51f49b9905aa468d8f5457a1ca225b46" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/the-holiday-2006/718"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/the-holiday-2006/718" data-target-partial="true">The Holiday (2006)</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj0cd404d1b9274ea6af9cf330f93371b0_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">9 år | 2t 15m | USA | romantikk, komedie</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj7ce6f17e9cf146e28ebd809ce642fdc8`
  - **HTML:** `<div id="obj7ce6f17e9cf146e28ebd809ce642fdc8" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj85a93840b8f34b14a94e61cc12ca90d5`
  - **HTML:** `<div id="obj85a93840b8f34b14a94e61cc12ca90d5" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/paper-tiger/3120"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/paper-tiger/3120" data-target-partial="true">Paper Tiger</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj31cf8a0e67f6446aa0b8c4876d0855e6_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 6 fra 1 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj31cf8a0e67f6446aa0b8c4876d0855e6_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 1t 55m | USA </p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj35c81807ab6841d0b9f3db1791772ab9`
  - **HTML:** `<div id="obj35c81807ab6841d0b9f3db1791772ab9" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj901aefa8df8b412ebeef5340a9d0f087`
  - **HTML:** `<div id="obj901aefa8df8b412ebeef5340a9d0f087" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/the-fix/3121"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/the-fix/3121" data-target-partial="true">The Fix</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objeb094d57be05403eb49b583a6acb3b4b_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">15 år | 2t 22m | USA | thriller, action</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj0786b8a4facb490ea83f52a18aa292e8`
  - **HTML:** `<div id="obj0786b8a4facb490ea83f52a18aa292e8" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj0dfa6c360de04b7d8407370e9841f566`
  - **HTML:** `<div id="obj0dfa6c360de04b7d8407370e9841f566" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objcfa1ad0366384a2787b12327fc984042_showtimes > .movie-title.font-weight-semi-bold.h5`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/asterix-kongeriket-nubia/2931" data-target-partial="true">Asterix: Kongeriket Nubia</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objcfa1ad0366384a2787b12327fc984042_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 1t 26m | Frankrike | familiefilm, animasjon</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objfb441a19311e413f84a978b52b485701`
  - **HTML:** `<div id="objfb441a19311e413f84a978b52b485701" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[onclick="goTo('/f/love-actually/3118')"] > img[alt="poster"][loading="lazy"]`
  - **HTML:** `<img loading="lazy" src="https://images.filmgrail.com/1794827214668-16x9-copy.jpg?optimizer=image&amp;height=378&amp;width=241&amp;aspect_ratio=1:1.5684647302904564" class="w-100" alt="poster">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/love-actually/3118"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/love-actually/3118" data-target-partial="true">Love Actually</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj6e352aa08eee4c88b2e4ffda2b888052_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Ikke sensurert | 2t 14m | USA | romantikk</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objee9e57d33b694ab7903f7d52d6247522`
  - **HTML:** `<div id="objee9e57d33b694ab7903f7d52d6247522" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd8a5afc6cfc046d5abc8df46db276910`
  - **HTML:** `<div id="objd8a5afc6cfc046d5abc8df46db276910" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/resident-evil/2881"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/resident-evil/2881" data-target-partial="true">Resident Evil</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj6994cef40a2b4d95865128a455e88802_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5 fra 55 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj6994cef40a2b4d95865128a455e88802_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">15 år | 1t 33m | USA | sci-fi, horror</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj990fcc5848aa46b1b15f8ae8f1f0be06`
  - **HTML:** `<div id="obj990fcc5848aa46b1b15f8ae8f1f0be06" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj1a1bf3500b614adabb2281baa427c72a`
  - **HTML:** `<div id="obj1a1bf3500b614adabb2281baa427c72a" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/katten-med-hatten/2640"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/katten-med-hatten/2640" data-target-partial="true">Katten med hatten</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj4eea6a2d6b284e5186ff886e49cb09b3_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">6 år | 1t 47m | USA | komedie, familiefilm, barnefilm, animasjon</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj7144a6ffc47e4e9c8748d1422a629eb6`
  - **HTML:** `<div id="obj7144a6ffc47e4e9c8748d1422a629eb6" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj19bd850962504b5fae1653bbf348df8f`
  - **HTML:** `<div id="obj19bd850962504b5fae1653bbf348df8f" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/viqueens/2937"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/viqueens/2937" data-target-partial="true">ViQueens</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj27b0eee3fbfa41de98982551125c395c_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 1h 30m | Norge | familiefilm</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj825c79c14f944c1d8d38c1e1f25a9bf5`
  - **HTML:** `<div id="obj825c79c14f944c1d8d38c1e1f25a9bf5" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.obj8b60aac284c4473a8e387faa3e519b09 > section > .flex-row.font-weight-semi-bold.mb-4`
  - **HTML:** `<div class=" font-weight-semi-bold mb-4 d-flex justify-content-between align-items-center flex-row "> <div class="align-items-center block_title_header d-flex w-100 pb-0"> Ukentlig toppfilmliste </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.top-list_subtitle`
  - **HTML:** `<div class="top-list_subtitle pt-0 pb-0">Uke av <span class="text-capitalize">desember 05 - 12</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj60bd324ca1c94276bd9e38c52804e2b6 > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obja75b6e974bbd4261baf72be212f6b29e > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj344111eca4514bf7b5c96e653b158906 > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="min-height:initial;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objefe72ab10bcd4317a98aacb470540178 > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj109ceeb1e59e46ab88e90cdb9c4601fe > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj68711e9505f54ebdb75dba3ac6b9cdb6 > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="min-height:initial;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-sm-12.col-md-3:nth-child(1)`
  - **HTML:** `<div class="col-sm-12 col-md-3">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-sm-12.col-md-3:nth-child(2)`
  - **HTML:** `<div class="col-sm-12 col-md-3">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.footer__subtitle.pt-2.mb-2`
  - **HTML:** `<p class="h5 pt-2 mb-2 text-uppercase footer__subtitle"> Følg oss </p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-sm-12.col-md-3:nth-child(3) > div:nth-child(3)`
  - **HTML:** `<div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.footer__download_application`
  - **HTML:** `<div class="footer__download_application mt-4">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.footer__coopyrights`
  - **HTML:** `<div class="footer__coopyrights container pt-4 footer-item text-right"> <span>Utviklet med<span class="ml-1"> <i class="fas fa-heart" aria-hidden="true"> </i> </span>av</span> <a href="https://www.filmgrail.com" class="text-primary400" tar…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#widget_button_id`
  - **HTML:** `<a class="fg-widget-button btn btn-primary d-flex flex-column justify-content-center align-items-center p-2" id="widget_button_id">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.quick-buy-widget__film-filter-dropdown`
  - **HTML:** `<div class="quick-buy-widget__film-filter-dropdown">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.quick-buy-widget__date`
  - **HTML:** `<div class="quick-buy-widget__date"><div class="quick-buy-widget__loading"><select id="date_picker" disabled="disabled" class="date-filter-dropdown filter-dropdown filter-dropdown-quick-buy-widget btn rounded bg-primary font-weight-bold"><…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.quick-buy-widget__showtime`
  - **HTML:** `<div class="quick-buy-widget__showtime">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks


### Select element must have an accessible name

- **Impact:** critical
- **Description:** Ensure select element has an accessible name
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/select-name?application=playwright
- **Tags:** cat.forms, wcag2a, wcag412, section508, section508.22.n, TTv5, TT5.c, EN-301-549, EN-9.4.1.2, ACT, RGAAv4, RGAA-11.1.1
- **Count:** 6

#### Affected Elements:

- **Target:** `#obj82ff7bcee2134eafb4e115c859f8c6af_dates`
  - **HTML:** `<select class="btn filter-dropdown rounded undefined" id="obj82ff7bcee2134eafb4e115c859f8c6af_dates">`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

- **Target:** `#obj82ff7bcee2134eafb4e115c859f8c6af_sortOptions`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="obj82ff7bcee2134eafb4e115c859f8c6af_sortOptions">`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

- **Target:** `#obj82ff7bcee2134eafb4e115c859f8c6af_screens`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="obj82ff7bcee2134eafb4e115c859f8c6af_screens">`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

- **Target:** `.movie-filter-dropdown`
  - **HTML:** `<select class="movie-filter-dropdown ml-1 filter-dropdown filter-dropdown-quick-buy-widget btn rounded ">`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

- **Target:** `#date_picker`
  - **HTML:** `<select id="date_picker" disabled="disabled" class="date-filter-dropdown filter-dropdown filter-dropdown-quick-buy-widget btn rounded bg-primary font-weight-bold"><option value="">velg dato</option> </select>`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

- **Target:** `#showtime_dropdown`
  - **HTML:** `<select id="showtime_dropdown" disabled="disabled" class="showtime-filter-dropdown filter-dropdown filter-dropdown-quick-buy-widget btn rounded bg-primary font-weight-bold"><option value="">velg visning</option> </select>`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

