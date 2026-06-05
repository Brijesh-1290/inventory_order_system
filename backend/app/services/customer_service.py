import logging

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models import Customer
from app.schemas.customer import CustomerCreate, CustomerUpdate
from app.utils.exceptions import ConflictError, NotFoundError

logger = logging.getLogger(__name__)


class CustomerService:
    def __init__(self, db: Session):
        self._db = db

    def list_customers(self) -> list[Customer]:
        return list(self._db.scalars(select(Customer).order_by(Customer.id)).all())

    def get_customer(self, customer_id: int) -> Customer:
        customer = self._db.get(Customer, customer_id)
        if not customer:
            raise NotFoundError("Customer", customer_id)
        return customer

    def create_customer(self, payload: CustomerCreate) -> Customer:
        customer = Customer(**payload.model_dump())
        self._db.add(customer)
        try:
            self._db.commit()
            self._db.refresh(customer)
            logger.info("Created customer email=%s id=%s", customer.email, customer.id)
            return customer
        except IntegrityError:
            self._db.rollback()
            raise ConflictError(f"Customer email '{payload.email}' already exists") from None

    def update_customer(self, customer_id: int, payload: CustomerUpdate) -> Customer:
        customer = self.get_customer(customer_id)
        for field, value in payload.model_dump(exclude_unset=True).items():
            setattr(customer, field, value)
        try:
            self._db.commit()
            self._db.refresh(customer)
            return customer
        except IntegrityError:
            self._db.rollback()
            raise ConflictError(f"Customer email '{payload.email}' already exists") from None

    def delete_customer(self, customer_id: int) -> None:
        customer = self.get_customer(customer_id)
        self._db.delete(customer)
        self._db.commit()
