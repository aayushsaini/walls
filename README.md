# Walls

**Medium is a feed you rent. A wall is a place you own.**

Walls is an agent-native publishing home for experts: people with knowledge
worth paying for but no newsletter habit. Humans read and pay directly;
their personal agents can discover, cite, subscribe to, and buy pieces
on their behalf, with consent.

## Principles

- **Own your readers** — followers are exportable from day one.
- **Gates you set** — each piece is public, followers-only, or paid at your price. No pooled earnings formula.
- **Readable by agents** — markdown, `llms.txt`, and a JSON catalog on every wall.
- **Verified human** — identity-verified experts, provenance, AI assistance disclosed.
- **0% platform cut** (planned) — subscription-funded, processor fees passed through.

## What's here (scaffold)

| Route | What |
|---|---|
| `/` | Landing page |
| `/<handle>` | An expert's wall — pinned pieces, gates |
| `/<handle>/<slug>` | A piece (paid pieces show a preview + gate) |
| `/llms.txt` | Root index for agents |
| `/<handle>/llms.txt` | Per-wall index for agents |
| `/<handle>/md/<slug>` | Clean markdown for agents (preview for paid) |
| `/api/walls` | JSON catalog of walls + pieces + gates/prices |
| `/api/walls/<handle>` | JSON for one wall |
| `/api/health` | Health check |

Seed data lives in `src/lib/data.ts` — no database, auth, or payments yet.
See [docs/PLAN.md](docs/PLAN.md) for positioning, MVP scope, and roadmap.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

Stack: Next.js (App Router) + TypeScript + Tailwind CSS.

## Status

Early scaffold, building in public. License TBD.
