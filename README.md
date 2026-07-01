# EigenCore — Landing

Marketing landing page for **EigenCore**, a full-spectrum AI consultancy.
Dark, pixel-art flavored, animation-rich, and built to be fast and easy to
maintain.

> **Real AI, all the way to production.**

---

## Tech stack

| Layer            | Choice                                                    |
| ---------------- | -------------------------------------------------------- |
| Framework        | [Astro](https://astro.build) (static output, SEO-first)  |
| Runtime / PM     | [Bun](https://bun.sh)                                     |
| Language         | TypeScript (strict)                                       |
| Styling          | [Tailwind CSS v4](https://tailwindcss.com) (`@theme` tokens) |
| Scroll / motion  | [GSAP](https://gsap.com) + ScrollTrigger, [Lenis](https://lenis.darkroom.engineering) |
| Icons            | [astro-icon](https://www.astroicon.dev) + Pixelarticons + Logos (Iconify) |
| Fonts            | Space Grotesk (display) + Hanken Grotesk (body), self-hosted via Fontsource |

No backend — the site is fully static. CTAs go to email / a scheduling link.

---

## Getting started

Requires **[Bun](https://bun.sh)** (v1.3+). No Node install needed.

```bash
# install dependencies
bun install

# start the dev server (http://localhost:4321)
bun run dev
```

> **Heads up — animations & Reduce Motion:** the site honors
> `prefers-reduced-motion`. If macOS **System Settings → Accessibility → Display →
> Reduce Motion** is ON, the background animation and scroll reveals render
> static. Turn it off to preview the motion.

### Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `bun run dev`     | Start the local dev server (hot reload)  |
| `bun run build`   | Build the static site to `dist/`         |
| `bun run preview` | Preview the production build locally      |

---

## Project structure

```
src/
├── config/
│   └── site.ts            # name, contact, socials, nav, CTAs  ← edit content here
├── styles/
│   └── global.css         # design tokens (@theme), reveal/lenis CSS, keyframes
├── layouts/
│   └── Base.astro         # <head>/SEO + global animated background
├── lib/
│   └── sprites.ts         # pixel-art sprite bitmaps
├── components/
│   ├── ui/                # Button, Badge, Container (reusable primitives)
│   ├── PixelField.astro   # canvas background animation (bouncing pixels)
│   ├── PixelSprite.astro  # renders a sprite bitmap as crisp SVG
│   ├── ScrollFX.astro     # scroll engine (Lenis + GSAP): reveal/count/draw/parallax
│   ├── Nav / Hero / ClientLogos / Stats / Services /
│   │   Integrations / Platform / UseCases / Team / CTA / Footer
│   └── ...
└── pages/
    └── index.astro        # page composition (section order)
```

---

## Customizing

Everything is centralized so common changes touch **one file**:

- **Colors, fonts, radii** → `src/styles/global.css` (the `@theme` block).
  Tokens are semantic (`accent`, `accent-soft`, `accent-deep`, `ink`, `base`…),
  so swapping the whole palette means editing a handful of values. The background
  animation reads these same tokens at runtime.
- **Copy, links, email, socials, nav** → `src/config/site.ts`.
- **Buttons / badges look** → `src/components/ui/`.
- **Pixel sprites** → add a bitmap to `src/lib/sprites.ts` and render it with
  `<PixelSprite rows={sprites.myThing} />`.

### Scroll effects (reusable via data-attributes)

Handled by `ScrollFX.astro`. Add these attributes to any element:

| Attribute                | Effect                                             |
| ------------------------ | -------------------------------------------------- |
| `data-reveal`            | Fades + rises into view (batched, staggered)       |
| `data-count` `data-suffix` | Animated number counter                          |
| `data-draw`              | SVG line "draws in" (needs `pathLength="1"`)        |
| `data-parallax="-16"`    | Parallax translate on scroll (value = `yPercent`)  |

All effects are bidirectional (reverse when scrolling back up) and disabled under
Reduce Motion.

---

## Deployment

Static output (`dist/`) — deploys anywhere. Target is **Firebase Hosting**:

```bash
bun run build
# firebase deploy   (once Firebase Hosting is configured)
```

---

## Roadmap / TODO

- [ ] Bilingual EN/ES (i18n toggle)
- [ ] Real client logos (SVG) in `ClientLogos`
- [ ] Real team names / bios / photos in `Team`
- [ ] Real scheduling link (Calendly/Cal.com) + Instagram URL in `site.ts`
- [ ] Replace placeholder metric(s) flagged in code
- [ ] Mobile nav (hamburger) + responsive polish
- [ ] Firebase Hosting config + deploy

---

© EigenCore. All rights reserved.
