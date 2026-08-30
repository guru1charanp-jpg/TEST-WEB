from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.supabase_client import supabaseObject as supabase

app = FastAPI(
    title="Olist Dashboard API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "Olist Backend API is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.get("/customers")
def get_customers():

    response = (
        supabase
        .table("customers")
        .select("*")
        .limit(10)
        .execute()
    )

    return response.data
@app.get("/api/kpis")
def get_kpis():

    customers = (
        supabase
        .table("customers")
        .select("customer_id", count="exact")
        .execute()
    )

    orders = (
        supabase
        .table("orders")
        .select("order_id", count="exact")
        .execute()
    )

    products = (
        supabase
        .table("products")
        .select("product_id", count="exact")
        .execute()
    )

    sellers = (
        supabase
        .table("sellers")
        .select("seller_id", count="exact")
        .execute()
    )

    return {
        "total_customers": customers.count,
        "total_orders": orders.count,
        "total_products": products.count,
        "total_sellers": sellers.count
    }