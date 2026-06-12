from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import router
from database import test_connection

app = FastAPI(title="VibeCafe API")

# Allow CORS for Next.js frontend during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Welcome to VibeCafe API"}

@app.get("/health")
def health_check():
    """ตรวจสอบสถานะ API และการเชื่อมต่อ Supabase"""
    db_status = test_connection()
    return {
        "api": "ok",
        "database": db_status,
    }
