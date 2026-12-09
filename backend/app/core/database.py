from collections.abc import Iterator
from pathlib import Path

from alembic import command
from alembic.config import Config
from sqlalchemy.engine import make_url
from sqlmodel import Session, create_engine

from app.core.config import settings

database_url = make_url(settings.database_url)
connect_args = {"check_same_thread": False} if database_url.get_backend_name() == "sqlite" else {}
engine = create_engine(database_url, connect_args=connect_args)


def upgrade_database() -> None:
    config = Config(Path(__file__).resolve().parents[2] / "alembic.ini")
    with engine.begin() as connection:
        # SQLite begins transactions lazily. Lock before reading the revision so
        # simultaneous startups cannot both attempt the same migration.
        if connection.dialect.name == "sqlite":
            connection.exec_driver_sql("BEGIN IMMEDIATE")
        config.attributes["connection"] = connection
        command.upgrade(config, "head")


def get_session() -> Iterator[Session]:
    with Session(engine) as session:
        yield session
