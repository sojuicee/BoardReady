# QA report — BoardReady V1.4.5

## Verified in this environment

- Node syntax checks for all hosted JavaScript files and worker.
- Exact JSON equality of all three V1.4.1 data arrays in hosted and standalone builds. 1,096 unique question IDs, 635 study topics, 37 online sets, seven presets.
- Chromium in-memory rendering of hosted content and app code. These are not hosted-origin tests.
- Settings card gap measured at 14px. Seven presets × light/dark/system mode; reset colors change. Screenshot inspected at 1088px.
- Nine simulated viewports (320×568, 390×844, 600×960, 768×1024, 820×1180, 1024×768, 1088×844, 1440×900, 844×390), five screens (Settings, Home, Practice, Question bank, Notes), no horizontal document overflow in those checks.
- Practice setup, answer selection, rationale, completion and scoring. Reset confirmation/cancellation, preserving content and theme. Backup restoration and saved examination recovery in memory, using a mocked storage snapshot.
- Standalone in-memory startup. No uncaught page errors in the primary test.
- Simulated service-worker tests via `node tests/sw.test.cjs`: precache asset existence, readiness messages, offline navigation/data cache hits, external URL bypass, versioned cache retention until activation, scoped cleanup and missing-cache detection.

## Blocked or pending

The controlled Chromium environment blocks navigation to localhost (`ERR_BLOCKED_BY_ADMINISTRATOR`). Real service-worker registration, CacheStorage, offline reload, update lifecycle on a real origin, localStorage/IndexedDB persistence and installation prompts were **not** verified end-to-end. Simulations are not equivalent. No Safari/WebKit or physical iPhone/iPad/Android/Readdle tests were run. The PWA bypasses Readdle, rather than claiming to repair its file viewer.

The hosted storage adapter is implemented but needs real-origin testing (including fallback, reload and quota failure). Multiple simultaneously active study windows can overwrite snapshots; use one active window. The cache and saved data may be evicted; first online preparation is required. The app does not automatically sync devices. Verify backup downloads/restoration in actual mobile browsers. Review content redistribution rights and independently verify clinical materials before public release. The planned 1,524 questions remain an outstanding future content target.

See DEPLOYMENT_GUIDE.md for the release acceptance checklist. This build is a development/beta candidate, not certified for public release.
