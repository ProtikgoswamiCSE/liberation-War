# Liberation War Archive (Frontend Prototype)

This project is a **static website** (HTML + CSS + JavaScript) for the **Liberation War Archive**. It provides:

- **Homepage** with featured items
- **Documents** catalog with search + filters + detail modal
- **Interviews** listing with embedded audio/video players + detail modal
- **Photographs gallery** with category filter, **zoom**, and **download**
- **Contact & Contribute** form with client-side validation and **localStorage** saving (prototype behavior)

> Important: This is a front-end prototype. For real contributions (especially file uploads), you must add a secure backend and store files server-side over **HTTPS**.

## Run locally (recommended)

Because browsers restrict some features when opening `index.html` directly, use a local server:

### Option A — Python (if installed)

```bash
python -m http.server 5500
```

Then open: `http://localhost:5500`

### Option B — Node.js (if installed)

```bash
npx --yes serve .
```

## File structure

- `index.html` — main page (all sections)
- `assets/css/styles.css` — styling (responsive + accessible)
- `assets/js/app.js` — data + UI logic (filters, modals, gallery zoom, form validation)

## Replace placeholder content (recommended)

The current site includes **placeholder entries** for documents/interviews/photos (for UI demonstration).

Edit these arrays in:

- `assets/js/app.js`
  - `DATA.documents`
  - `DATA.interviews`
  - `DATA.photos`

For production use, add:

- Verified **sources** and **provenance** for each document/photo
- Rights/usage permissions and attribution
- Consent notes for interviews where appropriate

## SEO notes

`index.html` includes:

- Meta description + keywords
- Open Graph metadata
- Basic JSON-LD structured data (`WebSite` + `Organization`)

When deploying, update:

- `link rel="canonical"`
- JSON-LD `url` and contact email

## Accessibility notes

Implemented:

- Skip link
- Semantic sections and headings
- Accessible modals (`<dialog>`)
- Keyboard-friendly controls

## Hosting / Deployment

For a local secure server with HTTPS you can:

- Use a reverse proxy like **Caddy** or **Nginx** with a local certificate (e.g. `mkcert`)
- Or host on an internal server with organization-managed TLS

## License

This code is provided for educational/project use. If you publish archival content, ensure you comply with copyright and permissions.


