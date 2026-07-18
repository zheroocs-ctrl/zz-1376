# The Wave — Design System

Mediterranean fine-dining restaurant inside Arlington Boutique Hotel, Craiova.
Chef Thanos Pantelidis. Greek & Italian essence. Bilingual RO/EN.

## Mood
Dark, intimate, premium lounge. Warm candlelit ambiance meets coastal Mediterranean
elegance. Editorial, cinematic, confident. Not flashy — refined.

## Color
- `--ink`: #0B0F14 (near-black navy base background)
- `--ink-2`: #11171F (raised surfaces / cards)
- `--ink-3`: #1A222C (borders, hover surfaces)
- `--sand`: #EDE6D8 (primary text on dark, warm off-white)
- `--sand-dim`: #A9A395 (muted text)
- `--gold`: #C6A15B (primary accent — brass/gold)
- `--gold-bright`: #E0BE7B (hover / highlights)
- `--wave`: #2E6E7E (deep teal — secondary Mediterranean accent, used sparingly)
- Gold for emphasis, dividers, key CTAs. Teal only as rare secondary accent.

## Typography
- Display/Headings: **Cormorant Garamond** (elegant serif), weights 500/600, tight leading, generous size.
- Body/UI: **Poppins** (weights 300/400/500).
- Eyebrow labels: Poppins, uppercase, letter-spacing 0.22em, gold, small.
- Big hero title in Cormorant, mixed-case, ~clamp(3rem, 8vw, 7rem).

## Layout
- Max content width 1200px, generous vertical rhythm (sections py ~120px).
- Asymmetric section compositions; overlapping image + text blocks.
- Thin gold hairline dividers and small wave glyph separators.
- Rounded corners minimal (2–6px) — keep it sharp/editorial, not bubbly.

## Backgrounds
- Base deep ink with very subtle radial gradient glow (warm) top-center.
- Faint grain/noise overlay for texture. Subtle repeating wave-line SVG motif in
  section dividers.

## Motion (Motion / framer-motion)
- One orchestrated page-load: staggered fade-up reveals on hero.
- Scroll-in reveals (fade + 16px up) for sections via whileInView, once.
- Gentle image hover zoom (scale 1.03) in gallery. Keep subtle.

## Components
- Nav: fixed, transparent over hero → solid ink with blur after scroll. RO/EN toggle
  + gold "Rezervă / Reserve" button.
- Buttons: primary = gold fill, ink text; ghost = gold hairline border, gold text.
- Cards: ink-2 surface, 1px ink-3 border, gold hairline top accent on hover.
- Menu items: name + dotted leader + price, description in sand-dim.
- Reservation form: dark inputs, gold focus ring.

## Bilingual
Client-side language toggle (RO default, EN). All copy stored in a dictionary keyed
by `ro`/`en`. Persist choice in localStorage.

## Facts (real)
- Address: Strada Brazda lui Novac 79E, 200690 Craiova
- Phone: 0746 494 835 (also 0733 466 806 reservations)
- Email: restaurantwave@yahoo.com
- Hours: open daily, closes 22:00
- Rating: 5.0 (130 Google reviews)
- Inside Arlington Boutique Hotel. Chef Thanos Pantelidis. Live cooking weekends.
