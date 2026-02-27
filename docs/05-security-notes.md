# 05 — Security Notes

> **v0.1 scope**: no real authentication or database yet. This document describes current limitations and the intended security path for future iterations.

---

## Current State (v0.1)

| Area              | Status       | Notes                                                           |
| ----------------- | ------------ | --------------------------------------------------------------- |
| Authentication    | **Stub**     | Login form navigates to dashboard after 600 ms; no token issued |
| Authorization     | **None**     | All `(app)` routes are accessible without credentials           |
| CORS              | **Dev-only** | `allow_origins=["http://localhost:3000"]`                       |
| Secret management | **N/A**      | No secrets in use yet                                           |
| Input validation  | **N/A**      | No user-submitted data persisted                                |
| HTTPS             | **None**     | HTTP only in local dev                                          |

---

## Planned — Authentication

When adding real auth:

1. **Backend**: Add `POST /api/auth/login` returning a signed JWT (use `python-jose` or `authlib`).
2. **Frontend**: Store the JWT in an `httpOnly` cookie (never `localStorage`) via a Next.js API Route.
3. **Frontend**: Add a Next.js Middleware (`middleware.ts`) that checks for the cookie on every request to `(app)/*` and redirects unauthenticated users to `/login`.

```ts
// middleware.ts (skeleton)
import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("sc_token");
  if (!token && req.nextUrl.pathname.startsWith("/(app)")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}
```

---

## Planned — CORS (Production)

Replace the hardcoded localhost origin with an environment variable:

```python
origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
app.add_middleware(CORSMiddleware, allow_origins=origins, ...)
```

---

## Planned — HTTPS

- **Local dev**: use `mkcert` to generate a self-signed cert and pass it to Uvicorn via `--ssl-keyfile` / `--ssl-certfile`.
- **Production**: terminate TLS at a reverse proxy (nginx, Caddy, or a cloud load balancer) and keep the internal services on HTTP.

---

## Secrets Management

- Never commit `.env.local` or `.env` files (they are in `.gitignore`).
- Use a secrets manager (HashiCorp Vault, AWS Secrets Manager, Azure Key Vault) for production credentials.
- For CI/CD, inject secrets as environment variables from your pipeline's secret store.

---

## Dependency hygiene

- **Frontend**: run `pnpm audit` regularly; update shadcn components with `pnpx shadcn@latest diff`.
- **Backend**: pin exact versions in `requirements.txt` and run `pip-audit` in CI.

---

## Input Validation (future)

All future backend endpoints that accept body payloads should use **Pydantic v2 models** so FastAPI validates and sanitizes input automatically before it reaches business logic.
