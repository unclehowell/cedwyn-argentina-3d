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
