# V1.4.5 changelog

- Added manifest, install icons, scoped service worker and offline readiness check.
- Added installation help and waiting-update notice without forced exam reload.
- Split styles, content, app, storage and PWA code into maintainable files without changing question records or study materials.
- Kept the legacy storage key and backup format; added a timestamped IndexedDB mirror to hosted mode. Local-file and hosted storage are separate, so transfer via backup/restore.
- Study goal and Reset study progress use independent columns with a 14px gap; mobile stacks them.
- Initial Reset all progress control uses selected theme accent and soft colors. Final destructive confirmation stays red.
- Refined mobile input font size, safe-area spacing, overflow handling and reduced-motion support.
- Standalone backup HTML retains content and Settings fixes, but not PWA installation/caching or hosted IndexedDB adapter.
- No new questions, no removed questions, no clinical audit or actual deployment in this release.
