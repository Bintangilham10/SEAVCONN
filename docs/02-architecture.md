# 02 — Architecture

## High-Level Diagram

```
┌────────────────────────────────────────────────────────────┐
│                        Browser                             │
│                                                            │
│   ┌──────────────────────────────────────────────────┐    │
│   │           Next.js (port 3000)                    │    │
│   │                                                  │    │
│   │  App Router   React Context   shadcn/ui           │    │
│   │  /login       LabContext      Tailwind + CSS vars │    │
│   │  /(app)/...   localStorage                       │    │
│   │                                                  │    │
│   │  /api/backend/*  ──rewrites──►  localhost:4000   │    │
│   └──────────────────────────────────────────────────┘    │
└────────────────────────────────────────────────────────────┘
                              │
                    HTTP (port 4000)
                              │
              ┌───────────────────────────┐
              │    FastAPI (Uvicorn)       │
              │    app/main.py            │
              │    CORS: localhost:3000   │
              │    GET /                  │
              │    GET /api/health        │
              └───────────────────────────┘
```

---

## Frontend Architecture

### Routing (App Router)

```
src/app/
├── layout.tsx            ← root layout (wraps LabProvider)
├── page.tsx              ← redirect → /login
├── login/page.tsx         ← public login page
└── (app)/                ← route group: protected pages
    ├── layout.tsx         ← shared sidebar layout
    ├── dashboard/page.tsx
    ├── labs/
    │   ├── sea/page.tsx
    │   └── evconn/page.tsx
    ├── modules/page.tsx
    ├── submissions/page.tsx
    └── grading/page.tsx
```

### State: Lab Context

```
LabProvider (src/context/lab-context.tsx)
  ├── activeLab: "sea" | "evconn"
  ├── setActiveLab()
  │     ├── updates React state
  │     ├── writes to localStorage
  │     └── sets html[data-lab="sea|evconn"]
  └── helpers: isSeaLab, isEvconnLab, labLabel
```

### Theming

CSS variables in `globals.css` are overridden per `data-lab` attribute:

```css
html[data-lab="sea"] {
  --primary: ...;
  --lab-accent: ...;
}
html[data-lab="evconn"] {
  --primary: ...;
  --lab-accent: ...;
}
```

Tailwind utility classes (`bg-lab-accent`, `text-lab-accent`, etc.) consume these variables, so all themed components update instantly on lab switch — no JavaScript style injection needed.

---

## Backend Architecture

The FastAPI application (`backend/app/main.py`) is intentionally minimal:

- **CORS middleware** — whitelists `http://localhost:3000`
- **GET /** — service status (used by health checks and dashboards)
- **GET /api/health** — consumed by frontend proxy for status indicator

The path prefix `/api/` aligns with Next.js rewrite rules so the frontend can call `/api/backend/health` and have it transparently forwarded.

---

## Next Iterations (roadmap hints)

| Area         | Next Step                                                                         |
| ------------ | --------------------------------------------------------------------------------- |
| Auth         | Add `/api/auth/login` returning JWT; Next.js middleware to protect `(app)` routes |
| DB           | Add PostgreSQL via SQLAlchemy / Alembic in the backend                            |
| File Uploads | Backend endpoint + S3/local storage for submission artifacts                      |
| RBAC         | `role` claim in JWT; `Depends()` guards in FastAPI                                |
