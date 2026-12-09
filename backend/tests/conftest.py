from collections.abc import Iterator
from pathlib import Path

import pytest
from app.core import database
from app.main import app
from fastapi.testclient import TestClient
from sqlmodel import create_engine


@pytest.fixture
def client(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Iterator[TestClient]:
    engine = create_engine(
        f"sqlite:///{tmp_path / 'transactions.db'}",
        connect_args={"check_same_thread": False},
    )
    monkeypatch.setattr(database, "engine", engine)
    try:
        with TestClient(app) as test_client:
            yield test_client
    finally:
        engine.dispose()
