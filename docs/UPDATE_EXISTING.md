# Update an existing BoardReady repository

This is a complete package. It is safe to merge files using unzip rather than replacing folders in Finder. Do not delete `.git` or create a new repository.

1. Export study progress in the running application. Close VS Code to avoid format-on-save while extracting. Open macOS Terminal and navigate to your existing project folder.
2. Back up your local project (including uncommitted changes) outside the repository:

```sh
backup="$HOME/Downloads/BoardReady-backup-$(date +%Y%m%d-%H%M%S)"
ditto "$PWD" "$backup"
```

3. Extract the complete package at the repository root:

```sh
unzip -o "$HOME/Downloads/BoardReady_V1.4.8_Clean.zip" -d .
```

4. The six old root documentation files now live in `docs/`. After confirming your backup, remove the old copies (not README.md):

```sh
rm -f CHANGELOG.md DEPLOYMENT_GUIDE.md QA_REPORT.md REPAIR_NOTES.md UPDATE_EXISTING.md USER_GUIDE.md
```

5. Run `npm test`. The packaged files already have matching hashes. If it fails, inspect the difference from the package before rebuilding. For intentional edits use `npm run release` after reviewing them.
6. Run `git add .` and `git --no-pager diff --cached --stat`. Only obsolete root documentation should be deleted, not application files.
7. Commit and push. Check Pages deployment, then save/close any active sessions and reopen the installed app online. Confirm V1.4.8 and offline readiness before testing airplane mode. Do not clear browser data.
