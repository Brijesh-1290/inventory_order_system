import logging

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models import Product
from app.schemas.product import ProductCreate, ProductUpdate
from app.utils.exceptions import ConflictError, NotFoundError

logger = logging.getLogger(__name__)


class ProductService:
    def __init__(self, db: Session):
        self._db = db

    def list_products(self) -> list[Product]:
        return list(self._db.scalars(select(Product).order_by(Product.id)).all())

    def get_product(self, product_id: int) -> Product:
        product = self._db.get(Product, product_id)
        if not product:
            raise NotFoundError("Product", product_id)
        return product

    def create_product(self, payload: ProductCreate) -> Product:
        product = Product(**payload.model_dump())
        self._db.add(product)
        try:
            self._db.commit()
            self._db.refresh(product)
            logger.info("Created product sku=%s id=%s", product.sku, product.id)
            return product
        except IntegrityError:
            self._db.rollback()
            raise ConflictError(f"Product SKU '{payload.sku}' already exists") from None

    def update_product(self, product_id: int, payload: ProductUpdate) -> Product:
        product = self.get_product(product_id)
        for field, value in payload.model_dump(exclude_unset=True).items():
            setattr(product, field, value)
        try:
            self._db.commit()
            self._db.refresh(product)
            return product
        except IntegrityError:
            self._db.rollback()
            raise ConflictError("Product update violates unique constraint") from None

    def delete_product(self, product_id: int) -> None:
        product = self.get_product(product_id)
        self._db.delete(product)
        self._db.commit()
