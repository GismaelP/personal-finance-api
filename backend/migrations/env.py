from alembic import context
from app.core.database import engine
from app.models.transaction import TransactionRecord
from sqlalchemy.engine import Connection
from sqlmodel.sql.sqltypes import AutoString

metadata = TransactionRecord.metadata


def render_item(kind, item, _autogen_context):
    if kind == "type" and isinstance(item, AutoString):
        return f"sa.String(length={item.length!r})"
    return False


if context.is_offline_mode():
    context.configure(url=engine.url, target_metadata=metadata, literal_binds=True)
    with context.begin_transaction():
        context.run_migrations()
else:
    connection = context.config.attributes.get("connection")

    def migrate(connection: Connection) -> None:
        context.configure(
            connection=connection,
            target_metadata=metadata,
            render_as_batch=True,
            render_item=render_item,
        )
        with context.begin_transaction():
            context.run_migrations()

    if connection is not None:
        migrate(connection)
    else:
        with engine.begin() as connection:
            migrate(connection)
