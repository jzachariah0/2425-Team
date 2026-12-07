# 2425 Team · Hera

Flagship site for Hera / Beacon. Visual grammar follows palantir.com (Alliance fonts vendored locally).

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Hera brand landing (expo judges) |
| `/beacon/` | Beacon product narrative |
| `/progress/` | Status report (briefing, decisions, milestones) |

## Edit content

Status-report content lives in [`data.json`](./data.json). After editing it, sync the progress page embed:

```bash
node scripts/sync-progress-data.mjs
```

The progress page also falls back to fetching `/data.json` if the embed is missing.

## Local preview

```bash
python3 -m http.server 8080
```

Open http://localhost:8080

Root-absolute asset paths (`/site.css`, `/fonts/...`, `/media/...`) require a local server, not `file://`.

## Deploy

GitHub Pages from `main` / root: https://github.com/jzachariah0/2425-Team
