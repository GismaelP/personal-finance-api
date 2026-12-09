from sqlmodel import Session, select

from app.models.transaction import TransactionRecord
from app.schemas.transaction import TransactionCreate


def list_transactions(session: Session) -> list[TransactionRecord]:
    return list(session.exec(select(TransactionRecord).order_by(TransactionRecord.id)))


def create_transaction(session: Session, payload: TransactionCreate) -> TransactionRecord:
    transaction = TransactionRecord(**payload.model_dump())
    session.add(transaction)
    session.commit()
    session.refresh(transaction)
    return transaction
