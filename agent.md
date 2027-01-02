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
- Green pasture rules (owner correction, PR #24): the green pasture sits in one compact block inland/south-west of the farm, away from the town and coast. Draw square parcel lines: 8 × 8 grid of 64 square parcels, 117.945 m side, 3.4375 acres each, total 220.00 acres (target 220 ± 2.0 acres, state computed acreage, m² and parcel size on screen and in Sources). Green only on uninhabited parcels and never a building or a parcel with a building: 0 mapped building hits in the block (8 m clearance); 600 m inland from the mapped sea; 300 m inside the terrain edge. The blue pond shape sits inland/south inside the green block.
- Golf detail inside the green parcels: flags, ponds, greens, holes (cups), golfers, paths and buggies. Never put golf or water outside green uninhabited parcels.
- Great House: the default view and the 2027–2037 walkthrough always show the completed Tŷ Mawr model (fresh white limewash render, Welsh slate roof, three chimneys: two stone and one red brick). Never show the crude construction-stage house in the default walkthrough.
- Year overlay: no overlap with the acreage line on desktop or mobile. The year top is set below the header chips; the map rail starts below the year.
- Preview gate rules (owner, 2 Jan 2027): map layers must never cover the farm, north parcels or golf; they stay off on load and after the walkthrough, and a chosen rail level shows alone at 45% by default (slider adjusts). Great House walls must be fresh white limewash render, not beige, with the Welsh slate roof and three chimneys. Golfers, buggies and holes must be clearly distinct at desktop and mobile sizes (oversized bright features, white rings on holes and greens; Golf view). Share buttons must be visible and usable. The night notice sits in the chip row so it never covers the year. Use glass panels, soft shadows, 16–24 px radii and tabular numerals; motion must be touch-safe and reduced-motion safe.
- Visual check: desktop and mobile; confirm 3D starts, 12:00 sun renders, acreage calculation shown, map layers do not cover the view, square parcel lines, golf holes/flags/greens/golfers/buggies distinct inside green parcels, no building parcel green, completed Great House layout (white walls, slate roof, three chimneys), share buttons visible and usable, no year/acreage overlap, header/footer/theme present. Then deploy a new preview on the same branch, verify the externally rendered preview (apex+mirror rules apply at deploy) before relaying its URL. Record evidence in PR #24, `agent.md`, `CHANGELOG.md` and `README.md`.
- Rollback: delete the preview deployment, or revert the merge commit on `main`, then redeploy Worker 1.0.1.
- Auto-start (2 Jan 2027, v0.10.2): the 2027–2037 walkthrough starts 3 s after boot only if the visitor has not used a control. Any pointer or key use of a view button, map rail, opacity slider, walkthrough transport, tour mode, share panel, joystick, tour panel or the 3D canvas cancels the 3 s auto-start so it never overrides a chosen view; `applyPreset` and `peelFromLayer` cancel it too. Do not restore an unconditional timer.
- Watch MCP is primary for the watch seat; get the private token privately via hive/FAO (`WATCH_SEAT_TOKEN`) and never paste it in a file, command or reply. GitHub comments are the fallback.
- Update PR #24 only; no parallel PR. Re-release +0.0.1 after merge. Auto-merge only after 4 h idle; bypass only on owner express instruction. Suspected, not alleged. VERIFY, never guess. Never Proton, never Tab.
