import os
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("❌ Missing SUPABASE_URL or SUPABASE_KEY in .env file")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)


def test_connection() -> dict:
    """ทดสอบการเชื่อมต่อ Supabase โดย query ตาราง products"""
    try:
        response = supabase.table("products").select("id").limit(1).execute()
        return {
            "status": "success",
            "message": "✅ เชื่อมต่อ Supabase สำเร็จ!",
            "supabase_url": SUPABASE_URL,
            "rows_returned": len(response.data),
        }
    except Exception as e:
        return {
            "status": "error",
            "message": f"❌ เชื่อมต่อ Supabase ไม่สำเร็จ: {str(e)}",
            "supabase_url": SUPABASE_URL,
        }
