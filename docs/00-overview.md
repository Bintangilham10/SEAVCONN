# 00 — SEAVCONN Overview

## What is SEAVCONN?

**SEAVCONN** is a dual-laboratory web platform that supports two distinct academic lab tracks:

| Lab        | Full Name                           | Focus Area                                              |
| ---------- | ----------------------------------- | ------------------------------------------------------- |
| **SEA**    | Software Engineering & Architecture | Backend design, APIs, CI/CD, observability              |
| **EVCONN** | Embedded & Connected Systems        | Embedded firmware, IoT protocols, automotive networking |

The platform allows students and instructors to switch between lab contexts seamlessly. The active lab is persisted in the browser (`localStorage`) and reflected on the `<html data-lab="...">` attribute, driving CSS variable-based theme switching.

---

## Goals (Scope v0.1)

- UI-first, no database or real auth yet
- Lab context switching with CSS theming
- Module browsing, submission listing, and basic grading UI
- FastAPI backend with health endpoints
- Monorepo structure ready for incremental growth

---

## Out of Scope (v0.1)

- Real authentication / JWT
- Database (PostgreSQL, etc.)
- File upload for submissions
- Role-based access control

---

## Key Design Decisions

1. **Monorepo** — frontend and backend in one repo for easier local development.
2. **App Router** — Next.js 14 App Router for layouts and nested routing.
3. **CSS variables + `data-lab` attribute** — lightweight theming without a theme library.
4. **React Context + localStorage** — avoids unnecessary global state management overhead for this scope.
5. **FastAPI on port 4000** — separate from Next.js dev server (port 3000); the frontend proxies `/api/backend/*` via `next.config.mjs` rewrites.
