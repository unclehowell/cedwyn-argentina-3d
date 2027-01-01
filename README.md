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

Current version: 0.10.1 (see `VERSION` and the page footer). `agent.md` lists the rules for agents who change this repo.

The apex at https://bucklerfamily.estate/argentina-3d/ is served by the Cloudflare Worker `worker/bfe-argentina-3d.js` (source 1.1.0).
The Worker reads HTML and `VERSION` fresh from `main`. A push to `main` is not live on the apex until the Worker is deployed
(manual Cloudflare deploy; no workflow deploys it).

Rollback: delete the broken preview deployment, or revert the merge commit on `main`, then redeploy Worker 1.0.1 in Cloudflare. After merge, re-release +0.0.1 from the merged `main` version. The mirror at
https://unclehowell.github.io/cedwyn-argentina-3d/ and the Pages site https://cedwyn-argentina-3d.pages.dev/ follow `main`.

## Preview checks and standing rules

- Owner standing gate: never show the webapp without the proper bucklerfamily header/footer/theme. The preview loads `https://bucklerfamily.estate/_cedwyn/ghf/ghf-boot.js` (absolute URL); the visual check must confirm the header, footer and theme on desktop and on mobile (390 px).
- Green pasture is a non-circular parcel fill, set back 600 m inland from the sea and 300 m from the terrain edge. Green fill is only on uninhabited parcels: any parcel that hits a mapped building footprint (8 m clearance) is never green. Parcels are added one by one until the computed total is 220 ± 2.0 acres; the computed acreage, parcel count and farm-to-centroid distance are shown on screen and in Sources. The farm model sits at the centre.
- Verify the externally rendered preview before relaying its URL: 3D starts, 12:00 sun renders, header/footer/theme present, green parcels inland with no building parcel green, farm at centre, acreage text shown. Record the evidence in pull request #24, `agent.md`, `CHANGELOG.md` and this README.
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
