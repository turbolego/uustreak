# WCAG Violations Report for Bergen Kino AS

**Timestamp:** 2026-12-16T11:42:26.574Z
**URL:** [https://www.bergenkino.no/](https://www.bergenkino.no/)
**Total Violations:** 9

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 121

#### Affected Elements:

- **Target:** `.cookies-prompt__description`
  - **HTML:** `<p class="cookies-prompt__description cookies-prompt__text cookies-prompt__details-description-text mb-2">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.18 (foreground color: #7a7c7f, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.text-dark-primary`
  - **HTML:** `<a href="/vilkar" target="_blank" class="text-dark-primary label-link"> Les mer </a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.26 (foreground color: #6792bd, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj2ed6371331f9498695051f5d5274d73a_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.9 fra 8 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/2961360"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>16:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/2961363"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:15</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP5 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:00 <span class="program__showtime-endtime">-<wbr>13:45</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(2) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3076087"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:15</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/2988624"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:15</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/2961378"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:15</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3076093"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:15</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/2961374"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/2988564"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3076097"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obja8d37c332ab248dab5b3c92bf148d2a5 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP3 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obja8d37c332ab248dab5b3c92bf148d2a5 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:00 <span class="program__showtime-endtime">-<wbr>13:46</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obja8d37c332ab248dab5b3c92bf148d2a5 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:46</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obja8d37c332ab248dab5b3c92bf148d2a5 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obja8d37c332ab248dab5b3c92bf148d2a5 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP8 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:30 <span class="program__showtime-endtime">-<wbr>14:16</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:16</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107407"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>16:46</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107302"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:01</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107420"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:36</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107423"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:36</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3106942"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:01</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3106913"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:16</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3106963"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:31</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107309"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:46</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107307"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:46</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107297"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:16</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3106957"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>22:31</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3106945"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:16</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3106915"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:31</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3106965"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:46</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107308"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>00:01</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107310"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>00:01</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(4) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP2 D-BOX </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(4) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 10:30 <span class="program__showtime-endtime">-<wbr>13:15</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(4) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:15</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(4) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(4) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(3)`
  - **HTML:** `<span class="program__showtime-notes" style=" font-weight:800; font-size:14px; text-transform:capitalize; "> d-box</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `.expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(4)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> infinity vision</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/2961367"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>16:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/2961368"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:15</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/2961369"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj5d0bcfd6693245a7acc6aca98917bc15_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.8 fra 6 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objde587a89cabd404280bd5296879850f3 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP1 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objde587a89cabd404280bd5296879850f3 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 10:30 <span class="program__showtime-endtime">-<wbr>13:15</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objde587a89cabd404280bd5296879850f3 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:15</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objde587a89cabd404280bd5296879850f3 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objde587a89cabd404280bd5296879850f3 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(1) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/2961365"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3084172"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/2961370"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:15</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3076104"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:15</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3106920"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3053787"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3084168"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objde587a89cabd404280bd5296879850f3 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP9 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objde587a89cabd404280bd5296879850f3 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:30 <span class="program__showtime-endtime">-<wbr>14:15</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objde587a89cabd404280bd5296879850f3 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:15</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objde587a89cabd404280bd5296879850f3 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objde587a89cabd404280bd5296879850f3 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin:nth-child(3) > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj32c5029cf337465da7bb9f88fe1965fe_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.7 fra 17 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj16bbb36c6c564abbaf55de1c9134aa88 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP10 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj16bbb36c6c564abbaf55de1c9134aa88 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 10:15 <span class="program__showtime-endtime">-<wbr>11:45</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj16bbb36c6c564abbaf55de1c9134aa88 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>11:45</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj16bbb36c6c564abbaf55de1c9134aa88 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj16bbb36c6c564abbaf55de1c9134aa88 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(1) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj16bbb36c6c564abbaf55de1c9134aa88 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP4 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj16bbb36c6c564abbaf55de1c9134aa88 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:30 <span class="program__showtime-endtime">-<wbr>13:00</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj16bbb36c6c564abbaf55de1c9134aa88 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj16bbb36c6c564abbaf55de1c9134aa88 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj16bbb36c6c564abbaf55de1c9134aa88 > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap:nth-child(2) > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107392"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>15:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107391"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107291"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>19:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj947d58699d6f400f86bf2b4ec9b4ff01_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 22 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj2e196c3bef554759b29eb8757f95876e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP10 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj2e196c3bef554759b29eb8757f95876e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 12:15 <span class="program__showtime-endtime">-<wbr>14:25</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj2e196c3bef554759b29eb8757f95876e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:25</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj2e196c3bef554759b29eb8757f95876e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj2e196c3bef554759b29eb8757f95876e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107443"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:10</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107438"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>19:55</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107440"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:25</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcd93557b54854081b9edc91e28914191_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 57 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107476"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>20:53</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objcc5066e828104609a35ca7162077558c_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.6 fra 71 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj718215f919a94f2cb69e281cd194302e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP12 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj718215f919a94f2cb69e281cd194302e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:30 <span class="program__showtime-endtime">-<wbr>13:30</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj718215f919a94f2cb69e281cd194302e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>13:30</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj718215f919a94f2cb69e281cd194302e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj718215f919a94f2cb69e281cd194302e > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107625"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:00</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objd717b9b32c7f42ed9a976ff23acb39e3_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.5 fra 13 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107635"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:11</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#objfe06f2d9a85f496ca4cb52e6ec159c28_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.1 fra 13 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj0996c27163a1433c844c30305256a7fd > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP11 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj0996c27163a1433c844c30305256a7fd > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:00 <span class="program__showtime-endtime">-<wbr>14:09</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj0996c27163a1433c844c30305256a7fd > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:09</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj0996c27163a1433c844c30305256a7fd > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj0996c27163a1433c844c30305256a7fd > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3107463"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>17:39</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `a[href="/showtime/3108372"] > .showtime_card.p-2.bg-gray-100 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>23:39</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.82 (foreground color: #687785, background color: #eaeaea, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj00a3ec6dc98b4956b30683124f4bf598_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 51 brukere </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.03 (foreground color: #8796a4, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj85e363a5bc574314ae25d4084f2a8c6a > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeProvider.font-extrasmall.mb-1`
  - **HTML:** `<div class="program__showtimeProvider font-extrasmall mb-1" style="color: var(--color-gray800)"> Bergen Kino KP6 </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.72 (foreground color: #bcbcbc, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj85e363a5bc574314ae25d4084f2a8c6a > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime`
  - **HTML:** `<div class="program__showtimeTime"> 11:45 <span class="program__showtime-endtime">-<wbr>14:35</span> </div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.88 (foreground color: #9db7d0, background color: #f4f4f4, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj85e363a5bc574314ae25d4084f2a8c6a > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .program__showtimeTime > .program__showtime-endtime`
  - **HTML:** `<span class="program__showtime-endtime">-<wbr>14:35</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 1.54 (foreground color: #c2c7cc, background color: #f4f4f4, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj85e363a5bc574314ae25d4084f2a8c6a > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(1)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> original tale</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `#obj85e363a5bc574314ae25d4084f2a8c6a > .gr-showtimes.flex-column.w-100 > .gr-showtimes__wrapper.gr-showtimes__wrapper_margin > .gr-showtimes__container-template.rounded > .showtime_card-wrapper.mb-0 > .expired-showtimed.showtime-wrap > .expired-showtimed.showtime_card.p-2 > .justify-content-center.flex-column.align-items-center > .program__showtime-notes:nth-child(2)`
  - **HTML:** `<span class="program__showtime-notes" style=" text-transform:capitalize; "> norsk tekst</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 2.01 (foreground color: #a0b0c0, background color: #f4f4f4, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.top-list_subtitle`
  - **HTML:** `<div class="top-list_subtitle pt-0 pb-0">Uke av <span class="text-capitalize">desember 09 - 16</span></div>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.23 (foreground color: #7b7b7b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.text-capitalize`
  - **HTML:** `<span class="text-capitalize">desember 09 - 16</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.23 (foreground color: #7b7b7b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 5

#### Affected Elements:

- **Target:** `#objd717b9b32c7f42ed9a976ff23acb39e3_showtimes > .my-3 > .kinoclub > .justify-content-between.w-100.d-flex > .kinoclubb__logo`
  - **HTML:** `<img src="https://images.filmgrail.com/KK2023_Logo_ToLinjer_hvit.svg?width=1200&amp;optimizer=image" class="kinoclubb__logo">`
  - **Failure summary:** Fix any of the following: Element does not have an alt attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element …

- **Target:** `#obj00a3ec6dc98b4956b30683124f4bf598_showtimes > .my-3 > .kinoclub > .justify-content-between.w-100.d-flex > .kinoclubb__logo`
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
- **Count:** 21

#### Affected Elements:

- **Target:** `div[aria-label="1 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/you-can-see-everything/3108"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/you-can-see-everything/3108" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="2 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer.position-absolute`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/bukkene-bruse-drar-til-syden/2615" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="3 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/viqueens/2937"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/viqueens/2937" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="4 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/jumanji-open-world/2639"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/jumanji-open-world/2639" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="5 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/angry-birds-3/2935"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/angry-birds-3/2935" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="6 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/avengers-doomsday/2933"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/avengers-doomsday/2933" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-prev > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/dune-part-three/2934"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/dune-part-three/2934" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-active > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/julenissens-verksted/2616"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/julenissens-verksted/2616" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-next > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer.position-absolute`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/the-hunger-games-sunrise-on-the-reaping/2642" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="10 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/you-can-see-everything/3108"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/you-can-see-everything/3108" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="11 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer.position-absolute`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/bukkene-bruse-drar-til-syden/2615" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="12 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/viqueens/2937"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/viqueens/2937" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="13 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/jumanji-open-world/2639"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/jumanji-open-world/2639" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="14 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/angry-birds-3/2935"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/angry-birds-3/2935" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="15 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/avengers-doomsday/2933"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/avengers-doomsday/2933" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-duplicate-prev > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/dune-part-three/2934"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/dune-part-three/2934" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-duplicate-active > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/julenissens-verksted/2616"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/julenissens-verksted/2616" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `.swiper-slide-duplicate-next > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer.position-absolute`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/the-hunger-games-sunrise-on-the-reaping/2642" data-target-partial=""> </a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `div[aria-label="19 / 19"] > .head-carousel__text-wrapper.align-items-end.d-flex > .head-carousel__interactive-zone.cursor-pointer[href="/f/you-can-see-everything/3108"]`
  - **HTML:** `<a class="head-carousel__interactive-zone position-absolute cursor-pointer" href="/f/you-can-see-everything/3108" data-target-partial=""> </a>`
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

- **Target:** `meta[name="viewport"]:nth-child(35)`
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
- **Count:** 88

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

- **Target:** `#swiper-wrapper-29f59a67c1f4cf41`
  - **HTML:** `<div class="swiper-wrapper" id="swiper-wrapper-29f59a67c1f4cf41" aria-live="off" style="transition-duration: 0ms; transform: translate3d(-9058px, 0px, 0px);">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.objb942aa8c40b04fb2b96568d6cfda598b > section > .flex-row.font-weight-semi-bold.mb-4`
  - **HTML:** `<div class=" font-weight-semi-bold mb-4 d-flex justify-content-between align-items-center flex-row ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card_item__link[href="/f/avengers-doomsday/2933"][data-target-partial="true"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">Avengers: Doomsday</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card_item__link[href="/f/avengers-doomsday/2933"][data-target-partial="true"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">I Avengers: Doomsday fra Marvel Studios må helter fra tre ulike universer samles for å stå opp mot en eksistensiell trussel ulikt noe annet.</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card_item__link[href="/f/dune-part-three/2934"][data-target-partial="true"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">Dune: Part Three</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.card_item__link[href="/f/dune-part-three/2934"][data-target-partial="true"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">Alt har ledet til dette øyeblikket.</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(3) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">Jul på Bergen Kino: Her er filmfavorittene!</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(3) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">Finn årets beste filmer for store og små – perfekt for julestemning, familiekvelder og kinomagi i vintermørket. </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(4) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">Bukkene Bruse drar til Syden</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(4) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">De tre Bukkene Bruse bytter ut vafler på sætra med grisefest i Syden i denne helsprø animasjonsfilmen. Storebror, Mellombror og Lillebror Bruse rømmer fra Trollet og sommerregnet for å dra på verdens .…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(5) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">NYHET! Dolby Vision + Atmos i KP1</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(5) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">Bergen Kino først i Norge og Norden med Dolby Vision+Atmos i premium kinosal. Slik har du aldri opplevd bilde og lyd før!</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(6) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__title.font-weight-bold.mt-3`
  - **HTML:** `<div class="card_item__title font-weight-bold mt-3">Velkommen til Bergen Kino LUX</div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `div:nth-child(6) > .card_item[onclick="contentSwitcherGAArticle();"] > .card_item__link[data-target-partial="true"] > .card_item__subtitle.mt-1`
  - **HTML:** `<div class="card_item__subtitle mt-1">Kinoopplevelsen er tatt til nye høyder, når Bergen Kino nå har åpnet et av Norges flotteste og råeste kinoanlegg i hjertet av Bergen sentrum. </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd540fee98e54489380af99bd4c7daee4_adform`
  - **HTML:** `<div id="objd540fee98e54489380af99bd4c7daee4_adform" class="w-100 mb-2 text-center py-3 adform " style="overflow: hidden; min-height: 332px; background-color: rgb(244, 244, 244); border-radius: 8px;"><span class="adform-text">reklame</span…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.py-4.container > section > .flex-row.font-weight-semi-bold.mb-4`
  - **HTML:** `<div class=" font-weight-semi-bold mb-4 d-flex justify-content-between align-items-center flex-row "> <div class="align-items-center block_title_header d-flex w-100 pb-0"> Kinoprogram </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj3aba9c3b9ae24066ac3c96d293d276f3_dates`
  - **HTML:** `<select class="btn filter-dropdown rounded undefined" id="obj3aba9c3b9ae24066ac3c96d293d276f3_dates">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj3aba9c3b9ae24066ac3c96d293d276f3_sortOptions`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="obj3aba9c3b9ae24066ac3c96d293d276f3_sortOptions">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj3aba9c3b9ae24066ac3c96d293d276f3_screens`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="obj3aba9c3b9ae24066ac3c96d293d276f3_screens">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obje4c20d6494eb4973a28c037293d8c79d`
  - **HTML:** `<div id="obje4c20d6494eb4973a28c037293d8c79d" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/avengers-doomsday/2933"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/avengers-doomsday/2933" data-target-partial="true">Avengers: Doomsday</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj2ed6371331f9498695051f5d5274d73a_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 4.9 fra 8 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj2ed6371331f9498695051f5d5274d73a_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Ikke sensurert | 2t 30m | USA | eventyr, action, superheltfilm</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obja8d37c332ab248dab5b3c92bf148d2a5`
  - **HTML:** `<div id="obja8d37c332ab248dab5b3c92bf148d2a5" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj3eb74ac247da4a039e46e2cfb564d923`
  - **HTML:** `<div id="obj3eb74ac247da4a039e46e2cfb564d923" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/dune-part-three/2934"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/dune-part-three/2934" data-target-partial="true">Dune: Part Three</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj5d0bcfd6693245a7acc6aca98917bc15_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.8 fra 6 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj5d0bcfd6693245a7acc6aca98917bc15_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 2t 30m | USA | sci-fi, drama, action</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objde587a89cabd404280bd5296879850f3`
  - **HTML:** `<div id="objde587a89cabd404280bd5296879850f3" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj00ea180fcad24475a8b3e79c5a0eb6e5`
  - **HTML:** `<div id="obj00ea180fcad24475a8b3e79c5a0eb6e5" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/julenissens-verksted/2616"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/julenissens-verksted/2616" data-target-partial="true">Julenissens verksted</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj32c5029cf337465da7bb9f88fe1965fe_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.7 fra 17 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj32c5029cf337465da7bb9f88fe1965fe_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 1t 13m | Norge | familiefilm, barnefilm, animasjon</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj16bbb36c6c564abbaf55de1c9134aa88`
  - **HTML:** `<div id="obj16bbb36c6c564abbaf55de1c9134aa88" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj447aa4620b40466e84f201ad076c9e1e_adform`
  - **HTML:** `<div id="obj447aa4620b40466e84f201ad076c9e1e_adform" class="w-100 mb-2 text-center py-3 adform mt-5 mb-4" style="overflow: hidden; min-height: 332px; background-color: rgb(244, 244, 244); border-radius: 8px;"><span class="adform-text">rekl…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obje94d10d84cfa4685a2962c826e70bb08`
  - **HTML:** `<div id="obje94d10d84cfa4685a2962c826e70bb08" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/ebenezer/2890"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/ebenezer/2890" data-target-partial="true">Ebenezer</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj947d58699d6f400f86bf2b4ec9b4ff01_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 22 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj947d58699d6f400f86bf2b4ec9b4ff01_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 1t 55m | USA | sort komedie, fantasy, drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj2e196c3bef554759b29eb8757f95876e`
  - **HTML:** `<div id="obj2e196c3bef554759b29eb8757f95876e" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj5854078ff4e9446287fa615995201bed`
  - **HTML:** `<div id="obj5854078ff4e9446287fa615995201bed" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objcd93557b54854081b9edc91e28914191_showtimes > .movie-title.font-weight-semi-bold.h5`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/the-hunger-games-sunrise-on-the-reaping/2642" data-target-partial="true">The Hunger Games: Sunrise on the Reaping</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objcd93557b54854081b9edc91e28914191_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 57 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objcd93557b54854081b9edc91e28914191_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 2t 38m | USA | eventyr, action</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj407d71ad90a7423e8775e4d3ef62199e`
  - **HTML:** `<div id="obj407d71ad90a7423e8775e4d3ef62199e" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj32ee1370a4ce468f80c7c8aa57c7b2f4`
  - **HTML:** `<div id="obj32ee1370a4ce468f80c7c8aa57c7b2f4" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/pensjonskuppet/2645"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/pensjonskuppet/2645" data-target-partial="true">Pensjonskuppet</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objcc5066e828104609a35ca7162077558c_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.6 fra 71 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objcc5066e828104609a35ca7162077558c_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">9 år | 1t 50m | Norge | komedie, action</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj718215f919a94f2cb69e281cd194302e`
  - **HTML:** `<div id="obj718215f919a94f2cb69e281cd194302e" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj5d670ddb336347a385a7480e31fc8c07`
  - **HTML:** `<div id="obj5d670ddb336347a385a7480e31fc8c07" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/wild-horse-nine/2889"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/wild-horse-nine/2889" data-target-partial="true">Wild Horse Nine</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd717b9b32c7f42ed9a976ff23acb39e3_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.5 fra 13 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd717b9b32c7f42ed9a976ff23acb39e3_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">15 år | 1t 56m | USA | sort komedie, drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objd717b9b32c7f42ed9a976ff23acb39e3_showtimes > .my-3 > .kinoclub`
  - **HTML:** `<div class="kinoclub">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj887ca263c6fc44fe8b0238d6bcfbbda1`
  - **HTML:** `<div id="obj887ca263c6fc44fe8b0238d6bcfbbda1" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj46142c0476b3414aa3c5c08782166bb8`
  - **HTML:** `<div id="obj46142c0476b3414aa3c5c08782166bb8" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.movie-title.font-weight-semi-bold[href="/f/you-can-see-everything/3108"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/you-can-see-everything/3108" data-target-partial="true">You Can See Everything</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objfe06f2d9a85f496ca4cb52e6ec159c28_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.1 fra 13 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objfe06f2d9a85f496ca4cb52e6ec159c28_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">Tillatt for alle | 2t 54m | USA | dokumentar, biografi</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj0996c27163a1433c844c30305256a7fd`
  - **HTML:** `<div id="obj0996c27163a1433c844c30305256a7fd" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj2200df5a6c754bd090677c1e1529e057`
  - **HTML:** `<div id="obj2200df5a6c754bd090677c1e1529e057" class="card2_item d-flex align-items-start flex-column align-content-between flex-wrap ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `a[href="/f/markens-grode/2860"]`
  - **HTML:** `<a class="movie-title h5 font-weight-semi-bold" href="/f/markens-grode/2860" data-target-partial="true">Markens grøde</a>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj00a3ec6dc98b4956b30683124f4bf598_showtimes > .rating-container.mt-3.d-flex > .rating-text.text-muted.ml-2`
  - **HTML:** `<div class="rating-text ml-2 text-muted d-flex align-items-center"> 5.2 fra 51 brukere </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj00a3ec6dc98b4956b30683124f4bf598_showtimes > p`
  - **HTML:** `<p class="mt-3" style="font-size: 14px;line-height: 1.42!important;">12 år | 2t 35m | Norge | drama</p>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj00a3ec6dc98b4956b30683124f4bf598_showtimes > .my-3 > .kinoclub`
  - **HTML:** `<div class="kinoclub">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj85e363a5bc574314ae25d4084f2a8c6a`
  - **HTML:** `<div id="obj85e363a5bc574314ae25d4084f2a8c6a" class="col-12 py-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.obj08b9dfbccbf64da6b3a41768da281e42 > section > .flex-row.font-weight-semi-bold.mb-4`
  - **HTML:** `<div class=" font-weight-semi-bold mb-4 d-flex justify-content-between align-items-center flex-row "> <div class="align-items-center block_title_header d-flex w-100 pb-0"> Ukentlig toppfilmliste </div> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.top-list_subtitle`
  - **HTML:** `<div class="top-list_subtitle pt-0 pb-0">Uke av <span class="text-capitalize">desember 09 - 16</span></div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj8485adb6163d452d8a69047d01cd0061 > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj7a7f115424894190835e7092ba49becd > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj35f00200e253477999304e32df13da03 > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="min-height:initial;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj45effbe6181b44b1b9f45bde0eaf5e1d > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#obj3cd5da69bb9945028bfc9a5a22fa0938 > .top-card_wrapper.d-flex`
  - **HTML:** `<div class="top-card_wrapper d-flex" style="">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#objf7eef9a9f89d435991584ac81d085a81 > .top-card_wrapper.d-flex`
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

- **Target:** `#obj3aba9c3b9ae24066ac3c96d293d276f3_dates`
  - **HTML:** `<select class="btn filter-dropdown rounded undefined" id="obj3aba9c3b9ae24066ac3c96d293d276f3_dates">`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

- **Target:** `#obj3aba9c3b9ae24066ac3c96d293d276f3_sortOptions`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="obj3aba9c3b9ae24066ac3c96d293d276f3_sortOptions">`
  - **Failure summary:** Fix any of the following: Element does not have an implicit (wrapped) <label> Element does not have an explicit <label> aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do n…

- **Target:** `#obj3aba9c3b9ae24066ac3c96d293d276f3_screens`
  - **HTML:** `<select class="btn filter-dropdown rounded " id="obj3aba9c3b9ae24066ac3c96d293d276f3_screens">`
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

