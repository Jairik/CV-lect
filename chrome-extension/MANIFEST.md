# manifest.json (why this file exists)

Chrome extensions are declared in JSON. **JSON cannot contain comments**, so this file documents what each top-level key in `manifest.json` does.

| Field | Purpose |
|--------|--------|
| `manifest_version` | Must be `3` for modern (Manifest V3) extensions. |
| `name`, `version`, `description` | Shown on `chrome://extensions` and in the store. |
| `action` | Toolbar button: popup path and tooltip title. |
| `background.service_worker` | Single background script that runs as a service worker (event-driven, not a persistent page). |
| `permissions` | APIs your extension can call without a host (e.g. `storage`, `tabs`). |
| `host_permissions` | Origins where the extension may inject or read network details; keep as narrow as possible. |

Add optional sections when you need them, for example:

- `content_scripts` — JS/CSS injected into matching web pages.
- `options_page` — settings UI.
- `icons` — toolbar and store artwork.
