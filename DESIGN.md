# Design System — Hera

<!-- impeccable:design-schema 1 -->

## Overview

Hera’s public site directly follows the [karp](https://github.com/zetasilent/karp) Palantir-style landing: full-viewport cinematic hero with video playlist, frosted glass nav, centered bold Helvetica Neue claims, light editorial mission, interactive radar split, and deep blueprint band. Poster proof metrics and hardware photography extend the story for expo judges.

## Color

| Token | Value | Role |
| --- | --- | --- |
| page | `#090a0a` | Site ground |
| white | `#f5f5f4` | Primary light text / cream accents |
| ink | `#16161a` / `#19191f` | Text on light |
| mission | `#f5f5f3` | Light editorial band |
| radar ground | `#ededed` | Product split band |
| blueprint | `#071928` | Hardware band |
| accent signal | `#4e8af7` | Progress timeline only |

## Typography

System stack: `"Helvetica Neue", Helvetica, Arial, sans-serif` (matching karp). Hierarchy via size and tracking, not weight gymnastics — hero H1 at 700; section titles often 400 at large scale.

## Layout & components

- Floating glass `nav-shell` (12px radius, blur, inset highlights)
- Wide light `Get Started` CTA + dual icon cluster
- Hero video crossfade playlist with desert still fallback
- Mission: large paragraph with muted span
- Proof metric grid from expo poster
- Radar: black canvas card + white copy card
- Blueprint / poster media bands full-bleed with hairline borders
- Results tables on cream

## Surfaces

| Route | Job |
| --- | --- |
| `/` | Karp-faithful flagship + poster proof |
| `/beacon/` | Product deep dive with poster architecture / hardware / Fleet Command |
| `/progress/` | Status log under same glass nav chrome |

## Motion

Hero video playlist crossfade; interactive radar canvas; menu overlay. Respect `prefers-reduced-motion`.
