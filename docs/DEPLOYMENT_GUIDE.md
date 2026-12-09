# Deployment guide

See [update instructions](UPDATE_EXISTING.md) for the existing repository. For a new deployment, put the contents of the ZIP at the root of an authorized repository, configure GitHub Pages to deploy from main/root and enable HTTPS. Verify redistribution permission before making the content public. Keep all required application files and `.nojekyll`. Use the same hosted address for subsequent releases.

For source edits, review your changes, format, then run `npm run release`. Do not push after a failed test. The service worker uses the exact bytes of the cached assets, so any formatting after building requires another build. The app cache identifier includes an asset fingerprint to separate revisions. For worker-logic-only changes, also increment the version in the worker, HTML, app and boot code.

After deployment, test installation, offline reopening, saved session recovery, backup restore, themes and layout on iPhone/iPad Safari and Android Chrome. Check that the footer version is current. Finish or save active exams before updating. Do not clear existing website data as a first troubleshooting step.
