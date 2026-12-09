# BoardReady Reviewer V1.4.7

Deployment stability release, based on the complete V1.4.6 project. This is a deployable static project, not a deployed website or native app.

## Updating an existing project

Use the full release ZIP, not a partial folder replacement. Read `UPDATE_EXISTING.md` and run `node tests/check-release.cjs` before committing. The check is read-only and fails for missing or changed required assets. The cache integrity hashes in `sw.js` must match the exact deployed bytes.

## Start here

1. Extract the ZIP into a folder and open that folder in VS Code.
2. In the VS Code terminal, run `python3 -m http.server 8000 --bind 127.0.0.1` from the folder containing `index.html`.
3. Open `http://localhost:8000/` in Chrome or Safari. Do not open the modular `index.html` with a local-file viewer. Localhost is a secure-context exception for service-worker development.
4. See `DEPLOYMENT_GUIDE.md` for HTTPS hosting and physical-device tests. The optional standalone HTML is distributed separately.

## Structure

- `index.html`: app shell and manifest links.
- `css/styles.css`: original themes, responsive layout, settings and mobile exam fixes.
- `js/app.js`: existing reviewer, exams, progress and smart learning logic. Kept together to reduce migration risk.
- `js/storage.js`: localStorage plus IndexedDB snapshot mirror, with fallback and timestamp selection.
- `js/boot.js`: starts the app after the storage read finishes or times out.
- `js/pwa.js`: installation help, offline readiness and update status.
- `data/content.js`: the original embedded JSON arrays wrapped in a JavaScript data assignment; 1,096 questions, 635 topics, 37 online sets. Not a separate file students need to manage.
- `sw.js`: versioned, scope-aware cache with integrity-checked fetches.
- `manifest.webmanifest`, `assets/icons/`: app installation metadata and icons.
- `tests/sw.test.cjs`: simulated service-worker regression tests (`node tests/sw.test.cjs`). No package installation needed.

## Important limits

The build preserves existing material exactly, including warnings. It is not independently clinically verified. Some source materials may have redistribution restrictions; secure permission or replace restricted material before making a public deployment or public repository. No patient data should be entered. Progress is stored on the device, not in a cloud account. Use one active study window at a time to avoid conflicting snapshots. Keep backups before upgrades, device changes, or clearing storage. Browser storage and cached assets may be evicted. Read `QA_REPORT.md` for verified checks versus pending physical-device tests.
