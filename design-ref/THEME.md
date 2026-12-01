# Rethink the Machine — "Field Unit" theme (handoff)

Reference design: `FieldUnit.dc.html` (in this folder). It is a design-canvas file, not production code —
read it for structure, values and behaviour, then rebuild with the site's own components and Payload blocks.
Reel placeholder: `reel.mp4` (replace with real footage).

## Inspiration
teenage engineering colourway (K.O. II / EP-133) + Nothing (intl.nothing.tech) section flow.
Restraint, warm greys, one accent, mono labels, big Inter Black headlines, analogue moments.

## Tokens
| Token | Value | Use |
|---|---|---|
| page | `#e4e0dd` + dot grid `radial-gradient(circle, rgba(70,64,60,.065) .9px, transparent 1.3px)` 7px, fixed | page background (K.O. II panel grey) |
| ink | `#111110` | text, dark cards |
| card | `#efebe8` | study cards |
| grey-mid | `#c9c8c1` | archive card, tiles |
| footer | `#b9bab6` | footer body (K.O. II grey) |
| charcoal | `#3d3e3c` | footer pads |
| black | `#141414` | footer pad, reel bg |
| accent | `#64b6bd` | single accent (teal). Text on it: `#111110` (~9:1) |
| blue / yellow | `#2b6fe8` / `#ffc21a` | category dots, manifesto tile only |
| label | `#55554f` | small mono labels on light grounds |

Type: **Inter** 900 for display (uppercase, tracking -0.04 to -0.06em, line-height .78–.9);
**JetBrains Mono** 11–13px uppercase, tracking .12em for every label/button; **IBM Plex Serif** 400 for
statement + a few intro lines only (no Playfair). Labels use the Nothing pattern `Label ( 001 )`.

Shapes: cards radius 22px; pills radius 999px, height 44px; footer pads radius 10px.
Links: the design system fades all `<a>` to idle opacity — cards/tiles/pills/pads must be `opacity:1`.

## Sections (top → bottom)
1. **Nav** — fixed, mono 10px, `mix-blend-mode: difference`: `[ Rethink the Machine ]` · Journal Archive Studio Manifesto · `Inquiry ( 0 )`.
2. **Hero** — full-bleed 100vh, no radius. Image filter `sepia(.3) contrast(1.05) brightness(.9)`, opacity .85.
   H1 "RETHINK / THE / MACHINE", `font-size: min(21.5vw, 30vh)`, weight 900, `mix-blend-mode: difference`, colour `#fdfcf7`.
   Bottom-left: Discover pill + `Issue ( 001 ) — The human interface`. Bottom-right: mono location/coords.
3. **Statement** — label column `Our Philosophy ( 01 )`; Plex Serif 3.6vw paragraph, "glorious friction" italic (no underline); outline pill.
4. **Explore by discipline** — 4 tiles 3:4: blue / grey / accent / black. Images greyscale + `mix-blend-mode: multiply` over the tile colour (duotone). 4th tile: manifesto, no image.
5. **Reel** — section 200vh with a sticky 100vh child. Video full-bleed, muted/loop/autoplay/playsinline, same filter as hero.
   Grows in from `clip-path: inset(10% 5% round 22px)` to full as it enters (smoothstep), then stays pinned.
   Flat controller only: outlined pill Play/Pause (mono word + icon), 1px timeline with ticks every 10% and accent playhead (click to seek), mono `00:07 / 00:16`. Soft top/bottom scrim.
6. **Campaign** — "Silent Logic" full-width card, same hero type treatment.
7. **Current studies** — 3 cards (`[001]` mono label + dot, Inter 700 uppercase title, Inter 16px body).
8. **Read slowly** — two 460px cards: Journal (accent), Archive (grey), Discover pills.
9. **Newsletter** — black card, "Join the slow list.", pill input + accent Sign up.
10. **Footer** — K.O. II grey, ≥100vh. Mono top row; wordmark RETHINK / THE / MACHINE `min(17vw, 21vh)`, no full stop;
    Plex Serif subtext: "Disclosure always, it's an independent critique, no guilt if you exit. You can leave whenever you want. That's the point."
    Pad row 50px, labels vertically centred, mono 13px: `© 2026 Rethink the Machine` (charcoal, grow 6) · `↑ Top` (accent, 2) · blank (charcoal, 1) · `Built on carbon` (black, 3).

## Behaviours (see the `<script>` in FieldUnit.dc.html — port as client components)
- **Spring pads** (`rtmPads`): flex-grow per pad follows cursor proximity (gaussian, σ≈.16 of row width),
  target = base × (1 − 0.4 × influence); spring K=210, C=13; cursor speed adds an impulse.
  Click/Enter = Web Audio hit (kick / blip / hat / snare, no samples) + scaleY dip spring (K=520, C=15).
  After first click, hovering plays the same voices quietly. ↑ Top scrolls smoothly. Respect reduced motion.
- **Signal loss** (`rtmSignal`): IntersectionObserver on the footer; at ≥30% visible run once:
  0.9s full breakup → 2.6s clear with relapses at 1.75s and 2.6s → clean. Re-arms when footer leaves.
  Layers: SVG feTurbulence→feDisplacementMap (x only) on the footer content, red/cyan text-shadow split,
  blur/contrast/desaturate, fine canvas static (multiply), scanlines, rolling bar, vignette, random jumps.
- **Reel reveal** (`rtmReelReveal`): scroll-driven clip-path as above.

## Payload notes
Keep content editable: hero title/image, section copy, studies (likely an existing collection), reel video
(upload field), footer subtext (global). Prefer mapping to existing blocks; add new blocks only where needed.
