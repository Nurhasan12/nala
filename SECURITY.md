# Security Policy

## Supported Versions

Only the latest release of **Nala** published under [GitHub Releases](https://github.com/Nurhasan12/nala/releases) receives security updates.

## Verifying Downloads

Every official release includes a `.sha256` checksum file (`Nala-macOS.dmg.sha256`).
The official 1-line installer (`scripts/install.sh`) verifies this SHA256 checksum automatically before installing.
You can also verify a manual download in Terminal:

```bash
shasum -a 256 -c Nala-macOS.dmg.sha256
```

## Privacy & Permissions Overview

- **Privacy-first anonymous analytics (optional):** Nala sends minimal, anonymous daily-active and feature-usage counts via **TelemetryDeck** using a locally generated random UUID hashed with SHA-256. No IP addresses, names, emails, hardware IDs, clipboard content, scratchpad notes, to-dos, or files are ever collected. You can turn this off anytime in **Settings → Overview → Privacy & Analytics**.
- **Network calls (HTTPS only):**
  - `api.github.com` — optional update check (at most once per 24 hours).
  - `nom.telemetrydeck.com` — optional anonymous usage signals (opt-out in Settings, 0% idle CPU / no polling).
  - `lrclib.net` — only when Synced Lyrics are enabled for Spotify / Apple Music, sending track title, artist, album, and duration.
- **Clipboard History:** Stored strictly in RAM (never written to disk) and automatically ignores concealed/transient password manager items (1Password, Bitwarden, iCloud Keychain, etc.).
- **Camera (Quick Mirror):** Stays completely off until opened manually and stops automatically on close or after 45 seconds.
- **Local state:** Stored locally in `state.json` with owner-only permissions (`0600`).

## Reporting a Vulnerability

If you discover a security vulnerability in Nala or its installer, please **do not** open a public issue.
Report it privately via GitHub Security Advisories:

- https://github.com/Nurhasan12/nala/security/advisories/new

We aim to acknowledge reports within 48 hours and release a fix promptly.
