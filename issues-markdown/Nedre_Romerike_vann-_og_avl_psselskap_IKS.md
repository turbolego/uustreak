# WCAG Violations Report for Nedre Romerike vann- og avløpsselskap IKS

**Timestamp:** 2027-01-02T05:32:54.123Z
**URL:** [https://www.nrva.no/](https://www.nrva.no/)
**Total Violations:** 2

## Violation Details

### ARIA attributes must conform to valid values

- **Impact:** critical
- **Description:** Ensure all ARIA attributes have valid values
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr-value?application=playwright
- **Tags:** cat.aria, wcag2a, wcag412, EN-301-549, EN-9.4.1.2, RGAAv4, RGAA-7.1.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.lg\:ml-lg`
  - **HTML:** `<button title="Åpne søk" aria-label="Åpne søk" class="lg:ml-lg" aria-controls="search-form" aria-pressed="false">`
  - **Failure summary:** Fix all of the following: Invalid ARIA attribute value: aria-controls="search-form"


### Images must have alternative text

- **Impact:** critical
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- **Tags:** cat.text-alternatives, wcag2a, wcag111, section508, section508.22.a, TTv5, TT7.a, TT7.b, EN-301-549, EN-9.1.1.1, ACT, RGAAv4, RGAA-1.1.1
- **Count:** 60

#### Affected Elements:

- **Target:** `img[width="2713"]`
  - **HTML:** `<img alt=" " loading="lazy" width="2713" height="1914" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="1713"]`
  - **HTML:** `<img alt=" " loading="lazy" width="1713" height="1266" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(4) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="2500"][height="1667"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="2500" height="1667" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(10) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="3240"][height="2160"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="3240" height="2160" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(11) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="8192"][height="5464"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="8192" height="5464" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="7213"]`
  - **HTML:** `<img alt=" " loading="lazy" width="7213" height="4811" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="2833"]`
  - **HTML:** `<img alt=" " loading="lazy" width="2833" height="1591" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(18) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="3240"][height="2160"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="3240" height="2160" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="908"]`
  - **HTML:** `<img alt=" " loading="lazy" width="908" height="608" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="4096"]`
  - **HTML:** `<img alt=" " loading="lazy" width="4096" height="2160" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(22) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="8192"][height="5464"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="8192" height="5464" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(24) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="1948"][height="1218"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="1948" height="1218" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[height="1280"]`
  - **HTML:** `<img alt=" " loading="lazy" width="2048" height="1280" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(29) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="8192"][height="5464"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="8192" height="5464" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(30) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="1966"][height="1108"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="1966" height="1108" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[height="1536"]`
  - **HTML:** `<img alt=" " loading="lazy" width="2048" height="1536" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(32) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[height="667"][width="1000"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="1000" height="667" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="6512"]`
  - **HTML:** `<img alt=" " loading="lazy" width="6512" height="4343" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(34) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="8192"][height="5464"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="8192" height="5464" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(35) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="1948"][height="1218"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="1948" height="1218" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(36) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="8192"][height="5464"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="8192" height="5464" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="7561"]`
  - **HTML:** `<img alt=" " loading="lazy" width="7561" height="5043" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[height="544"]`
  - **HTML:** `<img alt=" " loading="lazy" width="1000" height="544" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(40) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="8192"][height="5464"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="8192" height="5464" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="7926"]`
  - **HTML:** `<img alt=" " loading="lazy" width="7926" height="5287" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(42) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="8192"][height="5464"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="8192" height="5464" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(43) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="8192"][height="5464"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="8192" height="5464" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(44) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="2500"][height="1667"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="2500" height="1667" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(45) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="8192"][height="5464"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="8192" height="5464" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="1978"]`
  - **HTML:** `<img alt=" " loading="lazy" width="1978" height="1324" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(47) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="1966"][height="1108"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="1966" height="1108" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(48) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="2500"][height="1667"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="2500" height="1667" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="1806"]`
  - **HTML:** `<img alt=" " loading="lazy" width="1806" height="1206" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(50) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="5000"][height="3335"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="5000" height="3335" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(51) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="4021"][height="2686"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="4021" height="2686" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(52) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="8192"][height="5464"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="8192" height="5464" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="2216"]`
  - **HTML:** `<img alt=" " loading="lazy" width="2216" height="1658" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="1126"]`
  - **HTML:** `<img alt=" " loading="lazy" width="1126" height="1216" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(57) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="4021"][height="2686"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="4021" height="2686" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="1132"]`
  - **HTML:** `<img alt=" " loading="lazy" width="1132" height="768" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="5808"]`
  - **HTML:** `<img alt=" " loading="lazy" width="5808" height="3872" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(60) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="4032"][height="3024"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="4032" height="3024" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="4117"]`
  - **HTML:** `<img alt=" " loading="lazy" width="4117" height="2750" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(62) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="4032"][height="3024"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="4032" height="3024" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(63) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="4032"][height="3024"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="4032" height="3024" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(64) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="4032"][height="3024"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="4032" height="3024" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="5948"]`
  - **HTML:** `<img alt=" " loading="lazy" width="5948" height="3941" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(66) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[height="667"][width="1000"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="1000" height="667" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="2474"]`
  - **HTML:** `<img alt=" " loading="lazy" width="2474" height="1650" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="2136"]`
  - **HTML:** `<img alt=" " loading="lazy" width="2136" height="1600" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(69) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="5000"][height="3335"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="5000" height="3335" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="6000"]`
  - **HTML:** `<img alt=" " loading="lazy" width="6000" height="4002" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(71) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="8192"][height="5464"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="8192" height="5464" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(72) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="2500"][height="1667"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="2500" height="1667" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(73) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="4032"][height="3024"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="4032" height="3024" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `img[width="904"]`
  - **HTML:** `<img alt=" " loading="lazy" width="904" height="672" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(76) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="4032"][height="3024"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="4032" height="3024" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(77) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="4032"][height="3024"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="4032" height="3024" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(78) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="4240"][height="2832"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="4240" height="2832" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

- **Target:** `.grow-0.basis-\[90\%\].md\:basis-3\/5:nth-child(79) > article > .aspect-w-16.rounded-lg.aspect-h-11 > img[width="4240"][height="2832"][alt=" "]`
  - **HTML:** `<img alt=" " loading="lazy" width="4240" height="2832" decoding="async" data-nimg="1" class="size-full object-cov..." style="color:transparent;ba..." srcset="https://cdn.sanity.i..." src="https://cdn.sanity.i...">`
  - **Failure summary:** Fix all of the following: Element has an alt attribute containing only a space character, which is not ignored by all screen readers

