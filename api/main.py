from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.wishes import router as wishes_router

app = FastAPI(
    title="FROST 2027 API",
    version="0.1.0",
    description="Backend API for Frost 2027 wishes wall"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "frost27-api"}

app.include_router(wishes_router)