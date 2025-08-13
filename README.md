# Log Ingestion and Querying System

This repo contains a backend (Node.js + Express + Socket.IO) and a frontend (React + Vite) for ingesting and querying logs. Data persists in a single JSON file `backend/logs.json`.

## Run locally (development)

### Backend

```
cd backend
npm install
npm run dev
```

Backend: http://localhost:5000

### Frontend

```
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:3000

The frontend connects to the backend via REST and via WebSockets (socket.io) for realtime log pushes.

## Run with Docker (production-like)

From repo root:

```
docker-compose up --build
```

- Backend will be at http://localhost:5000
- Frontend will be available at http://localhost:3000 (served by nginx)

## API

- `POST /logs` — ingest a single log (must conform to schema)
- `GET /logs` — query logs with optional query params: `level`, `message`, `resourceId`, `timestamp_start`, `timestamp_end`, `traceId`, `spanId`, `commit`

## Real-time

Clients can connect to the backend Socket.IO endpoint (same host) and listen for `new_log` events. Backend emits each newly ingested log.

## Notes

- `backend/logs.json` is mounted as a volume in docker-compose so logs persist across container restarts.
