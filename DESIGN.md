---
name: kadhastree
description: Hand-finished Jaipur cotton kurta sets, announced like a flagship product launch.
colors:
  studio-ground: "#e7e5eb"
  tile-white: "#ffffff"
  ink: "#1d1d1f"
  ink-secondary: "#57565c"
  dupatta-violet: "#6a3fa0"
  violet-ink: "#ffffff"
typography:
  display:
    fontFamily: "Inter Display, sans-serif"
    fontSize: "84px"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Inter Display, sans-serif"
    fontSize: "36px"
    fontWeight: 600
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter Text, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  label:
    fontFamily: "Inter Text, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 500
    letterSpacing: "-0.01em"
  spec:
    fontFamily: "Inter Text, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  caption:
    fontFamily: "Inter Text, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    letterSpacing: "-0.01em"
rounded:
  tile: "28px"
  pill: "999px"
spacing:
  caption-gap: "10px"
  sub-gap: "18px"
  tile-gap: "20px"
  spec-gap: "26px"
  buy-gap: "28px"
  buy-top: "30px"
  mark-to-headline: "44px"
  flank: "56px"
components:
  button-pill:
    backgroundColor: "{colors.dupatta-violet}"
    textColor: "{colors.violet-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "15px 32px"
  price:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  detail-tile:
    backgroundColor: "{colors.tile-white}"
    rounded: "{rounded.tile}"
  spec-item:
    textColor: "{colors.ink}"
    typography: "{typography.spec}"
  caption:
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
---

# Design System: kadhastree

## Overview

**Creative North Star: "The Flagship Launch"**

Each drop is presented the way a flagship hardware page presents a new device: one object on a near-silent canvas, a short declarative headline, a price and one action. The garment is the only thing with colour and texture on the canvas; type, ground and controls are quiet greys so the block print and embroidery carry the frame. This world was pinned by the user ("like an Apple website") and refuses the category default of cream frames, gold flourishes, multi-photo collages and shouting capitals.

The canvas is the studio backdrop of the hero photograph, extended. The model is feathered into the ground with a soft elliptical mask, so there is no photo rectangle: she stands in the page rather than on it. Density is low and centred: a stacked head block, the worn garment, a few short spec pairs on the flanks, and (where height allows) a strip of rounded detail tiles proving the handwork.

The system is built for fixed-size social rasters (1080×1350 feed post, 1080×1920 story), rendered from static HTML. Sizes are set per format; tokens record the feed-post values and the story scales them up slightly.

**Key Characteristics:**
- One object, centred, dissolving into a violet-tinted grey ground.
- Inter Display semibold headlines with tight negative tracking; two short sentences, each ending in a full stop.
- A single accent, the dupatta's violet, spent only on the action pill.
- Rounded photo tiles with no borders and no shadows.
- Every fact a shopper needs to DM is legible at phone size without zooming.

## Colors

A cool, near-neutral palette whose grey ground and only accent share one hue (about 301° in OKLCH), so the violet reads as belonging to the canvas and to the garment at once.

### Primary
- **Dupatta Violet** (#6a3fa0): taken from the dupatta's print. Used only as the fill of the "DM to order" pill, with white text (about 7.6:1). Nothing else on the canvas is violet except the garment itself.

### Neutral
- **Studio Ground** (#e7e5eb): the full-bleed background. It is sampled from the hero photo's own studio backdrop; if new photography arrives on a different backdrop, the ground is re-sampled from that photo rather than the photo being boxed.
- **Tile White** (#ffffff): the placeholder fill behind detail tiles while images load or where a crop leaves a gap; never a card or panel surface.
- **Ink** (#1d1d1f): headline, price, spec labels and captions.
- **Ink Secondary** (#57565c): subline and spec values. Darkened from the familiar #6e6e73 so it holds about 5.8:1 on the grey ground.
- **Violet Ink** (#ffffff): text on the violet pill.

### Named Rules
**The One Violet Rule.** The accent appears once per frame, on the action. The price, headlines and spec labels stay ink.

**The Sampled Ground Rule.** The ground colour comes from the hero photo's backdrop, so the model dissolves into the page. Never place the model photo on a ground it was not shot against.

## Typography

**Display Font:** Inter Display SemiBold (with sans-serif fallback)
**Body Font:** Inter (Regular, Medium, SemiBold), with system-ui fallback

**Character:** One family in two optical sizes: Inter Display for the headline and price, Inter for everything else. Tight negative tracking at display size gives the compact, engineered launch-page voice; text sizes keep a slight -0.01em.

### Hierarchy
- **Display** (600, 84px post / 96px story, line-height 1.02, -0.035em): the two-line headline, centred, balanced wrapping. Two short declarative sentences, sentence case, each with a full stop.
- **Title** (600 Display, 36px post / 40px story, -0.02em): the price, in ink, on the same row as the action pill.
- **Body** (400, 30px post / 32px story, line-height 1.3, ink secondary): the single subline naming the set.
- **Label** (500, 26px post / 28px story): text inside the action pill.
- **Spec** (22px, line-height 1.25): a semibold ink label over a regular ink-secondary value, stacked.
- **Caption** (500, 20px, ink): centred under each detail tile.

### Named Rules
**The Sentence Case Rule.** No all-caps runs, no letter-spaced labels. Headlines and labels are sentence case and read as plain speech.

## Layout

A single centred column on a full-bleed ground, composed absolutely on a fixed canvas.

- **Head block** (top, centred): wordmark (58px tall), then the headline (44px below the mark on the post, 40px on the story), the subline 18px below, and a buy row 30px below that holding price and pill with a 28px gap.
- **Hero** (below the head): the model, full length, centred, sized by height (870px on the post, 600px on the story), feathered into the ground.
- **Spec flanks**: two spec pairs on each side of the model, left-aligned on the left flank and right-aligned on the right, 26px between items, inset 60px (post) or 56px (story) from the canvas edge. Values never wrap mid-phrase.
- **Detail strip** (story only, where height allows): a 3-up grid of 4:3 tiles inset 56px each side with a 20px gap, captions 10px below.
- **Safe zones**: on the 9:16 story, keep content out of the top ~220px and the bottom ~260px, which Instagram covers with its own UI. The story head block starts at 262px.

## Elevation & Depth

Flat. There are no drop shadows, glows or layered panels. Depth comes only from the photograph itself and from the feathered mask that melts the hero into the ground (an elliptical radial mask, 50% × 56% centred at 50% 54%, solid to 62% then fading to transparent).

### Named Rules
**The Photo's Own Shadow Rule.** The only shadows on the canvas are the ones in the photograph.

## Shapes

Two shapes only: large, soft corners on photo tiles (28px) and a full pill on the action. No borders, outlines, dividers, frames or ornaments anywhere. The hero has no shape at all: its edge is a fade, not a crop.

## Components

### Buttons
The action pill: one per frame, calm and unmistakable.
- **Shape:** fully rounded pill (999px).
- **Primary:** Dupatta Violet fill, white Medium text, 15px × 32px padding on the post (17px × 36px on the story).
- **States:** none rendered; these are static images. On any interactive surface, keep the fill and add a visible focus ring rather than a colour change.

### Price
- Inter Display semibold in ink, set left of the pill on one row. Never violet, never struck through, never badged.

### Detail tiles
- **Corner Style:** 28px.
- **Background:** Tile White behind the image; image cropped to 4:3 with object-fit cover.
- **Border / Shadow:** none.
- **Caption:** centred, Caption style, 10px below the tile.

### Spec pairs
- Semibold ink label over a regular ink-secondary value, in short stacks of two along the hero's flanks. Plain text; no icons, bullets or dividers.

### Wordmark
- The kadhastree mark with "Stories Untold", centred at the top of the head block, 58px tall, in ink.

## Do's and Don'ts

### Do:
- **Do** sample the ground colour from the hero photo's backdrop and feather the model into it.
- **Do** keep the headline to two short declarative sentences in Inter Display 600 at -0.035em.
- **Do** spend Dupatta Violet (#6a3fa0) on the action pill only; keep the price in ink.
- **Do** use 28px corners on photo tiles and a 999px pill on the action.
- **Do** keep every fact needed to DM (what, price, sizes, how to order) legible at phone size.
- **Do** respect the story's top ~220px and bottom ~260px safe zones.

### Don't:
- **Don't** add cream frames, gold flourishes, ornamental borders or multi-photo collages.
- **Don't** set headlines or labels in all caps or letter-spaced capitals.
- **Don't** add drop shadows, glows, outlines or borders to tiles, pills or text.
- **Don't** box the hero photo in a visible rectangle.
- **Don't** introduce a second accent colour.
