# WCAG Violations Report for Alver kommune

**Timestamp:** 2026-12-28T12:22:52.802Z
**URL:** [https://alverbibliotek.no/nn](https://alverbibliotek.no/nn)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.css-22qciw:nth-child(4) > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span`
  - **HTML:** `<span>Stengt</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.75 (foreground color: #bc5600, background color: #dbe8ef, font size: 14.4pt (19.2px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.css-22qciw:nth-child(6) > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span`
  - **HTML:** `<span>Stengt</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.75 (foreground color: #bc5600, background color: #dbe8ef, font size: 14.4pt (19.2px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.css-22qciw:nth-child(8) > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span`
  - **HTML:** `<span>Stengt</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.75 (foreground color: #bc5600, background color: #dbe8ef, font size: 14.4pt (19.2px), font weight: normal). Expected contrast ratio of 4.5:1


### Main landmark should not be contained in another landmark

- **Impact:** moderate
- **Description:** Ensure the main landmark is at top level
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/landmark-main-is-top-level?application=playwright
- **Tags:** cat.semantics, best-practice
- **Count:** 1

#### Affected Elements:

- **Target:** `#main`
  - **HTML:** `<main id="main" class="css-1ydscum">`
  - **Failure summary:** Fix any of the following: The main landmark is contained in another landmark.


### lang attribute must have a valid value

- **Impact:** serious
- **Description:** Ensure lang attributes have valid values
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/valid-lang?application=playwright
- **Tags:** cat.language, wcag2aa, wcag312, TTv5, TT11.b, EN-301-549, EN-9.3.1.2, ACT, RGAAv4, RGAA-8.8.1
- **Count:** 3

#### Affected Elements:

- **Target:** `#bibbi-work\:67982a16-8290-42e9-937c-c5dceebbc47e > .css-196lorf[lang="nob"]`
  - **HTML:** `<h3 lang="nob" class="chakra-heading css-196lorf">Sumarmåne : dikt</h3>`
  - **Failure summary:** Fix all of the following: Value of lang attribute not included in the list of valid languages

- **Target:** `#bibbi-work\:cf939478-f55c-4253-b910-6c04d59dfb22 > .css-196lorf[lang="nob"]`
  - **HTML:** `<h3 lang="nob" class="chakra-heading css-196lorf">Anton og andre uhell</h3>`
  - **Failure summary:** Fix all of the following: Value of lang attribute not included in the list of valid languages

- **Target:** `#bibbi-work\:fad7e5a5-8230-4cc6-ab38-4e50fe051550 > .css-196lorf[lang="nob"]`
  - **HTML:** `<h3 lang="nob" class="chakra-heading css-196lorf">Tusen dager med Taliban</h3>`
  - **Failure summary:** Fix all of the following: Value of lang attribute not included in the list of valid languages

