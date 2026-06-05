from fastapi import APIRouter

from app.routes import customers, orders, products

api_router = APIRouter()
api_router.include_router(products.router)
api_router.include_router(customers.router)
api_router.include_router(orders.router)
