# QA report — BoardReady V1.4.7

## Executed

- Node release preflight passed for 12 required cached assets, `.nojekyll`, SHA-256 integrity hashes, manifest and relative paths, startup dependencies, version alignment and JavaScript syntax. Counts: 1,096 question records with distinct IDs, 635 study topics, 37 online practice sets.
- Service-worker logic tests using Node mocks: verified precache/readiness, offline entry/data retrieval, bypass of external URLs, rejection of a missing required script, rejection of mismatched asset bytes, preservation of the old active cache when a new install fails, versioned activation and scoped cache cleanup, missing cache detection and repair only with matching bytes. These tests simulate browser behavior; the mock explicitly enforces integrity.
- Chromium in-memory UI regression with mock storage adapter: nine viewport sizes from 320×568 to 1440×900. Delayed feedback answer selection, next/previous scroll, submission, results pagination, footer spacing, navigation and Back to progress passed. At 390px instant feedback, confidence, saved session in memory, theme/Settings and standalone startup passed. No uncaught page errors reported by the test.
- Embedded content, storage adapter, manifest and icons unchanged from the complete V1.4.6 release. No clinical verification performed.

- Additional heading regression: verified no outline on the exam header, report eyebrow or first content child after programmatic focus; verified keyboard Tab still produces visible focus on a real control. Nine viewport flows rerun after spacing patch; standalone startup passed. Exam and report screenshots captured at 390 × 844 CSS pixels.

## Not verified

Real localhost browser navigation was blocked by the environment (ERR_BLOCKED_BY_ADMINISTRATOR). Actual service-worker installation with integrity requests, offline reopening, persistent storage across sessions, update activation on GitHub Pages, physical-device Safari/iPadOS/Android rendering and live repository status are pending. No live repository changes were made. Keep one active study window and export backups. Independent clinical review and content redistribution permissions remain unresolved.

- Negative preflight test: removing `js/boot.js` from a disposable copy triggered a nonzero exit and a missing-file warning.
