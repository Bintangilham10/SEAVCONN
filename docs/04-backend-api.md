# 04 — Backend API

## Stack

- **FastAPI** `0.115.x` — async Python web framework
- **Uvicorn** `0.32.x` — ASGI server
- **python-dotenv** — optional `.env` loading

---

## Running the Server

```bash
cd backend
source .venv/bin/activate       # or .venv\Scripts\Activate.ps1 on Windows
uvicorn app.main:app --reload --port 4000
```

Interactive docs available at **http://localhost:4000/docs**

---

## Endpoints

### `GET /`

Returns the service status object.

**Response `200 OK`:**

```json
{
  "status": "ok",
  "service": "seavconn-backend",
  "version": "0.1.0"
}
```

---

### `GET /api/health`

Health-check endpoint. Used by the frontend proxy and monitoring tools.

**Response `200 OK`:**

```json
{
  "ok": true,
  "service": "backend"
}
```

---

## CORS Configuration

The backend whitelists `http://localhost:3000` (Next.js dev server):

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

For production, replace the wildcard origins with your actual frontend domain.

---

## Frontend Proxy

`frontend/next.config.mjs` rewrites `/api/backend/*` to `localhost:4000/api/*`:

```js
async rewrites() {
  return [
    {
      source: "/api/backend/:path*",
      destination: "http://localhost:4000/api/:path*",
    },
  ];
}
```

This means the frontend never exposes the backend port to the browser in production (when deployed behind a reverse proxy).

---

## Adding a New Endpoint

1. Open `backend/app/main.py`
2. Add your route function:

```python
@app.get("/api/my-resource", tags=["my-resource"])
async def get_my_resource():
    return {"data": []}
```

3. Restart Uvicorn (or rely on `--reload`)
4. Test at `http://localhost:4000/docs`

---

## Project Layout

```
backend/
├── app/
│   ├── __init__.py
│   └── main.py       ← FastAPI application + routes
├── requirements.txt
└── .env.example
```

As the project grows, split into:

```
app/
├── routers/          ← APIRouter per domain
├── models/           ← SQLAlchemy / Pydantic models
├── schemas/          ← Request/response Pydantic schemas
├── services/         ← Business logic
└── dependencies.py   ← Shared FastAPI Depends()
```
