# WCAG Violations Report for Energidepartementet

**Timestamp:** 2026-12-28T08:03:27.249Z
**URL:** [https://energidepartementet.no/](https://energidepartementet.no/)
**Total Violations:** 2

## Violation Details

### Elements must meet minimum color contrast ratio thresholds

- **Impact:** serious
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright
- **Tags:** cat.color, wcag2aa, wcag143, TTv5, TT13.c, EN-301-549, EN-9.1.4.3, ACT, RGAAv4, RGAA-3.2.1
- **Count:** 5

#### Affected Elements:

- **Target:** `h2:nth-child(5)`
  - **HTML:** `<h2>Kanskje noe for</h2>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.04 (foreground color: #777777, background color: #f6f3ec, font size: 11.3pt (15px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `h2:nth-child(7)`
  - **HTML:** `<h2>Pris</h2>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.04 (foreground color: #777777, background color: #f6f3ec, font size: 11.3pt (15px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `h2:nth-child(9)`
  - **HTML:** `<h2>Overføring</h2>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.04 (foreground color: #777777, background color: #f6f3ec, font size: 11.3pt (15px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `h2:nth-child(11)`
  - **HTML:** `<h2>Kontakt</h2>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.04 (foreground color: #777777, background color: #f6f3ec, font size: 11.3pt (15px), font weight: bold). Expected contrast ratio of 4.5:1

- **Target:** `footer`
  - **HTML:** `<footer> energidepartementet.no er et privateid domene og har ingen tilknytning til Energidepartementet, regjeringen eller staten. </footer>`
  - **Failure summary:** Fix any of the following: Element has insufficient color contrast of 4.04 (foreground color: #777777, background color: #f6f3ec, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `div`
  - **HTML:** `<div class="notice"> Dette er ikke Energidepartementet. Det ekte departementet finner du på <a href="https://www.regjeringen.no/no/dep/ed/" rel="noopener">regjeringen.no</a>. </div>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

