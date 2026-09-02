# Guru Patrol

Fictional trading-fraud investigation game. One-case MVP. Product rules: `PRD.md`. README is a leftover Phaser template. Ignore it.

**Stack:** React 19 + TypeScript (strict) + Vite 6 + React Router 7. pnpm. Plain CSS in `src/styles/app.css`. No Phaser, no extra libraries.

```bash
pnpm dev      # localhost:8080
pnpm build    # typecheck + bundle
```

**Now:** screens are routed stubs. Case 1 data lives in `src/case/case1/` as `CASE1`. Post `body` fields in `posts.ts` are empty on purpose. Fill those. Do not add a second case.

**Loop:** brief → fake social → pin evidence → link contradictions → file Fake / Not fake + charge sheet → debrief. Clues are readable, not highlighted.

**Hard no:** real brokers, regulators, influencers, people. Invented names only. Wire UI to `CASE1`. Smallest change that ships the loop.
