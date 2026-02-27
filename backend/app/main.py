from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="SEAVCONN Backend",
    description="API service for the SEAVCONN laboratory platform.",
    version="0.1.0",
)

# ---------------------------------------------------------------------------
# CORS — allow the Next.js dev server
# ---------------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.get("/", tags=["root"])
async def root():
    """Root endpoint — service status."""
    return {
        "status": "ok",
        "service": "seavconn-backend",
        "version": "0.1.0",
    }


@app.get("/api/health", tags=["health"])
async def health():
    """Health-check endpoint consumed by the frontend proxy."""
    return {"ok": True, "service": "backend"}
