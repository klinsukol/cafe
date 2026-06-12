from fastapi import APIRouter
from typing import List
from schemas import Product, Order, OrderCreate, DailySummary
import services

router = APIRouter()

@router.get("/products", response_model=List[Product])
def read_products():
    return services.get_all_products()

@router.get("/orders", response_model=List[Order])
def read_orders():
    return services.get_all_orders()

@router.post("/orders", response_model=Order)
def create_new_order(order: OrderCreate):
    return services.create_order(order)

@router.get("/orders/daily-summary", response_model=DailySummary)
def get_summary():
    return services.get_daily_summary()
