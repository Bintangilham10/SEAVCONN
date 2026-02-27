# 01 — Local Setup

## Prerequisites

| Tool    | Version | Notes                                                                                                 |
| ------- | ------- | ----------------------------------------------------------------------------------------------------- |
| Node.js | 18 +    | Use [nvm](https://github.com/nvm-sh/nvm) or [nvm-windows](https://github.com/coreybutler/nvm-windows) |
| pnpm    | 9 +     | `npm i -g pnpm`                                                                                       |
| Python  | 3.11 +  | Use [pyenv](https://github.com/pyenv/pyenv)                                                           |

---

## 1. Clone the repo

```bash
git clone https://github.com/your-org/seavconn.git
cd seavconn
```

---

## 2. Frontend

```bash
cd frontend
pnpm install
cp .env.local.example .env.local   # edit values if needed
pnpm dev
```

The app will be available at **http://localhost:3000**.

> `pnpm dev` starts Next.js in development mode with hot-module replacement.

### Environment variables (`frontend/.env.local`)

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_APP_ENV=development
```

---

## 3. Backend

```bash
cd backend

# Create and activate a virtual environment
python -m venv .venv

# Windows (PowerShell)
.venv\Scripts\Activate.ps1

# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env              # optional
uvicorn app.main:app --reload --port 4000
```

The API is available at **http://localhost:4000**.

Interactive API docs: **http://localhost:4000/docs** (Swagger UI)

---

## 4. Verify both services

```bash
# In a second terminal — check backend root
curl http://localhost:4000/
# → {"status":"ok","service":"seavconn-backend","version":"0.1.0"}

# Check health endpoint
curl http://localhost:4000/api/health
# → {"ok":true,"service":"backend"}

# Via the Next.js proxy (frontend must be running)
curl http://localhost:3000/api/backend/health
# → {"ok":true,"service":"backend"}
```

---

## 5. Common issues

| Issue                                | Fix                                                     |
| ------------------------------------ | ------------------------------------------------------- |
| `Module not found: @/components/...` | Make sure `pnpm install` completed without errors       |
| `uvicorn: command not found`         | Activate the virtual environment first                  |
| Port 3000 / 4000 already in use      | `npx kill-port 3000 4000` or change the ports           |
| Tailwind styles not applying         | Confirm `postcss.config.mjs` exists at `frontend/` root |
