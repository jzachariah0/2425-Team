# 2425 Team · Hera

Flagship site for Hera Beacon. Visual language is a direct port of [zetasilent/karp](https://github.com/zetasilent/karp) (Palantir-style landing), with expo poster copy and imagery.

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Karp-style flagship (video hero, mission, proof metrics, radar, blueprint) |
| `/beacon/` | Product deep dive + poster architecture / hardware / Fleet Command |
| `/progress/` | Status report (briefing, decisions, milestones) |

## Local preview

```bash
python3 -m http.server 8080
```

Open http://localhost:8080 — root-absolute asset paths need a local server.

## Content

- Status log: [`data.json`](./data.json) then `npm run sync-progress`
- Poster assets: `media/poster/`
- Hero videos: `videos/`
- Karpt landing stills: `media/karp/`

## Deploy

GitHub Pages from `main` / root: https://github.com/jzachariah0/2425-Team
