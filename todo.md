# Services Dropdown & Dedicated Pages

## Overview
Split the 4 service pillars into their own dedicated pages. Redesign services.html as an overview landing page with 4 teaser cards (each linking to a dedicated page). Add a hover dropdown to the "Services" nav item across all pages.

## File Plan

### New files (4 dedicated service pages)
- `service-market-entry.html`
- `service-business-development.html`
- `service-technical-due-diligence.html`
- `service-pmo-integration.html`

### Modified files
- `services.html` — redesigned as overview landing with 4 teaser cards
- `styles.css` — add nav dropdown hover styles
- `index.html` — update nav with dropdown
- `about.html` — update nav with dropdown
- `projects.html` — update nav with dropdown
- `contact.html` — update nav with dropdown

## Tasks

- [x] 1. Add dropdown CSS to styles.css (hover show/hide, positioning, transitions)
- [x] 2. Create shared nav snippet mentally (dropdown under "Services" with 4 links) — apply to services.html first
- [x] 3. Redesign services.html as overview landing page with 4 teaser cards linking to dedicated pages
- [x] 4. Create service-market-entry.html with full pillar content
- [x] 5. Create service-business-development.html with full pillar content
- [x] 6. Create service-technical-due-diligence.html with full pillar content
- [x] 7. Create service-pmo-integration.html with full pillar content
- [x] 8. Update nav in index.html, about.html, projects.html, contact.html with dropdown
- [x] 9. Review all pages and verify links

## Review
- Added `.services-nav-wrapper` CSS to styles.css: pure CSS hover dropdown with opacity/visibility transition and chevron rotation
- `services.html` redesigned as overview landing: hero → 2×2 card grid (Pillar 01–04) with teasers and "Explore →" links → conflict-free policy → CTA → footer
- Created 4 dedicated service pages, each with: "← All Services" back link, pillar number label, full two-column challenge/Rivium does layout, outcome bar, conflict-free policy, tailored CTA
- Nav dropdown added to all 7 pages (index, about, projects, contact, services, + 4 new service pages)
- Mobile menu unchanged — top-level "Services" link only

## Notes
- "Services" nav link remains clickable → goes to services.html overview
- Hover on "Services" reveals dropdown with 4 service names
- Mobile menu: top-level "Services" link only (no sub-items)
- Each dedicated page: pillar content + conflict-free policy + CTA + footer
- Teaser cards on overview: title, tagline, 2-3 bullet teasers, "Learn More" link
