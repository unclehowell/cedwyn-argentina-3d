# Argentina Tŷ Mawr 3D world

The Argentina Tŷ Mawr 3D world webapp, served at [bucklerfamily.estate/argentina-3d/](https://bucklerfamily.estate/argentina-3d/) (direct route; the legacy /argentina/ path is retained).

It was split out of `unclehowell/cedwyn` (branch `section/argentina-3d`) on 5 Nov 2026, because that repository holds about 290 branches
(~43 GB with history) and a job on one webapp should never need the rest. This repository is a few MB
(12 files, 0.2 MB at the split).

## Get the code

```
git clone --depth 1 https://github.com/unclehowell/cedwyn-argentina-3d.git
```

## Where to send changes

The current estate split inventory lists this app as `mode: split-repo` and `deploy: repo`. **This repository's `main` branch is the app source of truth.**

1. Make app changes on a feature branch in this repository.
2. Open the pull request into this repository's `main`.
3. The estate build reads this repository directly for `deploy: repo` apps (see `tools/assemble.py` in `unclehowell/cedwyn`). It records the source commit and fails the build if the repository cannot be read; it does not fall back to a legacy branch.
4. Do not submit app changes to the retained `section/argentina-3d` branch in `unclehowell/cedwyn`. The central `sync-split-repos` workflow deliberately skips entries with `deploy: repo`; that branch is not this app's development or deployment source.

The local `mirror.yml` is mode-gated. While this app remains `split-repo`, it must not copy the old branch over this repository's `main`.

Full instructions: [REPO-SPLIT.md](https://github.com/unclehowell/cedwyn/blob/main/docs/REPO-SPLIT.md).


## Previews

Cloudflare Pages builds this repository itself (project `cedwyn-argentina-3d`): `main` at https://cedwyn-argentina-3d.pages.dev/ and every
branch or pull request at `https://<branch>.cedwyn-argentina-3d.pages.dev/`, with the link commented on the pull request.
`preview.yml` is the fallback route (wrangler with the secrets `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID`, unset; it stops quietly).

## Version, deploy and rollback

Current version: 0.10.2 (see `VERSION` and the page footer). `agent.md` lists the rules for agents who change this repo.

The apex at https://bucklerfamily.estate/argentina-3d/ is served by the Cloudflare Worker `worker/bfe-argentina-3d.js` (source 1.1.0).
The Worker reads HTML and `VERSION` fresh from `main`. A push to `main` is not live on the apex until the Worker is deployed
(manual Cloudflare deploy; no workflow deploys it).

Rollback: delete the broken preview deployment, or revert the merge commit on `main`, then redeploy Worker 1.0.1 in Cloudflare. After merge, re-release +0.0.1 from the merged `main` version. The mirror at
https://unclehowell.github.io/cedwyn-argentina-3d/ and the Pages site https://cedwyn-argentina-3d.pages.dev/ follow `main`.

## Preview checks and standing rules

- Owner standing gate: never show the webapp without the proper bucklerfamily header/footer/theme. The preview loads `https://bucklerfamily.estate/_cedwyn/ghf/ghf-boot.js` (absolute URL); the visual check must confirm the header, footer and theme on desktop and on mobile (390 px).
- Green pasture (owner correction 1 Jan 2027): the 220 acres are a compact square block inland/south-west of the farm, away from town and coast, drawn as square parcel lines on an 8 × 8 grid: 64 square parcels, 117.945 m side, 3.4375 acres each, total 220.00 acres (890,272 m², target 220 ± 2.0). Green only on uninhabited parcels and never a building or a parcel with a building: 0 mapped building hits in the block (8 m clearance), 600 m inland from the mapped sea, 300 m inside the terrain edge. The computed acreage, parcel size and exclusion checks are shown on screen and in Sources. The blue pond shape and all golf water sit inland/south inside the green block.
- Golf-course detail inside the green parcels (preview gate fix 2 Jan 2027): nine holes with dark cups and white rings, tall poles with big coloured flags, putting greens with thin white fringe rings, fairways, tees and sand bunkers, three bright blue ponds, a cart path, eight buggies and 26 golfers with caps and golf bags. Features are oversized and brightly coloured so holes, golfers and buggies are clearly distinct at desktop and mobile sizes; a Golf view frames them.
- Map layers never cover the farm, parcels or golf: map layers and skewer poles stay off on load and after the walkthrough; a chosen rail level shows alone at 45% opacity by default and the slider adjusts it. "Clean 3D view · maps off" hides maps.
- Great House layout: the default view and every 2027–2037 walkthrough stop show the completed GLB farmstead with a fresh white limewash render (not beige), Welsh slate roof and three chimneys (two stone, one red brick); the crude construction-stage house is not shown.
- Share buttons (Share, Copy link, X, Facebook, WhatsApp, Email) are visible and usable in a glass panel top-right on desktop and mobile.
- No year/acreage overlap: the year top is placed below the header chips and the map rail below the year, on desktop (1024×700) and mobile (390×844); the night notice sits in the chip row so it never covers the year.
- Verify the externally rendered preview before relaying its URL: 3D starts, 12:00 sun renders, header/footer/theme present, map layers do not cover the view, square parcel lines with no building parcel green, golf holes/flags/greens/golfers/buggies distinct inside green parcels, completed Great House layout with white walls, share buttons visible and usable, no year/acreage overlap, acreage text shown. Record the evidence in pull request #24, `agent.md`, `CHANGELOG.md` and this README.
- Auto-start: the 2027–2037 walkthrough still starts 3 s after boot when the visitor touches no control. Any deliberate use of a view button (for example Golf or 220 acres), a map rail level, the opacity slider, the walkthrough transport, tour modes, the share panel, the joystick, the tour panel or the 3D canvas before 3 s cancels the auto-start, so it never overrides the visitor's choice (v0.10.2, 2 Jan 2027).
- Watch MCP is the primary channel, with the private token kept private via hive/FAO (`WATCH_SEAT_TOKEN`); GitHub comments are the fallback when the token is not set.
- One pull request only (PR #24); no parallel PR. Auto-merge only after 4 h idle; bypass only on owner express instruction. Never use Proton or the Tab agent. Re-release +0.0.1 after merge. Suspected means suspected, not alleged. VERIFY, never guess.

## History before the split

The full history stays on the old branch: https://github.com/unclehowell/cedwyn/commits/section/argentina-3d

Latest commits on `section/argentina-3d` at the split:

| Date | Commit | Change |
| --- | --- | --- |
| 2026-11-05 | `0359f8a` | section/argentina-3d: note the Cloudflare staging preview URL in README |
| 2026-11-04 | `8d97ea5` | Argentina 3D v0.2.0: frame the helicopter view closer on phones |
| 2026-11-04 | `4f148f9` | Argentina 3D v0.2.0: changelog |
| 2026-11-04 | `2e65beb` | Argentina 3D v0.2.0: Tŷ Mawr rebuilt from three reference photographs, helicopter and ground views |
| 2026-11-04 | `b36e8de` | argentina-3d v0.1.0: stone and lime-wash textures cut from album photograph 098 |
| 2026-11-04 | `c8a7f9b` | argentina-3d v0.1.0: sky shader (three r160), README, changelog |
| 2026-11-04 | `3aaa5de` | argentina-3d v0.1.0: separate Patagonia 3D world with Tŷ Mawr reconstructed from the 1974 survey and album pho |

Never force-push; never delete the old branch.
