from typing import List
from schemas import Product, Order, OrderCreate
from datetime import datetime, timezone
from database import supabase


def get_all_products() -> List[dict]:
    """ดึงสินค้าทั้งหมดจาก Supabase"""
    response = supabase.table("products").select("*").execute()
    return response.data


def get_all_orders() -> List[dict]:
    """ดึง orders ทั้งหมดจาก Supabase"""
    response = supabase.table("orders").select("*").order("date", desc=True).execute()
    return response.data


def create_order(order_data: OrderCreate) -> dict:
    """สร้าง order ใหม่ใน Supabase"""
    # ดึงราคาสินค้าจาก Supabase
    product_ids = [item.product_id for item in order_data.items]
    products_res = supabase.table("products").select("id, price").in_("id", product_ids).execute()
    price_map = {p["id"]: p["price"] for p in products_res.data}

    subtotal = sum(price_map.get(item.product_id, 0) * item.quantity for item in order_data.items)
    tax = subtotal * 0.07
    total = subtotal + tax

    # บันทึก order ลง Supabase
    new_order = {
        "date": datetime.now(timezone.utc).isoformat(),
        "total_amount": round(total, 2),
        "status": "completed",
    }
    res = supabase.table("orders").insert(new_order).execute()
    return res.data[0]


def get_daily_summary() -> dict:
    """ดึงสรุปยอดขายวันนี้จาก Supabase"""
    today = datetime.now(timezone.utc).date().isoformat()
    res = supabase.table("orders").select("total_amount").gte("date", today).execute()
    orders = res.data

    total_revenue = sum(o["total_amount"] for o in orders)
    total_orders = len(orders)
    avg = total_revenue / total_orders if total_orders > 0 else 0.0

    return {
        "total_revenue": round(total_revenue, 2),
        "total_orders": total_orders,
        "average_order_value": round(avg, 2),
    }

