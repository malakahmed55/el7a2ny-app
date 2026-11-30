# Moving to a real database

Everything the UI reads or writes goes through `src/services/api.js`. Each function is `async`
and returns plain JSON, so connecting a database means re-implementing those functions —
the pages and store do not change.

## Functions to implement
| api function | Table / action |
|---|---|
| `snapshot()` | list requests, applicants, providers |
| `createRequest()` | insert into `requests` (server picks/validates the provider) |
| `cancelRequest / completeRequest / rateRequest` | update `requests` |
| `sendMessage()` | insert into `messages` |
| `registerApplicant / reviewApplicant` | insert / update `applicants` (admin only) |

## Suggested schema
- **providers**: id, name, phone, services[], rating, jobs, vehicle, plate, lat, lng, online, approved
- **applicants**: id, name, phone (unique), kinds[], vehicle, state (pending/approved/rejected), reviewed_by, created_at
- **applicant_docs**: id, applicant_id, file_path, name, size  → files go to object storage, never to the table
- **requests**: id, user_id, domain, type, notes, photo_path, user_lat, user_lng, provider_id, status, eta_minutes, price_min, price_max, created_at, accepted_at, arrived_at, completed_at, cancelled_at, rating, comment
- **messages**: id, request_id, sender (user/provider), text, created_at

## Things the prototype fakes that the backend must own
1. **Auth** – the admin PIN is client-side only. Use real accounts + row-level rules/roles.
2. **Matching** – done in `createRequest` here; do it server-side (nearest *online* approved provider, widening radius).
3. **Status** – `sim.js` derives status from time. Replace with server status via realtime (subscriptions/websocket) and live provider GPS.
4. **Provider positions** – `dist/bearing` are fake offsets; use real coordinates.
5. **Chat auto-replies** – demo only (`store.jsx`).
