from fastapi import APIRouter, status

from app.routes.deps import OrderServiceDep
from app.schemas.order import OrderCreate, OrderRead

router = APIRouter(prefix="/orders", tags=["orders"])


@router.get("", response_model=list[OrderRead])
def list_orders(service: OrderServiceDep):
    return service.list_orders()


@router.get("/{order_id}", response_model=OrderRead)
def get_order(order_id: int, service: OrderServiceDep):
    return service.get_order(order_id)


@router.post("", response_model=OrderRead, status_code=status.HTTP_201_CREATED)
def create_order(payload: OrderCreate, service: OrderServiceDep):
    return service.create_order(payload)
