# Section spec — Maison Spice

Build top to bottom. One component per row in `src/components/`. Content comes from `src/data/site.ts`. The page is dark-first; use cream sections (`bg-cream text-char`) for rhythm where noted.

| # | Component | What it must do |
|---|-----------|-----------------|
| — | `Nav.astro` | Floating dark-glass pill: "MS" monogram · links · live **Open now / Opens at 7 PM** badge (computed from `hours` in Asia/Kolkata) · "Reserve". Mobile: full-screen charcoal overlay; Esc/link closes; focus trapped. |
| 000 | `Hero.astro` | Full-bleed `hero-dining-room.jpg`, slow scale-in, warm vignette and a faint saffron glow. Headline with italic second line rising on load. CTAs. Hours label under CTAs. Concept badge. |
| 001 | `Story.astro` | Eyebrow `001 • Our story`. Word-by-word reveal statement next to `gallery-spices.jpg`. Three stat counters; caption "Figures are illustrative". |
| 002 | `Menu.astro` | **Cream section.** Eyebrow `002 • The menu`. Accessible tabs for each `menu` section; tab image crossfades on change. "Veg only" toggle filters dishes. Each dish row: veg/non-veg mark (green square-dot / brown triangle per Indian convention), name, chef's-pick star, description, spice level (0–3 small chilli icons with `aria-label`), price "₹780" with "illustrative" note at section foot. `menuNote` under the list. |
| 003 | `Tasting.astro` | Eyebrow `003 • Tasting menu`. Split: `tasting-plate.jpg` with slow parallax; right: headline, body, seven courses as a numbered vertical list that reveals one by one, two price cards (veg / non-veg, per person, illustrative), CTA to reserve with "Tasting menu" preselected. |
| 004 | `Experience.astro` | Eyebrow `004 • The room`. Stacked overlapping images (`interior-main.jpg`, `interior-table.jpg`) with parallax offsets; serif headline; body. |
| 005 | `PrivateDining.astro` | Eyebrow `005 • Private dining`. Rounded panel with `private-dining.jpg`, points with saffron ticks, CTA "Enquire about an event" → WhatsApp with prefilled text. |
| 006 | `Gallery.astro` | Eyebrow `006 • From the kitchen`. Three-image asymmetric grid (`gallery`); click opens a lightbox `<dialog>` with prev/next and Esc. |
| 007 | `Reviews.astro` | Eyebrow `007 • Guest notes`. Large italic quotes carousel; label "Illustrative guest reviews". |
| 008 | `Reserve.astro` | Eyebrow `008 • Reserve`. Over `reserve-table.jpg` with dark overlay: form card with date (no past dates), service (Lunch/Dinner) → time chips from `reservation.times`, guests stepper 1–10 (choosing more shows a note linking to private dining), occasion, name, phone, dietary notes, "Tasting menu" checkbox. Validation inline. Submit via `fetch` to `PUBLIC_FORM_ENDPOINT` if set, else open WhatsApp with a formatted booking message. Success state. |
| 009 | `Visit.astro` | Eyebrow `009 • Find us`. Address, phone, email, hours per service, live open/closed badge, directions link, Instagram. |
| 010 | `Faq.astro` | Eyebrow `010 • Good to know`. Numbered `<details>` accordion. |
| — | `Footer.astro` | Large "Maison Spice" wordmark, links, concept note, "Website by Smanv Info Tech", © year. |

## Quality bar
- Mobile first; test at 360, 390, 768, 1024, 1280, 1440
- No text under 12px; AA contrast on both dark and cream sections
- Every image via `astro:assets` `<Image>`; hero eager, rest lazy
- Keyboard-usable tabs, toggle, lightbox, carousel, accordion, form, menu, with correct ARIA
- Motion warm and slow; off under reduced motion
- Lighthouse mobile ≥ 90 in all four categories
