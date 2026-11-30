# Vibetyper

One-page product site for a fictional low-profile Mac keyboard with a "vibe row" (prompt, talk, reject, accept).
A single fixed three.js scene sits under a fixed copy layer, and one scroll-driven timeline runs both.

Stack: Vite + React 19 + TypeScript, three, postprocessing, n8ao, gsap. Plain CSS (tokens + CSS Modules).

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # type-check + production build
```

Dev-only stills: `?t=2.1` pins the preloader at 2.1 s, `?p=0.34` pins the scroll timeline at progress 0.34.

## Layout

- `src/components/` — the copy layer (Nav, Hero, Panel, Labels, Final, Button)
- `src/lib/` — the 3D experience: `keyboard.ts` (model), `stage.ts` (renderer + frame loop),
  `preloader.ts` / `flight.ts` (intro flight), `scroll.ts` (scroll timeline), `post.ts` (post-processing)
- `src/styles/tokens.css` — every colour, font and size

To make it yours: copy lives in the components and `App.tsx`; the key layout is `ROWS` in `layout.ts`; materials and
colours are at the top of `keyboard.ts`; the intro's feel is `FEEL` in `flight.ts`; scroll stages are positions on the
12-unit timeline in `scroll.ts`.
