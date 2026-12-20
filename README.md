# ROEH 111 — Project 02 Website

**CMPA 4304 Senior Capstone | Project 02 | November 2026**
Built with HTML, CSS, and JavaScript.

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
