# Deployment guide — BoardReady V1.4.6

## Updating an existing V1.4.5 deployment

1. Save a progress backup from Settings on each test device before upgrading.
2. Extract the hotfix ZIP and copy its files into the existing BoardReady Git repository, preserving the folder structure and `.git` directory. Do not create a new repository or change the Pages URL. The full project ZIP is also available if needed.
3. In VS Code, check `git status`, then run `git add .`, `git commit -m "Fix mobile exam layout in V1.4.6"`, and `git push`. Wait for Pages deployment to succeed.
4. Open the same website online. Save or finish any exam, close all open BoardReady browser tabs and installed app windows, then reopen online. If the old version remains, allow the update to finish and close/reopen again. Confirm V1.4.6 in the footer and offline readiness before going offline. Do not clear site data as an update step.
5. Test both immediate feedback and exam-style feedback on a phone: choose an answer near the bottom, move between questions, submit, scroll to the results controls and tap Back to progress. The bottom navigation is intentionally hidden during active exams and returns on results/other screens. Confirm saved progress and preferences survive the update.

## 1. Test locally on your Mac

Extract the ZIP. Open the project folder in VS Code. Open Terminal > New Terminal and run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000/ in Chrome. Wait for Ready for offline study. Test a short quiz, change a preset, reload, and verify the session can resume. In Chrome DevTools > Application > Service Workers, inspect the registration; under Cache Storage, verify the versioned cache. Use the Network panel's Offline option to test reloading. Stop the server with Ctrl+C when done. This tests your Mac only; other devices require HTTPS hosting. If a port is occupied, choose a different port. Changing origin/port changes local storage.

## 2. Content permission gate

Before uploading to a public GitHub repository or hosting publicly, check redistribution rights for the imported study notes, question banks and source material. Some sources are third-party and may be restricted. Publicly hosted JavaScript data can be downloaded by visitors. Keep the project private during development until authorized. The build does not grant redistribution permission, and no clinical certification is implied.

## 3. Publish using GitHub Pages (after clearance)

1. Sign in to GitHub and create a public repository named `boardready` (free public Pages option).
2. Upload the extracted project **contents**, including `.nojekyll`, not the ZIP or an extra wrapper folder. `index.html`, `sw.js` and `manifest.webmanifest` must sit at the repository root. Do not upload personal progress backups. Alternatively, initialize a Git repository in VS Code and push to GitHub.
3. Open repository Settings > Pages. Under Build and deployment, select Deploy from a branch, then `main` and `/(root)`, and save.
4. Wait for GitHub's deployment status to succeed. Open the actual URL shown by Pages. A typical URL is `https://YOUR-USERNAME.github.io/boardready/` (example only, not an existing link).
5. Enable Enforce HTTPS if offered. Open the HTTPS URL directly in Safari or Chrome and follow `USER_GUIDE.md`.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

A suitable alternative HTTPS static host can serve the same files. Avoid changing the URL or origin after users begin studying. For a private beta, use a hosting environment appropriate to your content permissions and confirm it supports service workers under HTTPS.

## 4. Release acceptance checklist

Test on an actual iPhone with Safari, an iPad with Safari, and an Android phone/tablet with Chrome. Use the hosted link, not a downloaded HTML preview or an in-app messaging browser. Record device model, OS, browser and version.

- Open online and wait until Ready for offline study. Install from the browser/home-screen instructions.
- Open the installed icon online. If offline preparation starts again, wait for it to complete in the installed app itself.
- Start a short quiz, choose an answer, verify rationale, bookmark and theme; close and reopen to verify recovery.
- Turn on airplane mode, then close/reopen the installed app and study notes, questions and practice. External links need internet.
- Test portrait, landscape, split view if supported, text size, all themes and reset cancellation. Confirm final reset only after backing up.
- Download a progress backup and restore it in the hosted app from the older HTML edition. Verify counts and preferences.
- Test a staged newer release while an exam is open. The old version should not force a reload. Complete or save the attempt, close all BoardReady windows and reopen online; verify new version and retained progress.
- Repeat offline launch after device restart. If caching/storage is unavailable, stay online and export progress. Do not clear browser data without a backup.

## 5. Future updates

Keep manifest `id`, scope and start URL stable. Update app version labels and bump `RELEASE` in `sw.js` whenever any cached file changes. Keep the precache list accurate. Deploy all assets as one release. Do not add `skipWaiting()` or forced reload while an exam may be open. Waiting updates activate once old clients close. After reopening online, the new release should show Ready for offline study. Recheck all acceptance tests. Service-worker/cache updates never intentionally clear progress storage. Use one active BoardReady window at a time. Backups remain essential.
