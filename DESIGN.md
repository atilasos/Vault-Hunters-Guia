# Design

## Identity

The site is a Portuguese progression guide for Vault Hunters Third Edition - Remastered. It should feel like an epic RPG field manual: decisive, high-contrast, atmospheric, and built for fast decisions during play.

## Color System

Use OKLCH colors only.

```css
:root {
  --bg: oklch(0.11 0.035 286);
  --surface: oklch(0.17 0.045 286);
  --surface-raised: oklch(0.22 0.055 286);
  --ink: oklch(0.96 0.012 286);
  --muted: oklch(0.76 0.035 286);
  --primary: oklch(0.66 0.18 343);
  --primary-deep: oklch(0.34 0.11 343);
  --accent: oklch(0.82 0.15 82);
  --line: oklch(0.34 0.06 286);
}
```

The palette should be dark and jewel-toned, not grey. Use the rose primary sparingly as a magical-vault signal and the gold accent for priority markers, progress, and recommended choices.

## Typography

Use a readable sans-serif stack for body copy and a stronger display style for headings. Avoid childish Minecraft fonts, dense wiki typography, and over-stylised fantasy lettering. Keep body text comfortable, with line length capped around 70 characters.

## Layout

The primary structure is "roadmap plus decisions": a scrollable guide divided by progression phase, with a sticky navigation rail or top bar, decision panels, and play-session checklists. The homepage should begin with the guide itself, not a marketing landing page.

Cards are allowed for repeated decision blocks and checklists, but page sections should remain full-width bands or unframed layouts. Do not nest cards.

## Imagery

Use at least one strong hero asset that signals Vault Hunters without copying protected logos or game screenshots as decorative filler. Prefer a generated original raster image for the hero, plus small CSS/HTML icons for local UI affordances. External official links can be used as source references, not as copied art.

## Motion

Motion should be subtle: section reveal, sticky nav state, and small hover feedback. Respect `prefers-reduced-motion`.

## Accessibility

Target strong contrast, mobile-first readability, keyboard-friendly navigation, visible focus states, and labels in pt-PT. The guide must remain usable without JavaScript for core reading content.
