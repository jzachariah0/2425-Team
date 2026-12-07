# Design System — Hera

<!-- impeccable:design-schema 1 -->

## Overview

Hera’s public site uses Palantir’s marketing grammar as a brief-pinned canon: Alliance typography, near-black and white section flips, oversized display type at weight 400, hairline rules, square invert CTAs, and sparse accent. The product owns the copy and subject matter; the craft bar is Palantir-level restraint.

## Color

| Token | Hex | Role |
| --- | --- | --- |
| ink-deep | `#0D0E10` | Hero / deepest surfaces |
| ink | `#1E2124` | Dark bands |
| canvas | `#FFFFFF` | Light operational sections |
| text-inverse | `#EFEFEF` | Primary text on dark |
| text-muted | `#9B9B9B` | Captions on dark |
| text-muted-on-light | `#636363` | Captions on light |
| text-soft | `#B9B9B9` | Secondary on dark |
| accent | `#4E8AF7` | Sparse signal (timeline, focus) |

Dark is default for persuasion surfaces. Light bands carry mission and system narrative. No gradients as decoration beyond hero veil for legibility over photography.

## Typography

- **Alliance No.2** — display, claims, product names, captions (tracked uppercase earmarks)
- **Alliance No.1** — body, navigation, buttons
- Display weight stays **400**; hierarchy comes from size and tracking (−0.02em to −0.04em)
- Captions: ~10px, uppercase, ~0.05em tracking

Self-hosted under `/fonts/Alliance/`.

## Layout

- Max width ~80rem; horizontal padding `clamp(1.25rem, 4vw, 2.5rem)`
- Sticky top nav across `/`, `/beacon/`, `/progress/`
- Hero budget: brand, one claim, one support line, CTA pair, full-bleed still
- Capability / spec content as hairline rows, not card grids
- Section rhythm: dark ↔ light flip

## Components

- **Square buttons** — solid invert on hover; ghost outline variant; ink variant on light bands
- **Capability / link rows** — 1px rules, wipe-feel hover via background lift and arrow nudge
- **Team grid** — photo tiles with hairline borders; staggered reveal
- **Progress log** — data-driven briefing, decisions, links, mission scrub, milestones

## Motion

1. Hero still slow drift (disabled under `prefers-reduced-motion`)
2. Hero copy rise-in on load
3. Mission word scrub on scroll; team/person reveal on intersect

## Surfaces

| Route | Mode | Job |
| --- | --- | --- |
| `/` | Persuade | Judge-facing Hera brand landing |
| `/beacon/` | Persuade | Beacon product / system story |
| `/progress/` | Read | Status report relocated from former homepage |

## Assets

- Brand marks: `media/brand/`
- Hero still: `media/hero-still.jpg`
- Team photos: `media/team/`
- Do not invent customer proof imagery
