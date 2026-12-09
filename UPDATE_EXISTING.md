# Update an existing BoardReady V1.4.5 deployment

1. In BoardReady Settings, download a progress backup.
2. Replace index.html, css/styles.css, js/app.js and sw.js in the existing GitHub repository with the V1.4.6 versions. Alternatively copy the full extracted project into the same repository, preserving .git and any custom hosting configuration.
3. In VS Code terminal: `git add .`, `git commit -m "Fix mobile quiz layout in V1.4.6"`, `git push`.
4. Confirm GitHub Pages deployment succeeded. Keep the same published URL.
5. Save/finish any exam, close all BoardReady browser tabs and installed app windows, reopen online. Repeat after the update-ready notice if necessary. Verify footer says V1.4.6. Do not clear website data or uninstall as a first step.
6. Test question selection, Next, Submit section, answer review, Home, progress persistence and offline reopening on the iPhone. Existing progress should remain on the same origin and installation, but storage can be cleared by the browser.
