# WCAG Violations Report for Stjørdal kommune

**Timestamp:** 2027-01-02T08:51:51.667Z
**URL:** [https://www.stjordal.kommune.no/tjenester/varnesregionen-fellestjenester/varmed/](https://www.stjordal.kommune.no/tjenester/varnesregionen-fellestjenester/varmed/)
**Total Violations:** 2

## Violation Details

### Links must have discernible text

- **Impact:** serious
- **Description:** Ensure links have discernible text
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright
- **Tags:** cat.name-role-value, wcag2a, wcag244, wcag412, section508, section508.22.a, TTv5, TT6.a, EN-301-549, EN-9.2.4.4, EN-9.4.1.2, ACT, RGAAv4, RGAA-6.2.1
- **Count:** 4

#### Affected Elements:

- **Target:** `a[data-id="1993"]`
  - **HTML:** `<a href="https://www.facebook.com/Stjordalkommune/" target="_blank" data-id="1993" class="external-link external"><span><span class="img"></span><span class="text">Følg oss på Facebook</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[data-id="1994"]`
  - **HTML:** `<a href="https://twitter.com/Stjordalkommune" data-id="1994" class="external-link external"><span><span class="img"></span><span class="text">Følg oss på Twitter</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[data-id="1997"]`
  - **HTML:** `<a href="https://www.linkedin.com/company/stj-rdal-kommune/" target="_blank" data-id="1997" class="external-link external"><span><span class="img"></span><span class="text">Følg oss på LinkedIn</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…

- **Target:** `a[data-id="1998"]`
  - **HTML:** `<a href="https://www.instagram.com/stjordal_kommune" target="_blank" data-id="1998" class="external-link external"><span><span class="img"></span><span class="text">Følg oss på Instagram</span></span></a>`
  - **Failure summary:** Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attr…


### All page content should be contained by landmarks

- **Impact:** moderate
- **Description:** Ensure all page content is contained by landmarks
- **Source:** Page content
- **Help URL:** https://dequeuniversity.com/rules/axe/4.14/region?application=playwright
- **Tags:** cat.keyboard, best-practice, RGAAv4, RGAA-9.2.1
- **Count:** 3

#### Affected Elements:

- **Target:** `.footer-sole`
  - **HTML:** `<div class="footer-sole">`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#vFact_audioFrame, #vfact_testaudio`
  - **HTML:** `<audio id="vfact_testaudio" controls=""> not supported</audio>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

- **Target:** `#vFact_audioFrame, h1`
  - **HTML:** `<h1>Her er framen</h1>`
  - **Failure summary:** Fix any of the following: Some page content is not contained by landmarks

