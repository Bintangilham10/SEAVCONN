# SEAVCONN

A dual-lab platform supporting **SEA**  and **EVCONN** laboratory workflows.

---

## Tech Stack

| Layer     | Technology                                    |
| --------- | --------------------------------------------- |
| Frontend  | Next.js 14 (App Router), TypeScript, Tailwind |
| UI        | shadcn/ui, Radix UI primitives                |
| State     | React Context + localStorage                  |
| Backend   | FastAPI (Python 3.11+), Uvicorn               |
| Dev Proxy | Next.js rewrites → `localhost:4000`           |

---

## Repo Structure

```
seavconn/
├── README.md
├── .gitignore
├── docs/
│   ├── 00-overview.md
│   ├── 01-setup-local.md
│   ├── 02-architecture.md
│   ├── 03-frontend-ui.md
│   ├── 04-backend-api.md
│   └── 05-security-notes.md
├── frontend/
│   ├── src/
│   │   ├── app/           # Next.js App Router pages
│   │   ├── components/    # Shared + shadcn/ui components
│   │   ├── context/       # Lab Context (SEA / EVCONN)
│   │   ├── data/          # Dummy data (modules, etc.)
│   │   └── lib/           # Utility functions (cn, etc.)
│   ├── components.json    # shadcn/ui config
│   ├── tailwind.config.ts
│   └── package.json
└── backend/
    ├── app/
    │   ├── __init__.py
    │   └── main.py
    └── requirements.txt
```

---

## Quickstart

### Prerequisites

- Node.js 18+
- Python 3.11+
- pnpm (or npm / yarn)

### 1 — Clone & install

```bash
git clone https://github.com/your-org/seavconn.git
cd seavconn
```

### 2 — Frontend

```bash
cd frontend
pnpm install          # or npm install
cp .env.local.example .env.local
pnpm dev              # starts at http://localhost:3000
```

### 3 — Backend

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS / Linux:
source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 4000
# API available at http://localhost:4000
```

---

## Environment Variables

### frontend/.env.local

| Variable              | Default                 | Description           |
| --------------------- | ----------------------- | --------------------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | Backend base URL      |
| `NEXT_PUBLIC_APP_ENV` | `development`           | App environment label |

### backend/.env (optional)

| Variable  | Default | Description       |
| --------- | ------- | ----------------- |
| `APP_ENV` | `dev`   | Runtime env label |

---

## Documentation

See the [`/docs`](./docs/) folder for detailed guides:

- [Overview](./docs/00-overview.md)
- [Local Setup](./docs/01-setup-local.md)
- [Architecture](./docs/02-architecture.md)
- [Frontend UI](./docs/03-frontend-ui.md)
- [Backend API](./docs/04-backend-api.md)
- [Security Notes](./docs/05-security-notes.md)
