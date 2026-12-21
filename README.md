# ROEH 111 — Website

**CMPA 4304 Senior Capstone | Project 02 | November 2026**
Built with HTML, CSS, and JavaScript.

**Current code release:** Far Above 4.0 — initial interaction improvements (December 20, 2026).

## What this project is about

ROEH 111 brings three different services together on one website. **Digital** will be for people who need a business website or help maintaining one. **Restore** covers inquiries about small property repairs and maintenance. **Life** shares free, Scripture-centered resources for reflection and Kingdom growth.

In Project 01, I built the foundation of the site and the main service pages. For Project 02, I have focused on making it easier for someone visiting for the first time to understand what is offered, find the right page, and know what to do next. I also added a searchable FAQ, a Life resource library, and improvements to the contact form, calculators, and mobile experience.

I am keeping the ROEH 111 identity and its three divisions. The main changes are about clarity and usability, not turning the project into something different.

## Explore the website

Start with `index.html`, or open these pages directly:

| Page | What you'll find |
| --- | --- |
| `index.html` | A quick introduction to Digital, Restore, and Life |
| `digital.html` | Website services, packages, and ongoing support |
| `restore.html` | Property upkeep, possible repair services, and the estimate process |
| `life.html` | ROEH Life's purpose and free faith-centered resources |
| `pricing.html` | Proposed starting prices and two budget calculators |
| `faq.html` | Common questions, with search and category filters |
| `resources.html` | Six free Scripture-centered reflection prompts |
| `contact.html` | One inquiry form that changes based on the service chosen |
| `about.html` | Why ROEH 111 exists and how we approach our work |
| `work.html` | Our own website redesign and how we plan to document work |
| `privacy.html` | A draft explanation of how inquiry information is handled |
| `404.html` | A page for broken or missing links |

The project also has `styles.css` for the design, `script.js` for interactive features, `config.js` for public configuration, and `assets/` for logos and images.

- Existing website: <https://josephparis28-hue.github.io/ROEH-111-Website/>
- GitHub repository: <https://github.com/josephparis28-hue/ROEH-111-Website>

## What the website can do right now

- **Navigation:** Visitors can move between the service pages, with a mobile menu for smaller screens.
- **Digital estimates:** The calculator starts with the Establish package at **$1,000**. The other proposed one-time website packages start at **$300** (Launch) and **$2,000** (Elevate).
- **Restore estimates:** The planning rate is **$85 per hour** for eligible single-technician work, with a **$149** minimum for qualifying jobs. The sample estimate displays **$456** for three hours and $175 in materials at supplier cost plus 15%.
- **FAQ and resources:** Visitors can search common questions and filter the six free Life resources without creating an account.
- **Contact:** The form shows different fields for Digital, Restore, or Life. The code connects to Formspree and includes feedback if submission fails.
- **Accessibility features:** The site includes labeled fields, keyboard focus styles, skip links, and reduced-motion support.

These prices are **proposed planning figures**, not guaranteed quotes or live offers. Restore availability, qualifications, licensing or insurance requirements, and service area must be confirmed before accepting work.

## What I changed from Project 01

The feedback I received encouraged me to keep the main pages easy to scan, use short summaries, and let visitors open a separate page when they want more details. I have used that approach in the homepage and the Digital, Restore, and Life pages. I've also made the language more conversational, fixed inconsistencies in the estimate displays, and kept the supporting information in the FAQ and detailed pages.

The three service areas, brand identity, approved price structure, and faith-centered direction remain in place. This is still a capstone prototype, so I am not presenting it as a finished commercial service.

## A note about the design

ROEH 111 uses the **Ocean Depth** look: navy and blue, teal accents, and a clean, readable layout. The headings use Poppins and the body uses Inter. I kept the design consistent so the three divisions feel connected even though they serve different needs.

---

**ROEH 111** — Practical. Dependable. Professional.

## Keeping navigation and interaction consistent

I wanted people to be able to find the same information whether they use the menu at the top or the links at the bottom. The header now gives quick access to Digital, Restore, Life, and Pricing, with a **More** menu for the other footer pages. Contact also has a visible **Get started** button. On phones, those links appear inside the mobile menu.

I also standardized button sizing, interaction feedback, and transition timing across the pages. The motion stays subtle, and people who prefer reduced motion can use the site without those effects. These are presentation changes.

## Project 02 accessibility and Lighthouse review (December 7, 2026)

The owner-supplied PageSpeed reports recorded Lighthouse mobile/desktop Performance 80/93 and Accessibility 92 on both. The 28-day field measures recorded LCP 4.8s/4.4s, CLS 1.47/0.52, and INP 446ms/99ms (mobile/desktop). These are historical metrics and do not measure this release.

This release retains relative navigation; adds canonical URLs, sitemap and robots metadata; improves reduced-motion visibility, and corrects Life's “mediation” to “meditation.” WAVE reports flagged contrast issues on section labels and fresh audits are still needed. Lighthouse ARIA/list findings also need element-level verification.

A Digital/Launch Formspree inquiry reached the verified receiving email on December 7, 2026 at 2:03 PM CST. Restore and Life inquiry delivery are not yet individually verified. No automated audit proves WCAG compliance.

## Interactive page journey

This revision retains the Ocean Depth color palette, the existing three divisions, service and pricing content, and all inquiry functionality. The homepage now introduces the services through a manual, keyboard-operable service showcase, followed by a scroll-guided service journey with direct chapter links. Digital, Restore, Life, Pricing, and About have in-page chapter menus that highlight the current section; the header includes a lightweight reading progress indicator. Animations are non-blocking and respect reduced-motion settings. No new external scripts, fonts, trackers, or framework dependencies are required.

## Far Above 4.0 — December 20, 2026

I am continuing to develop ROEH 111 beyond the original capstone design while keeping the three divisions connected through one purpose. The initial Far Above 4.0 changes were merged into the main branch in [pull request #3](https://github.com/josephparis28-hue/ROEH-111-Website/pull/3).

This update adds service-journey highlighting, subtle graphic lighting, button interaction feedback, and additional keyboard-focus styling. It also corrects the homepage Scripture link to open in a new tab. The original branding, graphics and Twelve Pillars remain in place. Motion enhancements respect reduced-motion preferences.

## Far Above 5.0 — Kingdom in Motion (planned)

My next goal is to give each section its own visual and motion identity without making the website harder to use. The planned work includes:

- Cinematic section transitions, purposeful lighting and a shared motion system.
- Responsive website demonstrations for Digital and architectural comparisons for Restore.
- Scripture-centered Kingdom transformation graphics, expanded Bible studies, reading plans and aligned short reflections for Life.
- Enhancements to the Seven Standards while preserving the Twelve Pillars unchanged.
- A single verified pricing configuration, improved estimates and guided inquiries.
- Consolidation of styles and scripts, removal of verified unused code, and comprehensive browser, accessibility and performance testing.

These are planned enhancements, not features already delivered. The pricing figures documented above remain proposed and need reconciliation before a commercial launch.

## Running and maintaining the website

Clone or download the repository and serve its root with a local static web server, such as VS Code Live Server or `python -m http.server 8000`. Open the local server in a browser. No package installation or build step is required for the existing static pages.

Keep public configuration in `config.js`; never put private credentials in client-side files. Before publishing changes, check navigation, Scripture links (NKJV, Blue Letter Bible, new tabs), calculators, form behavior, keyboard access, reduced motion, mobile layouts and browser console errors. Verify the GitHub Pages build after merging to `main`.

The latest full browser and unused-code audits are outstanding. The successful GitHub merge does not independently establish that the live Pages build has completed or that the website meets accessibility or performance targets.

## Far Above 5.0 development preview

This branch begins the wording and study-layout refinement across seven Bible studies. Scripture link destinations are retained. Shared study styling and defensive reading-plan checks are updated. Full-site redesign, browser testing and deployment verification remain outstanding.

### Far Above 5 development update
Core catalog rates and calculator formulas have been revised; package options bind to public configuration with static fallbacks. Digital and Restore now include illustrative interactive concepts. These are not client portfolio examples. Full browser, accessibility, pricing policy and performance validation remain release gates. Twelve Pillars content is retained.

## Far Above 5.0 release verification

Development includes revised pricing, shared chapter transitions, interactive division concepts, Scripture-linked studies and reading controls. Twelve Pillars are excluded from the new chapter effects. Run the release checks in GitHub Actions before merging. Browser checks are automated smoke tests, not a substitute for manual keyboard, screen-reader and visual review. Verify actual Formspree delivery separately without submitting real customer data in CI. Confirm pricing policies and service availability before commercial launch. Deploy by merging the reviewed branch to main; verify GitHub Pages afterward. Roll back by reverting the merge if necessary.

### Cleanup review
Consolidated study container, textarea, button and footer declarations. Shared JavaScript received a preliminary lexical reference review; this is not runtime coverage or a complete asset audit. Retain dynamic selectors and assets until browser coverage and reference checks establish that removal is safe.
