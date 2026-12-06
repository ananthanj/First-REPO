---
name: Kadhastree
description: Instagram creatives for an Indian ethnic-wear label that sells by DM.
colors:
  ivory: "#fbf6ee"
  aubergine-ink: "#2b1d28"
  aubergine-soft: "#5a4253"
  print-purple: "#6f4a8e"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "62px"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  price:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.02em"
  label:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.14em"
  tagline:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.32em"
rounded:
  pill: "999px"
spacing:
  edge-post: "64px"
  edge-story-top: "230px"
  story-safe-bottom: "270px"
components:
  cta-solid:
    backgroundColor: "{colors.print-purple}"
    textColor: "{colors.ivory}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "17px 30px"
  cta-on-photo:
    backgroundColor: "rgba(43,29,40,.28)"
    textColor: "{colors.ivory}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "17px 30px"
  info-band:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.aubergine-ink}"
    padding: "0 64px"
    height: "238px"
---

# Design System: Kadhastree

## Overview

The garment, photographed well, carries the whole argument. Each creative is one full-bleed, warm, natural-light photograph of the real piece. The type sits only where the photo leaves room: on a quiet wall, on the open floor, or in one ivory band. There are no frames, badges or ornament. Built from the category's premium-boutique standard, played straight.

## Colors

### Primary
- **Print purple `#6f4a8e`**: sampled from the garment's block print and deepened for contrast. Used for the price on light grounds and for the solid "DM to order" button. Never as a gradient.

### Neutral
- **Ivory `#fbf6ee`**: type over photographs; the info band's ground.
- **Aubergine ink `#2b1d28`**: type on light walls and on the band; the scrim colour behind ivory type (as rgba, 0.25–0.66).
- **Aubergine soft `#5a4253`**: the logo tagline on light grounds.

### Named Rules
- **The photo-first rule.** Type never sits on the model or the garment. If no calm area exists, change the photo or the layout, never the scrim's strength alone.

## Typography

Playfair Display (headline) and Montserrat (logo tagline, price, action), both self-hosted from `social/fonts/`.

### Hierarchy
- Headline: Playfair Display 500, 62px post / 84px story, two lines ("Jaipur Cotton / Churidar Set") unless the layout gives a full-width line.
- Price: Montserrat 500, 40px post / 48–50px story, tabular lining numerals, rupee sign at weight 400.
- Action: Montserrat 600, uppercase, 0.14em tracking, 19–26px.
- Tagline: "Stories Untold", Montserrat 500, uppercase, 0.32em tracking. It belongs to the logo lockup, never used as a kicker elsewhere.

## Layout

- Feed post 1080×1350, story 1080×1920, rendered at 1× exact size.
- Post edge inset 64px. Story text starts at 230px from the top and keeps 270px clear at the bottom for Instagram's UI.
- One lockup per board: logo, tagline, title, price, action, read top to bottom in one block, or the action alone on open floor below the model.

## Elevation & Depth

Flat. Legibility over photos comes from a soft aubergine radial or linear scrim behind the lockup and a 14px soft text shadow, never from boxes.

## Shapes

Only the pill (999px) on the action. No cards, no rules except the 1.5px divider inside the info band.

## Components

### Buttons
- **cta-solid**: print purple, ivory label, speech-bubble line icon, used on light grounds and open floor.
- **cta-on-photo**: 1.5px ivory outline over a faint aubergine fill, used inside a lockup over a photo.

### Info band (signature)
The ivory band at the foot of the close-up layout: logo lockup, divider, title and price, solid action. On stories it grows to 600px and stacks centred.

## Do's and Don'ts
- Do use the real garment as reference for every generated photo; the print, embroidery and dupatta border must match.
- Do state only confirmed facts: name, ₹1,500, DM to order.
- Don't add sizes, "handwork", stock or discount claims unless confirmed.
- Don't use ornate gold frames, parchment textures or round price badges.
