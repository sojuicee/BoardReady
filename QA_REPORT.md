# QA report — BoardReady V1.4.6

## Hotfix checks executed

- Chromium in-memory rendering of the actual hosted HTML, CSS, content and app script, with a mocked storage adapter; mobile/touch context. Nine simulated viewports: 320×568, 375×667, 390×844, 430×932, 600×960, 768×1024, 844×390, 1024×768 and 1440×900.
- In every viewport: 30-question practice with delayed feedback, answer selection near bottom without scroll jump, next and previous navigation returning to top, result page returning to top, no horizontal document overflow in exam/results, result pagination and Back to progress returning to top.
- At widths up to 600px: bottom navigation hidden in an active exam, visible on results; result pagination and Back to progress separated by at least 12px; creator footer fully above the fixed bottom nav when scrolled to end. Main programmatic focus does not draw a full-page outline.
- 390px: immediate feedback, confidence rating, rationale visible below sticky header, saved-session recovery in memory, dark theme/Settings, standalone HTML startup. No uncaught page errors in the regression script.
- Node syntax checks on all JavaScript files. Service-worker logic simulation passed precache, offline readiness, offline navigation/data hits, external URL bypass, waiting cache retention and scoped cleanup, missing-cache detection. RELEASE bumped to 1.4.6.
- Byte-for-byte content and storage adapter comparison with V1.4.5: unchanged. Runtime counts 1,096 questions, 635 topics, 37 online sets and 7 presets.

## Not verified

Real-origin browser navigation to localhost was blocked (ERR_BLOCKED_BY_ADMINISTRATOR). Actual PWA installation, offline reopening, service-worker activation on GitHub Pages, persistent browser storage and physical iPhone/iPad/Android rendering remain unverified. The screenshot-reported line is consistent with the original full-main focus outline; this is a source-based diagnosis, not a reproduced iPhone WebKit bug. Verify on the reporting iPhone after deployment. Preserve backups. No clinical accuracy or content permission audit was performed in this hotfix.
