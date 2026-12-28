# WCAG Violations Report for Vestre Toten kommune

**Timestamp:** 2026-12-28T12:32:00.444Z
**URL:** [https://fyrverkerietbibliotek.no/nb](https://fyrverkerietbibliotek.no/nb)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 8

#### Affected Elements:

- **Target:** `.css-1rfvysa > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span > .css-2u79rr > .css-epvm6 > time:nth-child(1)`
  - **HTML:** `<time>10</time>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.75 (foreground color: #bc5600, background color: #dbe8ef, font size: 14.4pt (19.2px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.css-1rfvysa > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span > .css-2u79rr > .css-epvm6 > time:nth-child(2)`
  - **HTML:** `<time>14</time>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.75 (foreground color: #bc5600, background color: #dbe8ef, font size: 14.4pt (19.2px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.css-22qciw:nth-child(3) > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span > .css-2u79rr > .css-epvm6 > time:nth-child(1)`
  - **HTML:** `<time>10</time>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.75 (foreground color: #bc5600, background color: #dbe8ef, font size: 14.4pt (19.2px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.css-22qciw:nth-child(3) > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span > .css-2u79rr > .css-epvm6 > time:nth-child(2)`
  - **HTML:** `<time>14</time>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.75 (foreground color: #bc5600, background color: #dbe8ef, font size: 14.4pt (19.2px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.css-22qciw:nth-child(5) > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span > .css-2u79rr > .css-epvm6 > time:nth-child(1)`
  - **HTML:** `<time>10</time>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.75 (foreground color: #bc5600, background color: #dbe8ef, font size: 14.4pt (19.2px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.css-22qciw:nth-child(5) > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span > .css-2u79rr > .css-epvm6 > time:nth-child(2)`
  - **HTML:** `<time>14</time>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.75 (foreground color: #bc5600, background color: #dbe8ef, font size: 14.4pt (19.2px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.css-22qciw:nth-child(7) > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span`
  - **HTML:** `<span>Stengt</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 3.75 (foreground color: #bc5600, background color: #dbe8ef, font size: 14.4pt (19.2px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.css-22qciw:nth-child(10) > .css-1dtqrhc > .css-1jc6tns.chakra-stack > span`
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

- **Target:** `h3[lang="nno"]`
  - **HTML:** `<h3 lang="nno" class="chakra-heading css-196lorf">Kom ei jente gåande : roman</h3>`
  - **Failure summary:** Fix all of the following: Value of lang attribute not included in the list of valid languages

- **Target:** `#bibbi-work\:709cbf4a-9a03-4d71-bceb-40ef2f5d4acd > .css-196lorf[lang="nob"]`
  - **HTML:** `<h3 lang="nob" class="chakra-heading css-196lorf">Nattsang</h3>`
  - **Failure summary:** Fix all of the following: Value of lang attribute not included in the list of valid languages

- **Target:** `#bibbi-work\:c51032a2-97bb-4a6d-bed7-215d6be2c3ee > .css-196lorf[lang="nob"]`
  - **HTML:** `<h3 lang="nob" class="chakra-heading css-196lorf">Iggy : roman</h3>`
  - **Failure summary:** Fix all of the following: Value of lang attribute not included in the list of valid languages

