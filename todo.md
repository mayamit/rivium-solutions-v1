# Homepage Restructure — Liene's Feedback

Backup taken first: `backups/2026-11-29-homepage/` (index.html, styles.css, script.js, projects.html, todo.md)

## New homepage order
1. Case study carousel (replaces the hero)
2. "25+ years delivering…" (unchanged)
3. Why Rivium closing lines + short Tejal profile + link to About
4. What Rivium Brings + Four Integrated Service Pillars (moved down)
5. Discuss Your Project / Book Intro Call (unchanged)
6. Footer (unchanged)

Removed: Hero ("Guided by clarity…" + ripples image), "Where Execution Risk Escalates", Why Rivium checklist (5 ticks)

## Todo
- [x] Back up affected files
- [x] index.html: delete the hero section
- [x] index.html: add the carousel section at the top: 6 slides in Selected Work order (Featured €40–45M CAPEX → pilot to full-scale → European market entry → delivery & cost structure → €10–35M projects → €10–600M treatment assets), each with title, service tags and "Read more" → `projects.html#case-6`, `#case-1` … `#case-5`
- [x] All 6 slides use the featured card look (ripples image, blue overlay, white text), so they are the same size and the page doesn't jump
- [x] Small dots under the carousel to show position (clickable)
- [x] Hover on a slide: image zooms slightly, "Read more" arrow slides right, and the case's Outcome (from Selected Work, first sentence) slides up under the title. On phones/tablets (no hover) the outcome is always shown
- [x] script.js: ~15 lines to show the next slide every 3 seconds, loop back to the first, pause while the mouse is over it
- [x] styles.css: a few lines for the slide fade
- [x] index.html: delete "Where Execution Risk Escalates"
- [x] index.html: replace Why Rivium with: the two closing lines ("Few advisory firms…" / "Rivium operates where projects succeed or fail — in execution."), then Tejal's photo, name, "Founder & Principal", the first two sentences of the About bio, and "Read Tejal's full profile →" (about.html)
- [x] index.html: move "What Rivium Brings" + "Four Integrated Service Pillars" below the profile
- [x] styles.css: add `scroll-margin-top` to the case sections so "Read more" doesn't land with the heading hidden under the fixed header
- [x] Check in browser (live site): desktop + mobile, carousel timing, every "Read more" link

## Open points (defaults above, tell me if you want otherwise)
- Why Rivium checklist: removed (overlaps with "25+ years" and Tejal's profile)
- "What Rivium Brings" intro: moves down with the service pillars as their intro
- "Discuss Your Project" closing band: kept as the contact ending

## Review
- index.html: hero and "Where Execution Risk Escalates" removed. New order: case study carousel → 25+ years → Why Rivium lines + Tejal profile → What Rivium Brings → Four Service Pillars → Discuss Your Project → footer.
- Carousel: 6 slides in Selected Work order, all in the featured card style, each "Read more" → projects.html#case-N. Slides are stacked in one grid cell so the height never jumps.
- Hover: image zoom, arrow nudge, and the Outcome line slides up. On touch devices the outcome is always shown.
- Outcomes are word-for-word from Selected Work. Case 1 uses its first sentence; case 3 uses its second sentence (the one with the ~25% figure), as shown in the table we agreed.
- Why Rivium: 5-tick checklist removed; the two closing lines kept above a white profile card (photo, name, title, first two About sentences, "Read Tejal's full profile" → about.html).
- script.js: ~40 lines for the carousel (3s timer, loop, clickable dots, pause on hover or keyboard focus).
- styles.css: carousel fade, dots, hover outcome, and scroll-margin on case sections so "Read more" lands below the fixed header (also helps the Selected Work page's own card links).
- Checks done: script.js syntax OK; div/section/link tags balanced.
- Pushed to mayamit repo only (origin). First live view showed all 6 slides on top of each other: browsers kept the old cached styles.css/script.js. Fixed by adding ?v=2 to both links in index.html.
- Live check after fix: one slide at a time, advances every 3s, 6 dots, hover reveals outcome, profile card OK, phone width OK with no sideways scroll, all 6 "Read more" targets exist and case-3 lands with its heading below the menu.
- Follow-up: moved "25+ years" below Tejal's profile; swapped backgrounds (profile white with light-blue card, 25+ light blue) to keep sections alternating.
- Follow-up: removed "25+ years" (repeated the profile). "What Rivium Brings" now light blue with no bottom padding so it flows into the pillars.
- Follow-up: "Few advisory firms…" now reads "Few advisory firms in water and environmental technology operate consistently…".

---

# English Only — Remove Language Options

## Plan
- [x] Remove Google Translate script + hidden element from all 9 HTML pages
- [x] Remove desktop language dropdown + mobile language buttons from all 9 pages
- [x] Remove tagline translations (data-no/nl/de) on index.html
- [x] Delete French bio block on about.html
- [x] Remove language/translate code from script.js (keep mobile menu etc.)
- [x] Remove language selector + Google Translate CSS from styles.css
- [x] Verify no leftover references; check pages render

## Review
- Site is now English only. Removed from all 9 pages: Google Translate script, hidden translate element, desktop language dropdown (globe / EN), mobile EN/NO/DE/NL/FR buttons.
- index.html: removed the tagline's NO/NL/DE translations.
- about.html: deleted the hidden French bio; English bio is now a plain block.
- script.js: removed the Google bar-hiding code and language switching (~245 lines). Mobile menu and other behaviour unchanged.
- styles.css: removed language selector + Google Translate CSS (~160 lines).
- Checks: no leftover language references, script.js parses, div tags balanced on every page, header screenshot looks correct.
- Net: ~880 lines removed, no English content changed. Not committed or pushed yet.

---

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
