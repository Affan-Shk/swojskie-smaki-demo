# Swojskie Smaki — Luxury Restaurant Website

An editorial, black/white/gold redesign for **Swojskie Smaki** in Wrocław. Built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide React.

> **Positioning note:** This design repositions Swojskie Smaki as an upscale, Michelin-adjacent dining room (89 zł pork chops, 10% discretionary service charge, "last seating 21:30" language). That's a deliberate brand decision the restaurant owner should confirm — the previous version of this site (and the restaurant's real-world identity, as briefed originally) was an affordable, homestyle family restaurant. If the actual menu, prices, and service style don't match this aesthetic, guests will feel misled before they sit down. Update `src/lib/data.ts` to match whatever positioning is actually true before launch.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
src/
  app/
    layout.tsx          — root layout, SEO metadata, JSON-LD schema
    page.tsx             — assembles all sections
    globals.css           — design tokens: black/white/gold palette, Playfair Display + Inter, glass utilities
  components/
    Navbar.tsx            — sticky glass nav, full-screen mobile menu
    Hero.tsx              — full-screen cinematic hero with image zoom-in entrance
    Philosophy.tsx         — editorial image + numbered philosophy points (replaces "About")
    SignatureDishes.tsx    — alternating large-photography editorial layout (no cards)
    Testimonials.tsx        — auto-rotating pull-quote section on a paper-toned panel
    MenuSection.tsx          — menu typeset like a printed tasting menu — the signature element
    Gallery.tsx               — asymmetric editorial image grid with hover captions
    Visit.tsx                  — split map + glass info panel
    Reservation.tsx             — glassmorphism reservation form over a cinematic image
    Footer.tsx                   — editorial footer
    PageLoader.tsx                — cinematic entrance animation
    Reveal.tsx                     — scroll-reveal wrapper (IntersectionObserver-based)
    GoldLine.tsx                    — the recurring "drawn-in" gold hairline motif
  lib/
    data.ts                — all restaurant content: dishes, menu, hours, testimonials
```

## Design System

- **Colors:** Ink Black `#0B0B0A`, Off-White `#F7F5F0`, Champagne Gold `#C6A75C`, Hairline Grey `#2A2A28`
- **Typography:** Playfair Display (display/serif, used large and restrained) paired with Inter at wide tracking for labels and body copy
- **Signature element:** the menu is typeset like a real printed tasting menu — hairline rules, italic section titles, folio-style numerals — rather than generic pricing cards
- **Motion:** a single orchestrated hero entrance (image zoom + staggered text), scroll-drawn gold hairlines, and restrained `whileInView` reveals throughout — no scattered or repetitive animation
- **Glassmorphism:** used in exactly two places, deliberately — the sticky nav and the reservation panel — not applied indiscriminately

## Customizing Content

All copy, dish descriptions, menu items, prices, and testimonials live in **`src/lib/data.ts`**.

## Images

Placeholder photography is sourced from Unsplash. Replace every URL in `data.ts`, `Hero.tsx`, `Philosophy.tsx`, and `Reservation.tsx` with real photography of the restaurant before launch — stock food photography is the fastest way to undercut a luxury aesthetic.

## Notes

- The reservation form simulates submission. Wire `handleSubmit` in `Reservation.tsx` to a real booking backend.
- The map embed in `Visit.tsx` needs no API key (text-query embed). Swap in the Google Maps Embed API for a pinned, branded map.
- Update `metadataBase` and the Open Graph image in `layout.tsx` once there's a live domain.
