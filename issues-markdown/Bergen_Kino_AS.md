# WCAG Violations Report for Bergen Kino AS

**Timestamp:** 2026-12-09T14:20:07.144Z
**URL:** [https://www.bergenkino.no/](https://www.bergenkino.no/)
**Total Violations:** 9

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 173

#### Affected Elements:

- **Target:** `.cookies-prompt__description`
  - **HTML:** `<p class="cookies-prompt__description cookies-prompt__text cookies-prompt__details-description-text mb-2">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.18 (foreground color: #7a7c7f, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.text-dark-primary`
  - **HTML:** `<a href="/vilkar" target="_blank" class="text-dark-primary label-link"> Les mer </a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.26 (foreground color: #6792bd, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd848f4c1e0844338ab7cfc22018c2d99_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.3 fra 52 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj90cb5fa6004046a0bb7719fb80579f71 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP1 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj90cb5fa6004046a0bb7719fb80579f71 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 14:15 <span class="program__showtime-endtime">-<wbr>17:08</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj90cb5fa6004046a0bb7719fb80579f71 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:08</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj90cb5fa6004046a0bb7719fb80579f71 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj90cb5fa6004046a0bb7719fb80579f71 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103377"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:33</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103378"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:53</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj90cb5fa6004046a0bb7719fb80579f71 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP5 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj90cb5fa6004046a0bb7719fb80579f71 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 12:30 <span class="program__showtime-endtime">-<wbr>15:23</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj90cb5fa6004046a0bb7719fb80579f71 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>15:23</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj90cb5fa6004046a0bb7719fb80579f71 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj90cb5fa6004046a0bb7719fb80579f71 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103374"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:33</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103730"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>21:53</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103467"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:23</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104345"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:53</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5f4128f2e7c44bf6b113f8f2542b90e7_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.7 fra 16 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc8919d6cd1ca460caf8a6986c9c4f57f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP5 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc8919d6cd1ca460caf8a6986c9c4f57f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 10:30 <span class="program__showtime-endtime">-<wbr>12:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc8919d6cd1ca460caf8a6986c9c4f57f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>12:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc8919d6cd1ca460caf8a6986c9c4f57f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc8919d6cd1ca460caf8a6986c9c4f57f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc8919d6cd1ca460caf8a6986c9c4f57f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP3 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc8919d6cd1ca460caf8a6986c9c4f57f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:15 <span class="program__showtime-endtime">-<wbr>12:45</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc8919d6cd1ca460caf8a6986c9c4f57f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>12:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc8919d6cd1ca460caf8a6986c9c4f57f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc8919d6cd1ca460caf8a6986c9c4f57f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.expired-showtimed.showtime-wrap:nth-child(3) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP3 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.expired-showtimed.showtime-wrap:nth-child(3) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 13:15 <span class="program__showtime-endtime">-<wbr>14:45</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.expired-showtimed.showtime-wrap:nth-child(3) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.expired-showtimed.showtime-wrap:nth-child(3) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.expired-showtimed.showtime-wrap:nth-child(3) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103368"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103466"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>19:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj892e9b0b83074e7db84bbe2652891d51_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.6 fra 70 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5605bb5e2dcc40debdf18ea1c409d021 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP1 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5605bb5e2dcc40debdf18ea1c409d021 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:45 <span class="program__showtime-endtime">-<wbr>13:50</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5605bb5e2dcc40debdf18ea1c409d021 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:50</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5605bb5e2dcc40debdf18ea1c409d021 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5605bb5e2dcc40debdf18ea1c409d021 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5605bb5e2dcc40debdf18ea1c409d021 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP4 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5605bb5e2dcc40debdf18ea1c409d021 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:00 <span class="program__showtime-endtime">-<wbr>17:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5605bb5e2dcc40debdf18ea1c409d021 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5605bb5e2dcc40debdf18ea1c409d021 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5605bb5e2dcc40debdf18ea1c409d021 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103359"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>19:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103358"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj85f0e5e2ab7f451eab033a65d792d832_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.5 fra 1 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103464"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:05</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104340"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:50</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj25bda1783ab74794a8aadc213e78318a > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP3 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj25bda1783ab74794a8aadc213e78318a > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:15 <span class="program__showtime-endtime">-<wbr>17:20</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj25bda1783ab74794a8aadc213e78318a > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:20</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj25bda1783ab74794a8aadc213e78318a > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj25bda1783ab74794a8aadc213e78318a > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6cc8cd00524a4e7aa8346eab0d3a591b_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 20 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104351"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:25</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc9dca3cf752b428b99a52e7e2ac1898f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP9 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc9dca3cf752b428b99a52e7e2ac1898f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:30 <span class="program__showtime-endtime">-<wbr>13:40</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc9dca3cf752b428b99a52e7e2ac1898f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:40</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc9dca3cf752b428b99a52e7e2ac1898f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc9dca3cf752b428b99a52e7e2ac1898f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103387"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>18:10</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103388"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:10</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj956181e50f2c462fa411a302e3175167_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.5 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103471"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103525"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103741"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj1058637d52854ef2bf319f339dad74bf_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.4 fra 12 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6f44399420e540848a53117f6c525374 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP8 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6f44399420e540848a53117f6c525374 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:30 <span class="program__showtime-endtime">-<wbr>14:39</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6f44399420e540848a53117f6c525374 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:39</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6f44399420e540848a53117f6c525374 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6f44399420e540848a53117f6c525374 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6f44399420e540848a53117f6c525374 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP12 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6f44399420e540848a53117f6c525374 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 13:15 <span class="program__showtime-endtime">-<wbr>16:24</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6f44399420e540848a53117f6c525374 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>16:24</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6f44399420e540848a53117f6c525374 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj6f44399420e540848a53117f6c525374 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103393"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:09</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103913"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:09</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103394"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:54</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obje587c005c2184c2db5535360ee8b61c2_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.4 fra 4 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj777e5393ce6245b994ece061221537cc > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP8 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj777e5393ce6245b994ece061221537cc > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:15 <span class="program__showtime-endtime">-<wbr>17:05</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj777e5393ce6245b994ece061221537cc > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:05</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj777e5393ce6245b994ece061221537cc > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj777e5393ce6245b994ece061221537cc > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103397"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:05</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103396"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>21:50</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj626fe644980144f2843c583059c6998a_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.5 fra 6 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objbcb84420237b46e88210e9da4188321e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP6 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objbcb84420237b46e88210e9da4188321e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:30 <span class="program__showtime-endtime">-<wbr>13:41</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objbcb84420237b46e88210e9da4188321e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:41</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objbcb84420237b46e88210e9da4188321e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objbcb84420237b46e88210e9da4188321e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objbcb84420237b46e88210e9da4188321e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP6 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objbcb84420237b46e88210e9da4188321e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 14:15 <span class="program__showtime-endtime">-<wbr>16:26</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objbcb84420237b46e88210e9da4188321e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>16:26</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objbcb84420237b46e88210e9da4188321e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objbcb84420237b46e88210e9da4188321e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104302"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:26</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103816"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:11</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104304"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:56</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4d4ffaf27c2a44c685875097751d1614_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 51 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb8bde662ae9a4a879238596a725fd5d2 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP10 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb8bde662ae9a4a879238596a725fd5d2 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:45 <span class="program__showtime-endtime">-<wbr>14:35</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb8bde662ae9a4a879238596a725fd5d2 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:35</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb8bde662ae9a4a879238596a725fd5d2 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb8bde662ae9a4a879238596a725fd5d2 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb8bde662ae9a4a879238596a725fd5d2 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP9 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb8bde662ae9a4a879238596a725fd5d2 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 14:15 <span class="program__showtime-endtime">-<wbr>17:05</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb8bde662ae9a4a879238596a725fd5d2 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:05</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb8bde662ae9a4a879238596a725fd5d2 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objb8bde662ae9a4a879238596a725fd5d2 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103362"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:20</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103363"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:50</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objdec97e746b884dad816ee368160871bb_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 6 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objefdd61ced0f64a2c973dc6fc0de64228 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP7 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objefdd61ced0f64a2c973dc6fc0de64228 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 13:45 <span class="program__showtime-endtime">-<wbr>15:51</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objefdd61ced0f64a2c973dc6fc0de64228 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>15:51</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objefdd61ced0f64a2c973dc6fc0de64228 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objefdd61ced0f64a2c973dc6fc0de64228 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103883"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>19:36</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj015c107f219c4c5fb3f09cb1b899862d_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 6 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103463"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>19:49</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objff97d95fadff48a5b568dc9361278c3f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP2 D-BOX </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objff97d95fadff48a5b568dc9361278c3f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 12:15 <span class="program__showtime-endtime">-<wbr>14:19</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objff97d95fadff48a5b568dc9361278c3f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:19</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objff97d95fadff48a5b568dc9361278c3f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objff97d95fadff48a5b568dc9361278c3f > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP2 D-BOX </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:00 <span class="program__showtime-endtime">-<wbr>17:04</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:04</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103521"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj4e485eff56564197a021efe28b408a69_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.8 fra 5 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj04dc3aeedda04800990d0bb1af5941fb > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP4 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj04dc3aeedda04800990d0bb1af5941fb > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 10:20 <span class="program__showtime-endtime">-<wbr>12:01</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj04dc3aeedda04800990d0bb1af5941fb > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>12:01</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj04dc3aeedda04800990d0bb1af5941fb > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj04dc3aeedda04800990d0bb1af5941fb > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj37f4bfdfdad149888ddacaa4b92c81fd > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP11 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj37f4bfdfdad149888ddacaa4b92c81fd > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:15 <span class="program__showtime-endtime">-<wbr>12:56</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj37f4bfdfdad149888ddacaa4b92c81fd > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>12:56</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj37f4bfdfdad149888ddacaa4b92c81fd > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj37f4bfdfdad149888ddacaa4b92c81fd > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> utekstet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103356"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:41</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj76fdb2013045453f85ec9e7b7d610c81 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP10 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj76fdb2013045453f85ec9e7b7d610c81 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 15:00 <span class="program__showtime-endtime">-<wbr>17:02</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj76fdb2013045453f85ec9e7b7d610c81 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:02</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj76fdb2013045453f85ec9e7b7d610c81 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj76fdb2013045453f85ec9e7b7d610c81 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> utekstet</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3103381"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>19:32</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obja7ed520dcbf5410fad5c97f4e8c8a387_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5 fra 54 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3104366"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:49</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj89ad7cc600ac4701b7c71c74d513b6b4_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.5 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8fb6fa78d8f641c088de30e757a26bc7 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP7 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8fb6fa78d8f641c088de30e757a26bc7 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:00 <span class="program__showtime-endtime">-<wbr>13:11</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8fb6fa78d8f641c088de30e757a26bc7 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:11</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8fb6fa78d8f641c088de30e757a26bc7 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj8fb6fa78d8f641c088de30e757a26bc7 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc93a7c1599934783b4f994e2620c3f38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP4 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc93a7c1599934783b4f994e2620c3f38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 12:30 <span class="program__showtime-endtime">-<wbr>14:31</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc93a7c1599934783b4f994e2620c3f38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:31</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc93a7c1599934783b4f994e2620c3f38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objc93a7c1599934783b4f994e2620c3f38 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.top-list_subtitle`
  - **HTML:** `<div class="top-list_subtitle pt-0 pb-0">Uke av <span class="text-capitalize">desember 02 - 9</span></div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.23 (foreground color: #7b7b7b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.text-capitalize`
  - **HTML:** `<span class="text-capitalize">desember 02 - 9</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.23 (foreground color: #7b7b7b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 5

#### Affected Elements:

- **Target:** `#obj626fe644980144f2843c583059c6998a_showtimes > .my-3 > .kinoclub > .justify-content-between.w-100.d-flex > .kinoclubb__logo`
  - **HTML:** `<img src="https://images.filmgrail.com/KK2023_Logo_ToLinjer_hvit.svg?width=1200&amp;optimizer=image" class="kinoclubb__logo">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `#obj4d4ffaf27c2a44c685875097751d1614_showtimes > .my-3 > .kinoclub > .justify-content-between.w-100.d-flex > .kinoclubb__logo`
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
- **Count:** 134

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

- **Target:** `#swiper-wrapper-ef81f7946102e5b69`
  - **HTML:** `<div class="swiper-wrapper" id="swiper-wrapper-ef81f7946102e5b69" aria-live="off" style="transition-duration: 0ms; transform: translate3d(-9058px, 0px, 0px);">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.obj72aac4942f7a4ac5ae12766304293869 > section > .flex-row.font-weight-semi-bold.mb-4`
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
  - **HTML:** `<div class="card_item__subtitle mt-1">Billettsalget har startet! Eksklusiv førpremiere tirsdag 15. desember kl. 20:30 i premiumsalen KP1 med Dolby Vision + Atmos. Verdens beste bilde og lyd!</div>`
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

- **Target:** `#obja5575e29b6ff4edf9c2fb44ccccaec4d_adform`
  - **HTML:** `<div id="obja5575e29b6ff4edf9c2fb44ccccaec4d_adform" class="w-100 mb-2 text-center py-3 adform " style="overflow: hidden; min-height: 332px; background-color: rgb(244, 244, 244); border-radius: 8px;"><span class="adform-text">reklame</span…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.py-4.container > section > .flex-row.font-weight-semi-bold.mb-4`
  - **HTML:** `<div class=" font-weight-semi-bold mb-4 d-flex justify-content-between align-items-center flex-row "> <div class="align-items-center block_title_header d-flex w-100 pb-0"> Kinoprogram </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb980524fc75c43218a434b7b0c3f9b46_dates`
  - **HTML:** `<select class="btn filter-dropdown rounded undefined" id="objb980524fc75c43218a434b7b0c3f9b46_dates">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb980524fc75c43218a434b7b0c3f9b46_sortOptions`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="objb980524fc75c43218a434b7b0c3f9b46_sortOptions">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb980524fc75c43218a434b7b0c3f9b46_screens`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="objb980524fc75c43218a434b7b0c3f9b46_screens">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd5b5db10410845e8bb969883edc4ef0c`
  - **HTML:** `<div id="objd5b5db10410845e8bb969883edc4ef0c" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd848f4c1e0844338ab7cfc22018c2d99_showtimes > .movie-title.font-weight-semi-bold.h5`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/the-hunger-games-sunrise-on-the-reaping/2642" data-target-partial="true">The Hunger Games: Sunrise on the Reaping</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd848f4c1e0844338ab7cfc22018c2d99_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.3 fra 52 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd848f4c1e0844338ab7cfc22018c2d99_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 2t 38m | USA | eventyr, action</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj90cb5fa6004046a0bb7719fb80579f71`
  - **HTML:** `<div id="obj90cb5fa6004046a0bb7719fb80579f71" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj5685a575c0844212aa1546cbd0ed0847`
  - **HTML:** `<div id="obj5685a575c0844212aa1546cbd0ed0847" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/julenissens-verksted/2616"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/julenissens-verksted/2616" data-target-partial="true">Julenissens verksted</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj5f4128f2e7c44bf6b113f8f2542b90e7_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.7 fra 16 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj5f4128f2e7c44bf6b113f8f2542b90e7_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 1t 13m | Norge | familiefilm, barnefilm, animasjon</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objc8919d6cd1ca460caf8a6986c9c4f57f`
  - **HTML:** `<div id="objc8919d6cd1ca460caf8a6986c9c4f57f" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj56f5b7c6abfa44958575ff5650a47e0a`
  - **HTML:** `<div id="obj56f5b7c6abfa44958575ff5650a47e0a" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/pensjonskuppet/2645"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/pensjonskuppet/2645" data-target-partial="true">Pensjonskuppet</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj892e9b0b83074e7db84bbe2652891d51_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.6 fra 70 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj892e9b0b83074e7db84bbe2652891d51_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">9 år | 1t 50m | Norge | komedie, action</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj5605bb5e2dcc40debdf18ea1c409d021`
  - **HTML:** `<div id="obj5605bb5e2dcc40debdf18ea1c409d021" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objdf9d84f7e2c245e3838a8e189bb63191_adform`
  - **HTML:** `<div id="objdf9d84f7e2c245e3838a8e189bb63191_adform" class="w-100 mb-2 text-center py-3 adform mt-5 mb-4" style="overflow: hidden; min-height: 332px; background-color: rgb(244, 244, 244); border-radius: 8px;"><span class="adform-text">rekl…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objeff67d48b88f4afc83a39184b5bea9b1`
  - **HTML:** `<div id="objeff67d48b88f4afc83a39184b5bea9b1" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/violent-night-2/2891"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/violent-night-2/2891" data-target-partial="true">Violent Night 2</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj85f0e5e2ab7f451eab033a65d792d832_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.5 fra 1 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj85f0e5e2ab7f451eab033a65d792d832_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">15 år | 1t 50m | USA | komedie, action</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj25bda1783ab74794a8aadc213e78318a`
  - **HTML:** `<div id="obj25bda1783ab74794a8aadc213e78318a" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obja5473db153304a7e80d59b9d0469dc3d`
  - **HTML:** `<div id="obja5473db153304a7e80d59b9d0469dc3d" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/ebenezer/2890"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/ebenezer/2890" data-target-partial="true">Ebenezer</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj6cc8cd00524a4e7aa8346eab0d3a591b_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 20 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj6cc8cd00524a4e7aa8346eab0d3a591b_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 1t 55m | USA | sort komedie, fantasy, drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objc9dca3cf752b428b99a52e7e2ac1898f`
  - **HTML:** `<div id="objc9dca3cf752b428b99a52e7e2ac1898f" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj7fc63bf2566d4557bd5f42d9191af1ae`
  - **HTML:** `<div id="obj7fc63bf2566d4557bd5f42d9191af1ae" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/focker-in-law/2641"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/focker-in-law/2641" data-target-partial="true">Focker In-Law</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj956181e50f2c462fa411a302e3175167_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.5 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj956181e50f2c462fa411a302e3175167_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 1t 45m | USA | komedie</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj2fb8c53b1257465b8826b1c91dff5366`
  - **HTML:** `<div id="obj2fb8c53b1257465b8826b1c91dff5366" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objbb4a64304ebb4e31a7881908e882a9e1`
  - **HTML:** `<div id="objbb4a64304ebb4e31a7881908e882a9e1" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/you-can-see-everything/3108"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/you-can-see-everything/3108" data-target-partial="true">You Can See Everything</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj1058637d52854ef2bf319f339dad74bf_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.4 fra 12 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj1058637d52854ef2bf319f339dad74bf_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 2t 54m | USA | dokumentar, biografi</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj6f44399420e540848a53117f6c525374`
  - **HTML:** `<div id="obj6f44399420e540848a53117f6c525374" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objeacdbedc0b494fc884ac2154c4127e23`
  - **HTML:** `<div id="objeacdbedc0b494fc884ac2154c4127e23" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/velkommen-til-familien/3110"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/velkommen-til-familien/3110" data-target-partial="true">Velkommen til familien</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obje587c005c2184c2db5535360ee8b61c2_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.4 fra 4 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obje587c005c2184c2db5535360ee8b61c2_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">9 år | 1t 37m | Norge | komedie, drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj777e5393ce6245b994ece061221537cc`
  - **HTML:** `<div id="obj777e5393ce6245b994ece061221537cc" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj9b642334b9154cdaace83a4a85bf8f28`
  - **HTML:** `<div id="obj9b642334b9154cdaace83a4a85bf8f28" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/wild-horse-nine/2889"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/wild-horse-nine/2889" data-target-partial="true">Wild Horse Nine</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj626fe644980144f2843c583059c6998a_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.5 fra 6 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj626fe644980144f2843c583059c6998a_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">15 år | 1t 56m | USA | sort komedie, drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj626fe644980144f2843c583059c6998a_showtimes > .my-3 > .kinoclub`
  - **HTML:** `<div class="kinoclub">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objbcb84420237b46e88210e9da4188321e`
  - **HTML:** `<div id="objbcb84420237b46e88210e9da4188321e" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objc0c65c92f11a4f8b9d2f3aaf266c7937`
  - **HTML:** `<div id="objc0c65c92f11a4f8b9d2f3aaf266c7937" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/markens-grode/2860"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/markens-grode/2860" data-target-partial="true">Markens grøde</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj4d4ffaf27c2a44c685875097751d1614_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 51 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj4d4ffaf27c2a44c685875097751d1614_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 2t 35m | Norge | drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj4d4ffaf27c2a44c685875097751d1614_showtimes > .my-3 > .kinoclub`
  - **HTML:** `<div class="kinoclub">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb8bde662ae9a4a879238596a725fd5d2`
  - **HTML:** `<div id="objb8bde662ae9a4a879238596a725fd5d2" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div[onclick="goTo('/f/bitter-jul/2885')"] > img[alt="poster"][loading="lazy"]`
  - **HTML:** `<img loading="lazy" src="https://images.filmgrail.com/mediaserver/movies/bitter-jul-9209/poster/1794126607414?optimizer=image&amp;height=378&amp;width=241&amp;aspect_ratio=1:1.5684647302904564" class="w-100" alt="poster">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/bitter-jul/2885"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/bitter-jul/2885" data-target-partial="true">Bitter jul</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objdec97e746b884dad816ee368160871bb_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 6 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objdec97e746b884dad816ee368160871bb_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 1t 51m | Spania | drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objefdd61ced0f64a2c973dc6fc0de64228`
  - **HTML:** `<div id="objefdd61ced0f64a2c973dc6fc0de64228" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objc2c92509b02a46409991cfb4f250be3c`
  - **HTML:** `<div id="objc2c92509b02a46409991cfb4f250be3c" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/hexe-det-magiske-riket/2929"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/hexe-det-magiske-riket/2929" data-target-partial="true">Hexe: det magiske riket</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj015c107f219c4c5fb3f09cb1b899862d_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 6 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj015c107f219c4c5fb3f09cb1b899862d_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">6 år | 1t 49m | USA | familiefilm, eventyr, animasjon</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objff97d95fadff48a5b568dc9361278c3f`
  - **HTML:** `<div id="objff97d95fadff48a5b568dc9361278c3f" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj4b9a615616844252ada6d0811bc00220`
  - **HTML:** `<div id="obj4b9a615616844252ada6d0811bc00220" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/the-holiday-2006/718"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/the-holiday-2006/718" data-target-partial="true">The Holiday (2006)</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj7ebe3d8555f94e5dac29f6562bbae73a_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">9 år | 2t 15m | USA | romantikk, komedie</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objef05a2ba450a4c4eab43d9c29e908a7e`
  - **HTML:** `<div id="objef05a2ba450a4c4eab43d9c29e908a7e" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj072baab26ace4d5c80e6d44c1e681468`
  - **HTML:** `<div id="obj072baab26ace4d5c80e6d44c1e681468" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/mysteriepakken/2863"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/mysteriepakken/2863" data-target-partial="true">Mysteriepakken</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj4e485eff56564197a021efe28b408a69_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.8 fra 5 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj4e485eff56564197a021efe28b408a69_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 1t 26m | Norge | familiefilm</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj04dc3aeedda04800990d0bb1af5941fb`
  - **HTML:** `<div id="obj04dc3aeedda04800990d0bb1af5941fb" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objafff3cb993034cb996ea7dbb9d58f4f5`
  - **HTML:** `<div id="objafff3cb993034cb996ea7dbb9d58f4f5" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objc08cd38da7fe43a39309010f0b4ec992_showtimes > .movie-title.font-weight-semi-bold.h5`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/asterix-kongeriket-nubia/2931" data-target-partial="true">Asterix: Kongeriket Nubia</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objc08cd38da7fe43a39309010f0b4ec992_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 1t 26m | Frankrike | familiefilm, animasjon</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj37f4bfdfdad149888ddacaa4b92c81fd`
  - **HTML:** `<div id="obj37f4bfdfdad149888ddacaa4b92c81fd" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj046285a6d2a643fca49f2e3b3ff9d544`
  - **HTML:** `<div id="obj046285a6d2a643fca49f2e3b3ff9d544" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/katten-med-hatten/2640"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/katten-med-hatten/2640" data-target-partial="true">Katten med hatten</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obja62e44f010684b9aa031083f9bc843e6_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">6 år | 1t 47m | USA | komedie, familiefilm, barnefilm, animasjon</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj76fdb2013045453f85ec9e7b7d610c81`
  - **HTML:** `<div id="obj76fdb2013045453f85ec9e7b7d610c81" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj49a41bdd2b0647f6beee70dd55c1b35d`
  - **HTML:** `<div id="obj49a41bdd2b0647f6beee70dd55c1b35d" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/resident-evil/2881"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/resident-evil/2881" data-target-partial="true">Resident Evil</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obja7ed520dcbf5410fad5c97f4e8c8a387_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5 fra 54 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obja7ed520dcbf5410fad5c97f4e8c8a387_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">15 år | 1t 33m | USA | sci-fi, horror</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obja49fb1b7e397417794a29ac7b4bfd5bf`
  - **HTML:** `<div id="obja49fb1b7e397417794a29ac7b4bfd5bf" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objb43b0f64cf374a92b87ae5605ce2d224`
  - **HTML:** `<div id="objb43b0f64cf374a92b87ae5605ce2d224" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/malagagaten/2650"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/malagagaten/2650" data-target-partial="true">Málagagaten</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj89ad7cc600ac4701b7c71c74d513b6b4_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.5 fra 2 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj89ad7cc600ac4701b7c71c74d513b6b4_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">6 år | 1t 56m | Spania, Marokko | komedie, drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj8fb6fa78d8f641c088de30e757a26bc7`
  - **HTML:** `<div id="obj8fb6fa78d8f641c088de30e757a26bc7" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj758c362792834efab614de986e02593f`
  - **HTML:** `<div id="obj758c362792834efab614de986e02593f" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/a-talent-for-murder/3111"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/a-talent-for-murder/3111" data-target-partial="true">A talent for murder</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj548dea7431104751a14f86ea03c9f75c_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 1t 46m | Sveits, Østerrike, Italia | krim, drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objc93a7c1599934783b4f994e2620c3f38`
  - **HTML:** `<div id="objc93a7c1599934783b4f994e2620c3f38" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.obj090d999be2af4e5296cc59afe4c1f3f5 > section > .flex-row.font-weight-semi-bold.mb-4`
  - **HTML:** `<div class=" font-weight-semi-bold mb-4 d-flex justify-content-between align-items-center flex-row "> <div class="align-items-center block_title_header d-flex w-100 pb-0"> Ukentlig toppfilmliste </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.top-list_subtitle`
  - **HTML:** `<div class="top-list_subtitle pt-0 pb-0">Uke av <span class="text-capitalize">desember 02 - 9</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj49ac1fd405bd456e878bcdb297d7b75d > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj7901ffe0ade9468d91d845d9a6c09888 > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj08ae12360f9940198caf125c37d48790 > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="min-height:initial;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj4d5afd7f87004c51b5d89621ee8a0e7a > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objbefacc265fd445be9e8f19089c720b41 > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj0a35d7de52e447d689c5a3b7bc08efa8 > .top-card_wrapper.d-flex`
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

- **Target:** `#objb980524fc75c43218a434b7b0c3f9b46_dates`
  - **HTML:** `<select class="btn filter-dropdown rounded undefined" id="objb980524fc75c43218a434b7b0c3f9b46_dates">`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

- **Target:** `#objb980524fc75c43218a434b7b0c3f9b46_sortOptions`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="objb980524fc75c43218a434b7b0c3f9b46_sortOptions">`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

- **Target:** `#objb980524fc75c43218a434b7b0c3f9b46_screens`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="objb980524fc75c43218a434b7b0c3f9b46_screens">`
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

