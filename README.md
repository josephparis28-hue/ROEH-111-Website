# ROEH 111

**Building for the Kingdom of Heaven**

Create. Restore. Grow.

ROEH 111 brings three divisions together with one purpose: serving people through technology, property care and Scripture-centered resources. Jesus Christ is our foundation, and God's Word guides our work.

[Visit the website](https://josephparis28-hue.github.io/ROEH-111-Website/)

## Our divisions

| Division                                                                     | Purpose                                                                 |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| [Digital](https://josephparis28-hue.github.io/ROEH-111-Website/digital.html) | Websites, technology and ongoing digital support.                       |
| [Restore](https://josephparis28-hue.github.io/ROEH-111-Website/restore.html) | Repairs, property maintenance and improvements.                         |
| [Life](https://josephparis28-hue.github.io/ROEH-111-Website/life.html)       | Free Bible studies, reflections and resources for living by God's Word. |

Our Twelve Pillars of Purpose express biblical principles, and our Twelve Standards of Excellence describe their practical application. Jesus Christ alone is the foundation. Each pillar and standard includes an NKJV Scripture reference linked to Blue Letter Bible.

## Website features

- Responsive navigation, interactive project planners and property exploration and section-based page journeys.
- Service packages, pricing comparisons, itemized planning calculators and locally saved estimates. One-time project costs are separated from optional monthly care.
- Division-specific inquiry forms connected to Formspree.
- Division-specific common questions and Scripture-centered resources.
- Twelve introductory Scripture resources paired with twelve Bible studies, with 7-, 21- and 40-day reading plans, progress tracking, personal notes, reading-size controls and print support.
- NKJV Scripture references linked to Blue Letter Bible.
- Keyboard focus styles, skip links, reduced-motion support and responsive layouts.

Pricing is proposed for planning purposes. Final scope, costs and service availability are confirmed before paid work begins. Life resources are free. Illustrative design concepts are not completed client work.

## Website structure

| Files                                                                                                                                                                                                                                                                                                      | Purpose                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `index.html`                                                                                                                                                                                                                                                                                               | Homepage                                                                          |
| `digital.html`, `restore.html`, `life.html`                                                                                                                                                                                                                                                                | Division pages                                                                    |
| `pricing.html`, `contact.html`                                                                                                                                                                                                                                                                             | Estimates and inquiries                                                           |
| `about.html`                                                                                                                                                                                                                                                                                               | Organization, co-owners Joseph and Natalie Paris, and purpose                     |
| `receiving-the-holy-spirit.html`, `water-baptism.html`, `speaking-in-tongues.html`, `renewing-the-mind.html`, `deliverance.html`, `dreams.html`, `divine-healing.html`, `biblical-prosperity.html`, `living-by-faith.html`, `kingdom-of-heaven.html`, `spiritual-authority.html`, `end-time-prophecy.html` | Bible studies                                                                     |
| `privacy.html`, `404.html`                                                                                                                                                                                                                                                                                 | Privacy and missing-page information                                              |
| `assets/styles/`                                                                                                                                                                                                                                                                                           | Site, atmospheric design, visual system and study styles                          |
| `assets/scripts/`                                                                                                                                                                                                                                                                                          | Navigation, atmospheric and visual interactions, study and planning functionality |
| `assets/scripts/config.js`                                                                                                                                                                                                                                                                                 | Public pricing and inquiry configuration                                          |
| `assets/brand/`                                                                                                                                                                                                                                                                                            | Brand marks                                                          |
| `assets/images/headers/`                                                                                                                                                                                                                                                                                   | Cinematic page heading backgrounds                                                |
| `assets/images/branches/`                                                                                                                                                                                                                                                                                  | Three shared branch images used on the homepage and corresponding division pages  |
| `assets/images/portfolio/`                                                                                                                                                                                                                                                                                 | Actual portfolio screenshots, separate from illustrations                         |
| `sitemap.xml`, `robots.txt`                                                                                                                                                                                                                                                                                | Search engine discovery                                                           |
| `tests/`, `.github/workflows/`                                                                                                                                                                                                                                                                             | Automated release checks                                                          |

Public HTML routes intentionally remain at the repository root to preserve existing links, SEO and saved reading-plan progress. Only code and image assets move into categorized directories. Legacy `work.html`, `faq.html` and `resources.html` URLs redirect to consolidated content. Old study filenames redirect to the descriptive study URLs, preserving lesson anchors and query strings. Browser-saved progress continues to use the original study identifiers. All Life resources are on `life.html`.

## Local development

The website uses HTML, CSS and JavaScript and is hosted on GitHub Pages. No framework or build step is required to serve the website.

Clone the repository:

```bash
git clone https://github.com/josephparis28-hue/ROEH-111-Website.git
cd ROEH-111-Website
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. VS Code Live Server is also suitable.

## Maintenance

Keep pricing and public inquiry settings in `assets/scripts/config.js`. When changing prices, update the corresponding static HTML fallback values and service terms. Never store private credentials or account tokens in client-side code.

Maintain consistent navigation, typography, Living Kingdom color architecture, spacing and accessible interactions across all pages. Preserve Scripture references, study content, the Twelve Pillars and Twelve Standards when making presentation changes.

Study notes and reading progress are stored locally in the visitor's browser. Review the privacy page and verify inquiry delivery before accepting customer information.

## Testing and publishing

Run `python3 tools/check_site.py` with Python 3.10 or newer and Node installed. It checks internal links, IDs, Scripture destinations, study counts, JavaScript syntax, and missing or unreferenced site assets.

The single browser suite (`tests/release-check.cjs`) is shared by local and hosted checks. With Playwright and @axe-core/playwright installed, start a local HTTP server on port 8080 and run `node tests/release-check.cjs`. Set `CHROMIUM_EXECUTABLE_PATH` if using a system Chromium.

GitHub Actions runs these checks and automated Chromium checks at small-phone, mobile, tablet and desktop widths, with normal and reduced motion, including accessibility scans, calculator checks and study progress and journal tests.

Before publishing:

- Review navigation, internal links, Scripture links and responsive layouts.
- Verify calculators, pricing consistency and inquiry form delivery.
- Test keyboard navigation, reduced motion and accessibility.
- Check browser errors, performance and visual consistency.
- Review the release checks, publish through the main branch and verify the live GitHub Pages website.

Lighthouse logs a warning when a page scores below 90 for performance. Its hosted-runner scores can vary, so inspect reports for regressions rather than relying only on a green workflow badge. Automated checks supplement manual testing; they do not establish full accessibility compliance or guarantee successful deployment.

[GitHub Actions](https://github.com/josephparis28-hue/ROEH-111-Website/actions) · [Live website](https://josephparis28-hue.github.io/ROEH-111-Website/)

---

**ROEH 111 — Practical. Dependable. Professional.**

### Visual experience

`assets/scripts/visual-system.js` and `assets/styles/visual-system.css` provide shared procedural SVG scenes, scroll-responsive architectural layers and study pathways. The artwork is symbolic, not verified imagery of Heaven. Content remains available without JavaScript; reduced-motion preferences disable decorative motion. Keep new scenes lightweight and test contrast, navigation and responsive layouts before publishing.

### Inquiry delivery checks

Test Digital, Restore and Life separately using nonsensitive test details. Confirm submissions in Formspree and the notification inbox, both locally and on the published website. A Digital/Launch inquiry was recorded as delivered on December 7, 2026; Restore and Life delivery still require confirmation. Review service area, privacy practices and operational readiness before accepting customer information.

### Portfolio and image accuracy

The two Digital portfolio images are WebP copies of actual homepage screenshots taken December 22, 2026. Each card links to the corresponding public website. Update the screenshot and its caption when refreshing a preview. The service imagery is conceptual artwork, not evidence of completed work, endorsements or results. Add Restore project photos only when genuine images are available and permission to display them is confirmed. About Joseph uses his public portfolio as its source; verify any additional credentials, affiliations or claims before publishing.

### Far Above 5.1 — organized assets and branch imagery

A shared color-matched atmospheric material system uses new optimized symbolic photographs, restrained light and glass effects, and heading-only dimensional overlays. The twelve paired pillar/standard nodes link to accessible details and illuminate related pathways. The three branch feature images are shared by the homepage and the relevant branch page; existing service illustrations and actual portfolio screenshots are preserved. Generated branch and header imagery is illustrative and is not evidence of completed work.

### Living Kingdom — Far Above 6.0

Digital uses the approved Global Connection — From Creation to Connection artwork; Restore uses From Barren to Flourishing. The images are conceptual representations of the divisions, not actual network coverage or completed projects. The same optimized WebP artwork appears in the homepage showcase, division headings and branch feature cards. The existing Life artwork, Bible studies, Twelve Pillars and Standards and actual portfolio screenshots remain unchanged. Shared branch design tokens, atmospheric backgrounds, lightweight transitions and reduced-motion styles coordinate the experience across content pages. Existing service illustrations remain in place until individual replacements have been approved.

Release the candidate only after successful release checks, Lighthouse review and manual rendered inspection. Confirm the contact provider and inbox delivery separately; automated form tests intercept submissions and do not send real inquiries.
