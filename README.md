# Galaxy Fans: A Star Wars Fan Atelier

Luxury redesign of the Galaxy Fans tribute site. Near-black canvas, champagne-gold
hairlines, Cormorant Garamond display type, and cinematic GSAP scroll choreography.

## Stack

- [React 19](https://react.dev) + TypeScript on [Vite](https://vitejs.dev)
- [Motion](https://motion.dev) (`motion/react`) for entrances, reveals, and
  spring hover physics
- [GSAP + ScrollTrigger](https://gsap.com) for the pinned horizontal character
  gallery and the timeline scrub
- [Tailwind CSS v4](https://tailwindcss.com) (via `@tailwindcss/vite`)
- [Lenis](https://lenis.darkroom.engineering) smooth scrolling
- Self-hosted fonts via Fontsource (Cormorant Garamond + Outfit Variable)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # type-checks then outputs to dist/
```

## Deploy

Vercel auto-detects Vite: import the repo, accept the defaults
(build command `npm run build`, output directory `dist`), and deploy.

## Motion policy

The cinematic layer (entrances, pinned gallery, saber ignitions, timeline
scrub) runs regardless of the OS `prefers-reduced-motion` flag, by explicit
product decision. All motion is transform/opacity only.

## Disclaimer

An unofficial fan tribute. Not affiliated with Lucasfilm, Disney, or the
official Star Wars brand.
