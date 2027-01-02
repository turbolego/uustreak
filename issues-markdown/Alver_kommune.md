# WCAG Violations Report for Alver kommune

**Timestamp:** 2027-01-02T08:47:26.439Z
**URL:** [https://alverbibliotek.no/nn](https://alverbibliotek.no/nn)
**Total Violations:** 3

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 2

#### Affected Elements:

- **Target:** `#avatar\:_R_16ldeelfainqb5tcnpfjtivb_\:fallback`
  - **HTML:** `<span data-scope="avatar" data-part="fallback" dir="ltr" id="avatar:_R_16ldeelfainqb5tcnpfjtivb_:fallback" data-state="visible" class="chakra-avatar__fallback css-7buqpa">VM</span>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.23 (foreground color: #ffffff, background color: #627e98, font size: 14.4pt (19.2px), font weight: normal). Expected contrast ratio of 4.5:1

- **Target:** `.css-1dtqrhc > .css-1jc6tns.chakra-stack > span`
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

- **Target:** `#bibbi-work\:6f77f116-93ae-405c-ad82-825298dbd014 > .css-196lorf[lang="nob"]`
  - **HTML:** `<h3 lang="nob" class="chakra-heading css-196lorf">Jeg lover, jeg lyver : roman</h3>`
  - **Failure summary:** Fix all of the following: Value of lang attribute not included in the list of valid languages

- **Target:** `#bibbi-work\:93da046f-46d8-44d8-9c5c-647ba995c0e9 > .css-196lorf[lang="nob"]`
  - **HTML:** `<h3 lang="nob" class="chakra-heading css-196lorf">Discosatan</h3>`
  - **Failure summary:** Fix all of the following: Value of lang attribute not included in the list of valid languages

- **Target:** `h3[lang="nno"]`
  - **HTML:** `<h3 lang="nno" class="chakra-heading css-196lorf">Kom ei jente gåande : roman</h3>`
  - **Failure summary:** Fix all of the following: Value of lang attribute not included in the list of valid languages

