import logging
from decimal import Decimal

from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.models import Customer, Order, OrderItem, Product
from app.schemas.order import OrderCreate, OrderItemRead, OrderRead
from app.utils.exceptions import InsufficientStockError, NotFoundError

logger = logging.getLogger(__name__)


class OrderService:
    def __init__(self, db: Session):
        self._db = db

    def list_orders(self) -> list[OrderRead]:
        orders = self._db.scalars(
            select(Order)
            .options(
                selectinload(Order.items).selectinload(OrderItem.product),
                selectinload(Order.customer),
            )
            .order_by(Order.created_at.desc())
        ).all()
        return [self._to_read(order) for order in orders]

    def get_order(self, order_id: int) -> OrderRead:
        order = self._fetch_order(order_id)
        return self._to_read(order)

    def create_order(self, payload: OrderCreate) -> OrderRead:
        customer = self._db.get(Customer, payload.customer_id)
        if not customer:
            raise NotFoundError("Customer", payload.customer_id)

        # Lock products for update within this transaction
        product_ids = [item.product_id for item in payload.items]
        products = {
            p.id: p
            for p in self._db.scalars(
                select(Product).where(Product.id.in_(product_ids)).with_for_update()
            ).all()
        }

        if len(products) != len(set(product_ids)):
            missing = set(product_ids) - set(products.keys())
            raise NotFoundError("Product", next(iter(missing)))

        qty_by_product: dict[int, int] = {}
        for line in payload.items:
            qty_by_product[line.product_id] = qty_by_product.get(line.product_id, 0) + line.quantity

        for product_id, needed in qty_by_product.items():
            product = products[product_id]
            if product.stock_quantity < needed:
                raise InsufficientStockError(product.sku, needed, product.stock_quantity)

        order = Order(customer_id=payload.customer_id, status="placed")
        self._db.add(order)
        self._db.flush()

        for line in payload.items:
            product = products[line.product_id]
            product.stock_quantity -= line.quantity
            self._db.add(
                OrderItem(
                    order_id=order.id,
                    product_id=product.id,
                    quantity=line.quantity,
                    unit_price=Decimal(str(product.price)),
                )
            )

        try:
            self._db.commit()
            logger.info("Order %s placed for customer %s", order.id, payload.customer_id)
        except Exception:
            self._db.rollback()
            raise

        return self.get_order(order.id)

    def _fetch_order(self, order_id: int) -> Order:
        order = self._db.scalar(
            select(Order)
            .where(Order.id == order_id)
            .options(
                selectinload(Order.items).selectinload(OrderItem.product),
                selectinload(Order.customer),
            )
        )
        if not order:
            raise NotFoundError("Order", order_id)
        return order

    @staticmethod
    def _to_read(order: Order) -> OrderRead:
        items = [
            OrderItemRead(
                id=item.id,
                product_id=item.product_id,
                quantity=item.quantity,
                unit_price=item.unit_price,
                product_name=item.product.name if item.product else None,
                product_sku=item.product.sku if item.product else None,
            )
            for item in order.items
        ]
        return OrderRead(
            id=order.id,
            customer_id=order.customer_id,
            status=order.status,
            created_at=order.created_at,
            items=items,
            customer_name=order.customer.name if order.customer else None,
        )
