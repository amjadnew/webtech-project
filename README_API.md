# API integration (demo)

## Goal
Replace the local `localStorage`-based applied-program list with a simple HTTP API.

## Suggested approach (minimal for this project)
1. Create a tiny backend that exposes:
   - `GET /api/applied?userId=...` → returns `{ appliedIds: [...] }`
2. On the frontend:
   - In `index.html` / `app.js`, when user ticks **Applied**, call:
     - `POST /api/applied` with `{ userId, programId, applied: true }`.
   - In `my_applications.html`, call `GET /api/applied` and render only those IDs.

## Why a backend is needed
Browser `fetch()` calls can only talk to a real server (not `localStorage`).

## Implementation note
This repo currently has no backend. Add one if your teacher/project expects an API.


