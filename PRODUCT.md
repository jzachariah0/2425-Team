# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS on GitHub Pages. Alliance fonts and Palantir design tokens are vendored locally under `fonts/` and `_next/static/css/`. Content for the status log lives in `data.json`.

## Users

Primary visitors are senior-design expo judges who have about ten seconds to understand what Hera is and why the team should win. Secondary visitors are teammates and advisors who need the status report at `/progress`.

## Product Purpose

Hera is a search-and-rescue sensing system. Its flagship device, Beacon, is a handheld unit that helps first responders find people in rubble and low-visibility conditions using millimeter-wave radar sensing, on-device detection, and a path for data toward a command center.

Success for this site: a judge understands the product, believes the team built something real and serious, and can reach the Beacon product story and the progress log without hunting.

## Positioning

Hera Beacon is an operator-carried sensing device built around qualified TI mmWave radar silicon, not a throwable probe and not a dashboard-only concept. Hardware and detection come first; cloud connectivity (AWS IoT) is a core goal sequenced behind a working handheld unit.

## Operating Context

UT Dallas senior design team 2425. Site hosted as the public face for expo and as an internal status hub. Team tracks work in Jira, Slack, OneDrive, and GitHub. Advisors include faculty (e.g. Dr. Skinner referenced in project decisions).

## Capabilities and Constraints

Confirmed product facts:
- Handheld Beacon form factor (not throwable)
- TI IWR6843AOPEVM for core sensing
- Sub-board / module stack for Senior Design 1 compute (final board not fully committed; ESP32/XIAO working track)
- Local POC dashboard historically; AWS chosen for fleet/cloud path
- LoRa under active evaluation for remote offload
- Functioning device with detections on screen (as of latest briefing in `data.json`)

Undecided: final compute board, PCB laminate (FR4 vs Rogers), committed field connectivity stack.

Site constraints: static hosting only; no fabricated awards, partners, metrics, or demo URLs; Palantir visual grammar is binding.

## Brand Commitments

- Product family name: **Hera**
- Device name: **Beacon** / **Hera Beacon**
- Team: **2425 Team**
- Visual commitment: mimic [palantir.com](https://www.palantir.com/) at full fidelity (Alliance No.1 / No.2, near-black and white section flip, oversized display type, hairline rules, square invert CTAs, restrained accent). Existing logo marks under `media/brand/`.
- Voice: operational, precise, confident — product company, not standup notes on the homepage.

## Evidence on Hand

- Brand marks and favicons: `media/brand/`
- Karpt/Palantir-style landing assets and hero videos: `media/karp/`, `videos/`
- Expo poster source: `Hera_Beacon_Team2425_Poster-7.pptx` (extracted into `media/poster/`)
- Poster facts in use: 16× finer than Gen 1; ±5 BPM contactless HR; 5–8 m through walls; LoRa 9 mi rural / 1–3 mi urban; 2.5 hr battery; &lt; $350/unit; live AWS Fleet Command; field tests through doors, walls, cars, fences, trees, simulated rubble
- Architecture, exploded assembly, PCB, Fleet Command screenshots: `media/poster/`
- Team photos: `media/team/*.jpg`
- Status content, decisions, mission, links: `data.json`
- Mentor: Dr. Neal Skinner
- Visual reference / direct inspiration: https://github.com/zetasilent/karp.git

## Product Principles

1. Judges first on `/` — product clarity beats internal process.
2. Claim only what the team has built or decided; mark open items as open.
3. Separate persuasion (`/`, `/beacon`) from the operational log (`/progress`).
4. Palantir craft level is the bar; Hera owns the copy and subject matter.
5. Expo-ready static delivery — no framework debt before demo day.

## Accessibility & Inclusion

Standard web accessibility: readable contrast on dark and light sections, keyboard-focusable controls, `prefers-reduced-motion` respected for decorative motion.
