from pydantic import BaseModel
from typing import List

class Product(BaseModel):
    id: int
    name: str
    price: float
    category: str
    image_url: str

class OrderItemCreate(BaseModel):
    product_id: int
    quantity: int

class OrderCreate(BaseModel):
    items: List[OrderItemCreate]

class Order(BaseModel):
    id: int
    date: str
    total_amount: float
    status: str

class DailySummary(BaseModel):
    total_revenue: float
    total_orders: int
    average_order_value: float
