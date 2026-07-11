---
name: Mockup sandbox bootstrap requires Node.js
description: createArtifact for mockup-sandbox fails silently with a PTY spawn error on projects that have no JS runtime installed yet.
---

On a project whose primary language is not JS/TS (e.g. a Streamlit/Python app), calling
`createArtifact({ artifactType: "mockup-sandbox", ... })` can fail with a `BOOTSTRAP_FAILED`
/ `PTY_ERROR: No such file or directory (os error 2)` when trying to spawn
`node .local/skills/artifacts/bootstrap.js`. The real cause is that `node` is not on PATH yet.

**Why:** the bootstrap script itself is a Node script, so it can't run before Node exists in
the environment. The error message points at the bootstrap script path, not at the missing
`node` binary, which is misleading.

**How to apply:** if `createArtifact` for mockup-sandbox fails this way, run
`installProgrammingLanguage({ language: "nodejs-20" })` (or check `which node`) first, then
retry `createArtifact`. Also double-check afterward that `npm install` actually ran inside
`artifacts/mockup-sandbox/` — the scaffolded folder can be created without dependencies
installed, causing the dev server workflow to fail with `vite: not found`. Run `npm install`
manually in that directory if so, then restart the "Component Preview Server" workflow.
