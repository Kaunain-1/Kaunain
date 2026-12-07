# 🎨 ArtCraft-Style Web Designer Portfolio

A bright, playful, ArtCraft-inspired portfolio for a web designer — bold colour blocks,
chunky borders, offset shadows, sticker collages and big Fredoka typography.
**No car, no garage, no driving** — just drag the hero stickers and scroll.

Focus (unchanged): **static sites · responsive web design · fluid motion**.

**Run it:** `node tools\serve.js 8001` → http://localhost:8001 — or just open `index.html`.
No build step, no dependencies.

## 👤 Owner details (already set)
- **Name:** Kaunain Raza · **Email:** kaunain0514@gmail.com · **Phone:** +91 9263832460
  (set in `script.js → CONFIG` + static text in `index.html`; hero, footer, title and contact follow).
- **Contact section shows only email + phone** — no socials (Instagram/Dribbble/GitHub/LinkedIn removed).
- To change details later: edit `CONFIG` in `script.js` and the Contact cards in `index.html`.
- `script.js → projects`: work tiles (title, colours, text, specs).
- Colours: CSS variables at the top of `style.css` (`--coral`, `--sun`, `--teal`, `--violet`…).

## ✨ What's on the page
- **Hero collage** — browser mock that tilts with your mouse, floating chips, a spinning
  “WEB DESIGNER ✦” badge, and **draggable stickers with drop targets**: drag 💖 onto the ♥ card
  and it **bursts open into little hearts** (hearts rain from every side) and disappears;
  ⚡ onto the ✦ card **shatters that button** amid lightning (flash + jagged bolt + thunder) and
  the sticker breaks apart too; ⭐ onto the 🎨 card bursts into sparkles. Used stickers pop back
  home a few seconds later. Targets glow while you hover them. The drops also **re-theme the page**:
  💖 turns everything light pink, ⚡ lightning turns it light yellow, ⭐ turns it **dark mode**
  (choice is remembered), and clicking the 🎨 in the centre of the spinning hero badge (next to
  the ⭐ sticker) restores the default theme — that badge palette is separate from the portrait's
  drawing palette. A theme-tip pill in the hero tells visitors themes live in the box.
- **Dual marquees** in coral/teal, slight cross-rotation.
- **Creative scroll trail** (replaces the old round wheel) — a vertical wavy paint trail on the
  right edge: a coral fill **paints itself along the squiggle** as you scroll, a paint-blob marker
  rides the trail (swaying with the curve, tilting with scroll velocity) swapping its icon per
  section (🎨 top → 👀 about → 🛠️ craft → 💼 work → 🧪 studio → 💌 contact), with clickable
  section splat-dots along the path and a % hub pill beneath. Drag it to scrub (with flick
  momentum), **tap or press Enter for the next section**. The native scrollbar is hidden in favour of it.
- **Fluid background** — colour blobs + a soft cursor glow **flow after your cursor** with smoothed
  lag, so the background colours move like liquid as you roam. (An experimental click-to-collapse
  “fluid button” was tried and removed at the owner's request — the hero chip is a passive label again.)
- **About** with illustrated portrait card, animated skill bars, tool badges, orbiting doodles and a
  **thought bubble** over the portrait cycling Kaunain's own creative lines (tap it for the next one).
  The ✏️ pencil badge beside the portrait is a **working drawing tool**: grab and drag it anywhere
  over the portrait — the whole picture box is your canvas (speed-sensitive line width, leans into
  strokes, avatar's pupils follow the tip; drawings survive resizes). The bottom toolbar is gone —
  colours, eraser (the pencil turns into 🧽) and clear now live in a slim palette docked in the
  **bottom-right corner** of the portrait (tap its 🎨 handle — the panel slides out from under it):
  tap the 🎨 handle and the palette slides out smoothly from under it; picking a tool slides it away.
  **He reacts, too:** scratch a lot and his face turns worried → sad (frown, raised brows, a tear)
  with funny complaints in the thought bubble; erase or clear and he smiles again with a creative line.
- **Services** — three big colour-block cards (Static Sites / Responsive Design / Fluid Motion Effects).
- **Work** — exactly one project has been shipped so far, so the section showcases just it:
  **Hdpeduct** (live at hdpeduct-w8oa.onrender.com) as a big card with a live-site screenshot
  (`assets/hdpeduct-live.jpg`) — the whole card links to the live website. No other projects are listed.
- **Studio demos** — a live **responsive playground** (drag the viewport slider, watch a mini
  static site reflow at phone/tablet/desktop breakpoints) and a **fluid-motion playground**
  (compare easing curves + durations on the travelling dot).
- **Contact** — email card opens **Gmail compose** addressed to kaunain0514@gmail.com; phone card
  opens **WhatsApp** (`wa.me`) with a prefilled greeting. Project-type chips + **budget meter**
  (5-segment ₹ slider). On submit, **Gmail opens with every field filled in** — name, email,
  project type, budget and description — and the same text is copied to the clipboard as a backup.
  (Static site: nothing is stored server-side. Clicking anywhere splatters paint dots.)

## 🚫 Removed
The car mechanic from the previous muted version is **completely gone** — no garage, no car
element, no on-screen driving pad, no control dock, and the sprite-sheet assets/generator
have been deleted. Ordinary scrolling, tapping and keyboard navigation throughout;
`prefers-reduced-motion` is respected.

## Files
```
index.html   — page structure & content
style.css    — ArtCraft styling (chunky borders, stickers, marquees)
script.js    — interactions (draggable stickers, demos, filters, confetti, form) + CONFIG
tools/serve.js — zero-dependency local server
```
Deploy anywhere static hosts live (Netlify/Vercel/GitHub Pages/Cloudflare Pages).
