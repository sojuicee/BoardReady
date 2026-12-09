# V1.4.7 validation repair

The original tests assumed exact spacing and quote styles. The repaired tests read worker metadata and accept ordinary formatting changes to the release declaration. Integrity validation remains mandatory: reformatting a cached asset changes its SHA-256 digest. This package restores the original verified runtime files and their matching hashes. No application feature or content changes are included.

Before extracting, preserve any custom code edits. Use unzip -o from the existing repository, then run node tests/check-release.cjs && node tests/sw.test.cjs. Do not format the cached assets between extraction and deployment. Recheck the tests after edits.

Full source formatting is not part of this validation-only repair. Real-device installation and offline testing remain outstanding.
