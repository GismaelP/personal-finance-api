from datetime import date
from decimal import Decimal

from sqlalchemy import Numeric
from sqlmodel import Field, SQLModel


class TransactionRecord(SQLModel, table=True):
    __tablename__ = "transactions"

    id: int | None = Field(default=None, primary_key=True)
    description: str = Field(max_length=200)
    amount: Decimal = Field(sa_type=Numeric(12, 2))
    category: str = Field(max_length=50)
    occurred_on: date
