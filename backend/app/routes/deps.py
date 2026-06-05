from typing import Annotated

from fastapi import Depends
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.services import CustomerService, OrderService, ProductService


def get_product_service(db: Session = Depends(get_db)) -> ProductService:
    return ProductService(db)


def get_customer_service(db: Session = Depends(get_db)) -> CustomerService:
    return CustomerService(db)


def get_order_service(db: Session = Depends(get_db)) -> OrderService:
    return OrderService(db)


ProductServiceDep = Annotated[ProductService, Depends(get_product_service)]
CustomerServiceDep = Annotated[CustomerService, Depends(get_customer_service)]
OrderServiceDep = Annotated[OrderService, Depends(get_order_service)]
