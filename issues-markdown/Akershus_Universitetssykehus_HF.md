# WCAG Violations Report for Akershus Universitetssykehus HF

**Timestamp:** 2027-01-02T08:46:49.939Z
**URL:** [https://ocher.no/](https://ocher.no/)
**Total Violations:** 2

## Violation Details

### Links must be distinguishable without relying on color

- **Impact:** serious
- **Description:** Ensure links are distinguished from surrounding text in a way that does not rely on color
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright
- **Tags:** cat.color, wcag2a, wcag141, TTv5, TT13.a, EN-301-549, EN-9.1.4.1, RGAAv4, RGAA-10.6.1
- **Count:** 6

#### Affected Elements:

- **Target:** `a[rel="attachment wp-att-1130"]`
  - **HTML:** `<a href="https://ocher.no/final-program-for-ocher-2025/program-12th-ocher-2025/" rel="attachment wp-att-1130">Program 2025</a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 2.27:1 with the surrounding text. (Minimum contrast is 3:1, link text: #b6412f, surrounding text: #333333) The link has no styling (such as underline) to distinguish it …

- **Target:** `p:nth-child(2) > a`
  - **HTML:** `<a href="https://app.checkin.no/event/72322/ocher-2025">registration is open here</a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 2.27:1 with the surrounding text. (Minimum contrast is 3:1, link text: #b6412f, surrounding text: #333333) The link has no styling (such as underline) to distinguish it …

- **Target:** `#post-1109 > .entry-content > p:nth-child(1) > a`
  - **HTML:** `<a href="https://forms.office.com/e/Bz1UNRk8Rn">here</a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 2.27:1 with the surrounding text. (Minimum contrast is 3:1, link text: #b6412f, surrounding text: #333333) The link has no styling (such as underline) to distinguish it …

- **Target:** `p:nth-child(3) > a:nth-child(2)`
  - **HTML:** `<a href="https://www.mmu.ac.uk/about-us/faculties/health-and-education/staff/profile/professor-alison-pilnick">Alison Pilnick</a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 2.27:1 with the surrounding text. (Minimum contrast is 3:1, link text: #b6412f, surrounding text: #333333) The link has no styling (such as underline) to distinguish it …

- **Target:** `p:nth-child(3) > a:nth-child(3)`
  - **HTML:** `<a href="https://www.dnbm.univr.it/?ent=persona&amp;id=1174">Lidia del Piccolo</a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 2.27:1 with the surrounding text. (Minimum contrast is 3:1, link text: #b6412f, surrounding text: #333333) The link has no styling (such as underline) to distinguish it …

- **Target:** `p:nth-child(3) > a:nth-child(4)`
  - **HTML:** `<a href="https://www.med.uio.no/klinmed/personer/vit/paalgul/index.html">Pål Gulbrandsen</a>`
  - **Failure summary:** Fix any of the following: The link has insufficient color contrast of 2.27:1 with the surrounding text. (Minimum contrast is 3:1, link text: #b6412f, surrounding text: #333333) The link has no styling (such as underline) to distinguish it …


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 1

#### Affected Elements:

- **Target:** `#cookie-law-info-bar`
  - **HTML:** `<div id="cookie-law-info-bar" data-nosnippet="true" style="background-color: rgb(255, 255, 255); color: rgb(0, 0, 0); font-family: inherit; bottom: 0px; position: fixed; display: block;">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

