from typing import Annotated

from fastapi import APIRouter, Depends, status
from sqlmodel import Session

from app.core.database import get_session
from app.models.transaction import TransactionRecord
from app.schemas.transaction import Transaction, TransactionCreate
from app.services import transactions

router = APIRouter()

DatabaseSession = Annotated[Session, Depends(get_session)]


@router.get("", response_model=list[Transaction])
def list_transactions(session: DatabaseSession) -> list[TransactionRecord]:
    return transactions.list_transactions(session)


@router.post("", response_model=Transaction, status_code=status.HTTP_201_CREATED)
def create_transaction(payload: TransactionCreate, session: DatabaseSession) -> TransactionRecord:
    return transactions.create_transaction(session, payload)
