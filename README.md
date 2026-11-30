## El7a2ny (إلحقني)

Emergency roadside assistance + Cairo transit prototype. React 18 · Vite · React Router · Leaflet/OpenStreetMap.
Arabic (RTL) by default with an English toggle (header button).

### Run locally

```bash
npm install
npm run dev
```

### What is dynamic now

| Area | Behaviour |
|---|---|
| State | Requests, provider sign-ups and the language persist in `localStorage` (`el7a2ny.db.v1`). |
| SOS / Roadside | The chosen type, notes, photo and map position flow into the request; the best provider is matched by distance + rating (Roadside lets you pick and sort). |
| Tracking | `/track/:id`. Status, ETA and the provider marker are derived from time (`services/sim.js`), so refresh continues the trip. Cancel, chat, call, complete and rate all work. |
| Map | Leaflet + OSM, GPS with fallback, tap the map to set your location. |
| Transport | Autocomplete over stations/landmarks, Dijkstra routing over metro lines 1–3, fastest vs fewest-transfers. |
| Provider sign-up | Validated form (Egyptian mobile, files). Status updates live when the admin reviews it, and approved providers join the matching pool. |
| Admin | PIN gate (demo PIN `1234`), filters, approve/reject/reopen. |

### Project layout

```
src/
  services/api.js   ← the ONLY data layer (async, localStorage). Swap this for the real DB.
  services/sim.js   ← tracking simulation (replace with server/realtime status)
  store.jsx         ← app state + actions, i18n, GPS, toasts
  data.js           ← seed data + constants; i18n.js ← UI strings
  transit.js        ← metro graph + routing
  pages/ components/
```

See `docs/DATABASE.md` for the planned move to a real database.
