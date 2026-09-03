# Guru Patrol

Fictional trading-fraud investigation game. One-case MVP. Product rules: `PRD.md`. README is a leftover Phaser template. Ignore it.

**Stack:** React 19 + TypeScript (strict) + Vite 6 + React Router 7. pnpm. Plain CSS in `src/styles/app.css`. No Phaser, no extra libraries.

```bash
pnpm dev      # localhost:8080
pnpm build    # typecheck + bundle
```

**Now:** screens are routed stubs. Case 1 data lives in `src/case/case1/` as `CASE1`. Post `body` fields in `posts.ts` are empty on purpose. Fill those. Do not add a second case.

**Loop:** brief → Twitter/X → pin evidence → link contradictions → file Fake / Not fake + charge sheet → debrief. Clues are readable, not highlighted.

**Names.** Invent the people, gurus, firms, brokers, and regulators. Do not put a real influencer, broker, or agency in the case as themselves. Real public platforms are fine when the real name is clearer than a fake one and we are not implying official affiliation. Case 1's social app is Twitter/X for that reason: players already know the feed, and a made-up network was extra fiction that did not help the joke or the law. Wire UI to `CASE1`. Smallest change that ships the loop.
