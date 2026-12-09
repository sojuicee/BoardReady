# V1.4.6 changelog

- Mobile bottom navigation moved outside sticky header; remains hidden during active exams to avoid accidental exits, returns on results and other pages.
- Removed full-main focus outline while preserving control focus styles. Corrected footer and safe-area spacing.
- Navigation scroll resets occur after rendering, including next/previous question, exam completion and Back to progress. Same-question interactions preserve position; instant feedback scrolls to rationale. Question list expanded state is preserved on same-question interactions.
- Results pagination and Back to progress have independent spacing; on phones the latter is full width. Exam controls use consistent touch-friendly grids.
- Disabled Previous on first question. Bumped service-worker cache release to 1.4.6. Kept storage key, manifest identity, content and all seven themes unchanged.
- No new study content. Real-device regression testing remains necessary.

# V1.4.6 — Mobile layout hotfix

- Prevent full-main focus outline from crossing the creator footer; retain control-level focus indication.
- Move phone bottom navigation outside the sticky header, reserve its space once, and keep it hidden during active exams.
- Reset scrolling after rendering a new page, question, section break or results. Preserve position on answer selection, flags, bookmarks and confidence changes; move to feedback when revealed.
- Align exam navigation buttons and review pagination, improve wrapping, disable Previous on the first question.
- Bump service worker release to 1.4.6; retain existing app identity, storage key and database implementation. No forced reload.
- Preserve all 1,096 questions, 635 topics, 37 online sets and seven themes. No clinical content revision.

## Previous release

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
