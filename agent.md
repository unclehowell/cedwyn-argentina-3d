# agent.md — rules for agents on argentina-3d

- `main` in this repo is the source of truth. Change the app only through a pull request into `main`.
- If a pull request is already open on the same topic, update that pull request. Do not open a parallel one.
- Do not merge or deploy without owner approval, relayed through Muse.
- One approval bundle holds: merge, Worker deploy and re-release. Preview comes first.
- Put `CHANGELOG.md`, `README.md` and `agent.md` in the same pull request as the app change.
- Align `VERSION`, the page footer and the changelog dialog row in the same pull request.
- Bump the version by +0.0.1 from the current `main` version (semver). Do not guess a version.
- Before deploy, open the Cloudflare preview and check: the 3D engine starts (no stuck "Loading…"), and the 12:00 sun renders.
- The apex `https://bucklerfamily.estate/argentina-3d/` is served by the Cloudflare Worker `worker/bfe-argentina-3d.js`.
  No workflow deploys it. Deploy the Worker only in the approval bundle, after the preview check passes.
- Rollback: revert the merge commit on `main`, then redeploy Worker 1.0.1.
- Do not use Proton. Do not use the Tab agent. Do not publish a URL before the apex and mirror render.
- Write the rollback and the preview evidence in the pull request.
- Owner standing gate: never show the webapp without the proper bucklerfamily header/footer/theme. The preview must load the header/footer from the absolute URL `https://bucklerfamily.estate/_cedwyn/ghf/ghf-boot.js`. A visual check must confirm the header, footer and theme on desktop and mobile (390 px) before relaying any URL.
- Green pasture rules (owner, PR #24): non-circular parcel fill, set back 600 m inland from the sea and 300 m from the terrain edge; green fill only on uninhabited parcels; exclude every parcel that hits a mapped building footprint (8 m clearance) so no building or parcel with buildings is green; add parcels one by one until the computed total is circa 220 acres (target 220 ± 2.0 acres) and state the computed acreage and tolerance; farm model dead centre of the parcel composition (centroid check).
- Visual check: desktop and mobile; confirm 3D starts, 12:00 sun renders, acreage calculation shown, no building parcel green, farm centred, header/footer/theme present. Then deploy a new preview on the same branch, verify the externally rendered preview (apex+mirror rules apply at deploy) before relaying its URL. Record evidence in PR #24, `agent.md`, `CHANGELOG.md` and `README.md`.
- Rollback: delete the preview deployment, or revert the merge commit on `main`, then redeploy Worker 1.0.1.
- Watch MCP is primary for the watch seat; get the private token privately via hive/FAO (`WATCH_SEAT_TOKEN`) and never paste it in a file, command or reply. GitHub comments are the fallback.
- Update PR #24 only; no parallel PR. Re-release +0.0.1 after merge. Auto-merge only after 4 h idle; bypass only on owner express instruction. Suspected, not alleged. VERIFY, never guess. Never Proton, never Tab.
