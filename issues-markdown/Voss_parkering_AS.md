# WCAG Violations Report for Voss parkering AS

**Timestamp:** 2027-01-02T08:58:10.970Z
**URL:** [https://www.vossparkering.no/](https://www.vossparkering.no/)
**Total Violations:** 4

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.bg-farge5`
  - **HTML:** `<a href="https://voss-permit.giantleap.no/business.html" class="inline-block rounded-none bg-farge5 text-white px-4 py-2 md:block md:py-3 md:px-6"> Bedriftsprofil </a>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.11 (foreground color: #ffffff, background color: #929292, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1


### Document should not have more than one main landmark

- **Impact:** moderate
- **Description:** Ensure the document has at most one main landmark
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-main?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.mt-20`
  - **HTML:** `<main class=" mt-20 px-5 sm:px-12 text- bg- py-20 lg:py-24 2xl:py-32 ">`
  - **Failure summary:** Fix any of the following: Document has more than one main landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

- **Impact:** moderate
- **Description:** Ensure landmarks are unique
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `.mt-20`
  - **HTML:** `<main class=" mt-20 px-5 sm:px-12 text- bg- py-20 lg:py-24 2xl:py-32 ">`
  - **Failure summary:** Fix any of the following: The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 11

#### Affected Elements:

- **Target:** `.pt-0`
  - **HTML:** `<div class="px-5 sm:px-12 bg-inherit py-20 lg:py-24 2xl:py-32 pt-0 lg:pt-0 2xl:pt-0 pb-0 lg:pb-0 2xl:pb-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.pb-0.lg\:pb-0.\32 xl\:pb-0:nth-child(4)`
  - **HTML:** `<section class="px-5 sm:px-12 text-inherit bg-inherit py-20 lg:py-24 2xl:py-32 pb-0 lg:pb-0 2xl:pb-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bg-none:nth-child(5)`
  - **HTML:** `<section class="px-5 sm:px-12 text-inherit bg-none py-20 lg:py-24 2xl:py-32">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.pb-0.lg\:pb-0.\32 xl\:pb-0:nth-child(8)`
  - **HTML:** `<section class="px-5 sm:px-12 text-inherit bg-inherit py-20 lg:py-24 2xl:py-32 pb-0 lg:pb-0 2xl:pb-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.bg-inherit.text-inherit.py-20:nth-child(9)`
  - **HTML:** `<div class="px-5 sm:px-12 text-inherit bg-inherit py-20 lg:py-24 2xl:py-32">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.pb-0.lg\:pb-0.\32 xl\:pb-0:nth-child(10)`
  - **HTML:** `<section class="px-5 sm:px-12 text-inherit bg-inherit py-20 lg:py-24 2xl:py-32 pb-0 lg:pb-0 2xl:pb-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#block-13320`
  - **HTML:** `<section id="block-13320" class="px-5 sm:px-12 text-inherit bg-inherit py-20 lg:py-24 2xl:py-32">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.pb-0.lg\:pb-0.\32 xl\:pb-0:nth-child(12)`
  - **HTML:** `<section class="px-5 sm:px-12 text-inherit bg-inherit py-20 lg:py-24 2xl:py-32 pb-0 lg:pb-0 2xl:pb-0 ">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `form > .flex-col.flex:nth-child(1)`
  - **HTML:** `<div class="flex flex-col"> <label class="mb-1 text-sm leading-1.6 lg:text-sm lg:leading-1.6 2xl:text-base 2xl:leading-1.6" for="firstname">Fornamn</label> <input type="text" id="firstname" name="firstname" class="rounded-none"> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `form > .flex-col.flex:nth-child(2)`
  - **HTML:** `<div class="flex flex-col"> <label class="mb-1 text-sm leading-1.6 lg:text-sm lg:leading-1.6 2xl:text-base 2xl:leading-1.6" for="lastname">Etternamn</label> <input type="text" id="lastname" name="lastname" class="rounded-none"> </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `.col-span-full`
  - **HTML:** `<div class="flex flex-col col-span-full"> <label class="mb-1 text-sm leading-1.6 lg:text-sm lg:leading-1.6 2xl:text-base 2xl:leading-1.6" for="email">E-post</label> <input type="email" id="email" name="email" required="" class="rounded-non…`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

