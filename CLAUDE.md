# CLAUDE.md


## What we build


## Commands

```bash
npm run dev          # Astro 7 auto-detects agents → runs `astro dev --background`
astro dev status     # is the background dev server up?
astro dev logs       # tail dev server output
astro dev stop       # stop it
npm run build        # production build → ./dist — run before claiming any task is done
npm run preview      # serve the production build locally
astro check          # type-check .astro files
npx @astrojs/upgrade # move existing projects to latest Astro major
```

Don't spawn foreground dev servers; background mode exists for exactly this workflow.

## Tech stack

- **Astro 7** (latest; needs **Node 22+**) with `output: 'static'` — ship HTML, zero JS
  by default. Use `@astrojs/upgrade` to move existing projects off older majors.
- **Tailwind v4** via the `@tailwindcss/vite` plugin, CSS-first config (`@theme`).
- **Hosting:** Cloudflare Pages. Forms via Cloudflare Pages Functions or a form service
  (Web3Forms / Formspree) — the site stays static.
- **Images:** `astro:assets` (`<Image />` / `<Picture />`) only. Never a raw `<img>` for
  local photography.
- **Fonts:** use Astro's built-in **Fonts API** (`astro:fonts`) — self-hosts and optimizes
  automatically, no render-blocking Google Fonts and no `@fontsource` wiring.
- **Dev server:** Astro 7 detects AI coding agents and runs the dev server in background
  mode (`astro dev --background`, with `astro dev status` / `logs` / `stop`). Claude Code
  uses this automatically — don't fight it by spawning foreground servers.

## Skills & Guidelines

- **`modern-web-guidance`** — modern standards for static Astro builds, responsive layouts, and clean CSS.
- **`debug-optimize-lcp`** — all photography through `astro:assets`; eager hero/LCP images; explicit dimensions.
- **`direct-response-copywriting`** — clear value propositions, trust proof from Instagram (@lakiranje2021), easy WhatsApp photo inquiries.
