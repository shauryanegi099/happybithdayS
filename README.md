# 18 — a digital love letter

A cinematic, glass-and-velvet single-page site for an 18th birthday.
Dark luxury palette (noir, velvet, blush, silver), drifting particles,
glassmorphic sections, scroll-revealed memories, a long letter, and a
final confetti moment.

## Quick start

```bash
cd /Users/shaurya555/Desktop/birthday-site
npm install
npm run dev
```

Open the URL Vite prints (defaults to <http://localhost:5173>).
Build for production with `npm run build` — the static output in `dist/`
deploys cleanly to Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

## Personalize (everything you'll want to change is in one place)

| What | File |
|---|---|
| Her name, birthday date, subtitles, music file | `src/config.js` |
| The memory timeline | `src/data/memories.js` |
| The 18 things | `src/data/things.js` |
| The polaroid gallery (photo paths, captions, tilt) | `src/data/gallery.js` |
| The letter (paragraph by paragraph) | `src/data/letter.js` |

To swap a photo: drop a JPG/WEBP into `public/images/` and update the
matching `image:` or `src:` path. To swap a video: drop an MP4 into
`public/images/` and set `type: 'video'` on its gallery entry.

To enable background music: put an MP3 into `public/audio/` and set
`musicSrc: '/audio/your-song.mp3'` in `src/config.js`. A floating button
will appear at the bottom right.

## What's included

| Section | What it does |
|---|---|
| **Loading screen** | Single thin line filling to 100, then dissolves. |
| **Intro** | Title appears letter-by-letter with shimmer + blur reveal. Halo glow, ambient particles, "Enter" button with cinematic transition. |
| **Countdown** | Glass card, animated digits flipping into place each second. Auto-switches to "it's today." after the moment passes. |
| **Memory timeline** | Vertical spine with alternating cards on desktop. Photo or generative placeholder per memory. |
| **18 things** | Responsive grid of glass cards with hover lift + glow. |
| **Gallery** | Polaroid-style tiles with slight tilt; click to open a soft lightbox. Videos supported. |
| **Letter** | Typewriter opens the first paragraph; the rest fade up as you scroll. |
| **Final moment** | Big shimmering "One Last Thing" button — click for a layered confetti burst and the final line. |

## Easter eggs

- Press **`h`** anywhere on the site to summon a faint heart.
- The tiny `✦` at the bottom of the intro has a hover hint.
- Run your cursor over the timeline cards for a soft photo zoom.

## Tech

- React 18 + Vite 5
- Tailwind CSS 3 (custom dark palette + glow shadows + grain overlay)
- Framer Motion (page transitions, scroll reveals, digit flips, hovers)
- canvas-confetti (final moment)
- Custom canvas particle field (`ParticleField.jsx`) — adapts to viewport,
  respects `prefers-reduced-motion`.

## Tweaks you might want

- **Less motion**: the particle field already obeys `prefers-reduced-motion`,
  but if you want everything quieter, drop the `density` and `intensity`
  props on `<ParticleField />` in `src/App.jsx`.
- **Different vibe**: the whole color story lives in `tailwind.config.js`
  (`noir`, `velvet`, `blush`, `argent`). Shift those and the site shifts.
- **Longer countdown digits clip**: the digit container clips overflow so
  the rolling animation feels filmic. If you want simpler digits, swap the
  `<AnimatePresence>` in `Countdown.jsx` for a plain `{display}`.

## Deploying

```bash
npm run build
# upload the contents of dist/ — or:
# vercel deploy
# netlify deploy --prod --dir=dist
```

That's it. Have a beautiful birthday.
