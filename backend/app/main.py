from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# [Feature: System] [Ticket: PAD-SYS-000-INFRA-T01]
app = FastAPI(
    title="Padel Reservation API",
    version="0.1.0",
)

# CORS Configuration
origins = [
    "http://localhost:5188", # Frontend Container/Local
    "http://localhost:5173", # Vite Dev Server default
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from app.presentation.api.v1.routers import auth, users

app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(users.router, prefix="/api/v1/users", tags=["users"])

@app.get("/health")
def health_check():
    # [Ticket: PAD-SYS-000-INFRA-T01]
    return {"status": "ok", "service": "backend"}
