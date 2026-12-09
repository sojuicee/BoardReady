# Update the existing BoardReady GitHub project to V1.4.7

1. Download a progress backup from BoardReady Settings on each device. Save or finish any active exam. Save your own local source edits first if you have any; `git status` should show a clean working tree. Keep your existing project folder and `.git` history.
2. Download `BoardReady_V1.4.7_PWA.zip` into Downloads. Open the existing BoardReady folder in VS Code (the folder containing `.git` and `index.html`). The archive contains project files at its root, not an enclosing folder. Run:

```sh
git status
unzip -o "$HOME/Downloads/BoardReady_V1.4.7_PWA.zip" -d .
node tests/check-release.cjs
node tests/sw.test.cjs
```

If the archive has another filename or location, adjust the path. The unzip command overlays files, preserves `.git`, and does not delete unrelated files. If you have customized files, back them up and reconcile before applying the archive. If either test fails, stop. If Node is unavailable, install Node.js first. Do not delete the js directory.

3. Review the changes. `js/boot.js`, `js/pwa.js`, `js/storage.js` and `js/app.js` must all exist. No required files should be shown as deleted.

```sh
git status
git remote set-url origin https://github.com/sojuicee/BoardReady.git
git add .
git diff --cached --stat
git commit -m "Release BoardReady V1.4.7 deployment stability update"
git push
```

4. Check GitHub Actions and Settings > Pages. Use the existing published URL shown there, with exact casing and path. Do not change the site URL or manifest identity. Deployment must complete successfully before testing.
5. Reopen BoardReady online on each device. Save/finish active work, close all BoardReady windows and installed app sessions, then reopen. If an update is waiting, repeat after the update is ready. Verify V1.4.7 in the footer. Confirm Ready for offline study before disconnecting. If a broken previous deployment cannot open, first test the existing URL in a fresh browser context to separate deployment issues from cached-client issues. Do not clear existing browser data as a first step; it may erase progress.
6. Recheck a practice attempt, results layout, saved session, theme, backups, and offline reopen on iPhone, iPad and Android. These checks remain necessary. Retain backups. Public redistribution permissions and independent clinical review remain separate release requirements.
