# Guru Patrol — PRD (draft)

Working title. Fictional trading-fraud investigation game. Desktop-first, Steam-intended. This draft is for a **one-case MVP** that proves the investigation loop; career systems exist as thin stubs.

## 1. Pitch

You are a **contract investigator** at a small private firm that hunts fake trading gurus. You have a boss and a job, not a badge and not a hobby. Each case starts with a briefing. You browse a fake internet (profiles, posts, screenshots, testimonials), pin evidence, link contradictions, and file a **binary verdict** plus a **charge sheet**. Wrong calls cost money and the boss’s trust. Enough bad convictions and you are fired.

Tone: **serious job, funny world**. Satire as mean as real-life guru culture; punishments in-fiction should feel earned.

**Setting:** US-coded **crypto and forex guru internet** (the scene you actually see: hustle posts, P&L screenshots, signal groups, lifestyle flex). Gurus can be any nationality; platforms, slang, and default currency lean **US**. Not UK-regulator cosplay. “PipSaint” was only an example name in an early note — not a character.

## 2. Player fantasy and fiction

- **Role:** Junior contractor at a private investigation / “market integrity” boutique. Independence with a leash.
- **Boss:** Named, present, writes the case brief, scores the report, can chew you out in person after you file.
- **What you can “punish”:** You do **not** arrest or fine anyone. You file a recommendation (`Fake guru` / `Not a fake guru`). The firm (and off-screen clients: platforms, processors, media) acts on it. In-world consequences are deplatforming, frozen payouts, lawsuits — flavor, not a sim.
- **Later (not MVP):** third outcome — loud, reckless, not criminal.

**Names (not a hard ban on every real word):** Invent the people, gurus, firms, brokers, and regulators. Do not cast a real influencer, broker, or agency as a character. Real public platforms are allowed when the real name is clearer than a fake one and we are not claiming they endorse the game or that a case account is a real person. Case 1 uses **Twitter/X** as the social surface because that is where this scene actually lives; a made-up "Chirp" clone made players stop and decode branding instead of reading posts. Still invent every person and every brokerage.

**Disclaimer (player-facing):** Short boot/credits line: this is fiction and satire; it is not financial, legal, or enforcement advice; do not copy investigations onto real people. No extra legal UI.

## 3. Platform and stack (decision)

MVP gameplay is **data + screens** (feed, profile, evidence board, briefing, verdict). A sprite-heavy office sim is out of scope.

| Choice | Decision |
| --- | --- |
| Engine | **Not Phaser for the investigation loop.** Phaser fights scrolling text, selection, and board UI. Keep the repo’s Vite + TypeScript. |
| UI | **React + TypeScript + Vite**, DOM-first. Office can be a simple illustrated room with clickable props, not a Phaser character controller. |
| Desktop / Steam | Same web app wrapped later with **Tauri** (lighter than Electron). Do not introduce Unity/Unreal. Browser play can exist as a free demo; product target is **PC, keyboard and mouse**. |

Phaser may return later for a cartoon office vignette. It is not on the MVP critical path.

## 4. Core loop (one case)

1. Arrive at the office hub (static/simple).
2. Read the boss report (mission, named guru, headline claims, what “enforcement” would mean).
3. Open the case file (empty board + listed public claims).
4. Browse Twitter/X: main profile (~20 posts) plus a **burner alt** on the same app (lifestyle / “not me” account).
5. Pin quotes, images, timestamps to the evidence board; **draw links** between pins that contradict.
6. Advance or skip **game-day time** so scheduled posts appear.
7. When the board is ≥ **60% complete** (see §6), file: binary verdict + charge sheet (which claims you say are false, with pinned support).
8. Resolution: real case stats vs your guesses; boss reaction; money/trust delta.

The player should feel they are **reading and comparing**, not following glowing hotspots. Pin-able bits are discoverable on hover (cursor/affordance), not pre-highlighted as “clues.” Flavor text that does not matter can still be pinned; it simply does not score.

## 5. MVP case (prove the loop)

**One guru, one case, target ~45 minutes.** First case is a **fake guru** (scammer) so scoring has a ground truth. Grey types (innocent / reckless) come after the loop works.

**Case 1 placeholder (rename anytime):** US-coded crypto/forex signal seller. Working handle **@AtlasPips** (or similar). Mix of BTC/FX flex, paid group pitch, yacht/car photos. Not based on a real person.

**Required “aha” contradictions (all three):**

1. Timestamp mismatch (story vs metadata / older post / live vs archive).
2. Photoshopped P&L (image reuse, UI inconsistency, or edit artifact the player can notice).
3. Same photo on **main account and burner alt**.

**Content volume:** ~20 posts on the main profile, authored in a consistent guru voice (human-written; later agents may imitate). Mix of old posts and **timed new posts** on the game-day clock (wait or skip).

**Surfaces (MVP max):**

- Boss brief + case file
- Twitter/X: main profile + feed
- Burner alt on Twitter/X (same photo; fewer posts, enough to compare)
- Evidence board (pins + links)
- Verdict + charge sheet + boss debrief

No tool unlocks, no shop, no second case.

## 6. Evidence board and verdict

- **Board v1:** Pin quotes/screenshots/timestamps; draw links. “Tag claim → attach proof” is **v2**.
- **60% gate:** The case defines a set of **required pins** (the three ahas plus enough context to make them readable). Filing unlocks when the player has pinned **≥ 60% of required pins** *and* drawn **≥ 1 valid contradiction link**. The remaining ~40% of required pins are recommended; filing early is allowed and risky.
- **Verdict:** Binary (`Fake guru` / `Not a fake guru`) plus a charge sheet of the brief’s claims (true / false / skip). Skipped claims count as incomplete, not as wrong.
- **Scoring (stub for MVP):** Compare charge sheet to ground truth. Each wrong claim mark hurts trust and pay. Correct binary + thin board = weak bonus. Wrong binary is the big hit (see §7).
- **End screen:** Show hidden “real” stats (actual win-rate theater, recycled assets, alt-account map) vs what the player marked.

Exact % math and pay formula can stay simple until the case is playable.

## 7. Career pressure (MVP-thin, campaign-shaped)

**Fantasy:** career sim, not XP gating.

| Outcome | Player cost (MVP) |
| --- | --- |
| False enforcement (call Fake, truth is not) | Lose money **and** trust. |
| Let a scammer walk (call Not fake, truth is Fake) | Lose trust; **boss enters the office immediately** after filing and says you let a scammer walk. Lighter money hit than false enforcement. |
| Too many wrong **convictions** (false Fake calls) across cases | Fired → **full start over**: money, trust, **and case log** (no gallery, no past reports). |

**Fired wipe:** New career. No kept unlocks, no case history. (MVP may only *show* the rule; implementing NG+ waits until there is more than one case.)

**Opinion locked for MVP:** Job-loss is the **campaign fail state**, not the tension *inside* the 45-minute case. Inside one case, tension is **being wrong on the record** (pay, trust, boss in the doorway). Show money/trust meters and a “fired at 0 trust → full wipe” tooltip so the fantasy is readable.

Innocent / reckless gurus are **long-game** verdict types, not in case 1.

## 8. Time

**Game-day clock**, not real-time. Player can wait or skip to the next scheduled post / next hour. No live-clock punishment for going slow. New posts can still **change the story** (guru deletes, doubles down, posts a new screenshot) so skipping is a choice, not AFK.

## 9. Progression (after loop is proven)

First unlock: **archive of deleted posts**. Then harder cases and other tools. Budget/reputation already exist as career meters from §7.

## 10. Out of scope for MVP

Sprite-heavy office, upgrades shop, multiple cases, claim-tagging board, undercover “buy the signals,” licensed product logos as set dressing, mobile, Phaser gameplay, Unity/Unreal. Twitter/X as the named social app is in scope (see §2).

## 11. Success (what “the loop is proven” means)

A stranger finishes case 1 and can say, without a tutorial dump: they **found at least two contradictions by reading**, **used the board to argue**, and **felt the verdict was a judgment call with a cost**, not a quiz with highlighted answers. If they only clicked marked clues, the loop is not proven.

## 12. Open questions

- Exact **required-pin list** for the 60% gate (once the ~20 posts exist).
- Final case-1 **display name / handle** (placeholder `@AtlasPips` until you name it).
