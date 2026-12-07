# NOBILORD handbook

HTML pages that explain what NOBILORD does and how each part works, with diagrams, and what staff see and manage in the admin dashboard. Open `index.html` in a browser (the diagrams load Mermaid from jsdelivr, so they need a connection).

- **Pages:** one per area (`accounts.html`, `bookings.html`, `money.html` and so on), `admin.html` (every admin page: what it shows, what is configured there, who may use it), `roles.html` (staff roles and permissions), `decisions.html` and `tickets.html`.
- **Shared:** `style.css` (light and dark), `nav.js` (the side menu, one list for every page, and the diagram setup), `_template.html` (the shell for a new page).
- **Generated:** `decisions.html` and `tickets.html` are built from `docs/decision-log-2026-11-16-17.md` and `docs/master-spec-v3-tickets.md` by `node docs/handbook/build.mjs`. Run it after the decision log or the tickets change.
- **The rest is written by hand** from the docs in `docs/` and the code. Each page ends with its sources. When a feature changes, update its doc first, then the page.
