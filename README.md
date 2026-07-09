# Galaxy Fans: A Star Wars Fan Atelier

Luxury redesign of the Galaxy Fans tribute site. Near-black canvas, champagne-gold
hairlines, Cormorant Garamond display type, and cinematic GSAP scroll choreography.

## Stack

- [Vite](https://vitejs.dev) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) (via `@tailwindcss/vite`)
- [GSAP + ScrollTrigger](https://gsap.com) for the pinned horizontal character
  gallery, saber ignitions, and timeline scrub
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

## Accessibility

All scroll cinematics honor `prefers-reduced-motion`: with animations disabled
at the OS level the site serves a fully static, identical-content page.

## Disclaimer

An unofficial fan tribute. Not affiliated with Lucasfilm, Disney, or the
official Star Wars brand.
