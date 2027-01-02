# WCAG Violations Report for Hafslund AS

**Timestamp:** 2027-01-02T08:58:53.674Z
**URL:** [https://www.hafslund.no/no](https://www.hafslund.no/no)
**Total Violations:** 2

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.bg-orange-400.border-orange-400.hover\:text-orange-400 > .md\:not-sr-only.sr-only`
  - **HTML:** `<span class="sr-only md:not-sr-only">Meny</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.31 (foreground color: #ffffff, background color: #ff4e00, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.bg-orange-400.border-orange-400[data-sveltekit-reload="true"]:nth-child(1)`
  - **HTML:** `<a class="h-9 flex items-cente..." href="/api/cookies?status=..." data-sveltekit-reloa...="true">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.31 (foreground color: #ffffff, background color: #ff4e00, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.bg-orange-400.border-orange-400[data-sveltekit-reload="true"]:nth-child(2)`
  - **HTML:** `<a class="h-9 flex items-cente..." href="/api/cookies?status=..." data-sveltekit-reloa...="true">`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.31 (foreground color: #ffffff, background color: #ff4e00, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `.bottom-0`
  - **HTML:** `<div class="fixed bottom-0 left-0 z-50 flex w-full flex-col gap-2 bg-orange-200 py-8 md:flex-row lg:py-16">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

