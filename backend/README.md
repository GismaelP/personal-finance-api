# Backend

FastAPI service for the personal finance app, managed with [uv](https://docs.astral.sh/uv/).

## Setup

```bash
cp .env.example .env
uv sync
uv run uvicorn app.main:app --reload
```

The API runs at <http://localhost:8000> with interactive docs at `/docs`.

## Layout

```text
app/
├── api/
│   ├── router.py          # Aggregates versioned routers
│   └── routes/            # health.py, transactions.py
├── core/config.py         # Pydantic settings (APP_* env vars)
├── schemas/               # Pydantic models
├── models/                # SQLModel database tables
├── services/              # Transaction database operations
└── main.py                # FastAPI app, CORS, router registration
```

## Endpoints

| Method | Path                     | Description                    |
| ------ | ------------------------ | ------------------------------ |
| GET    | `/`                      | Service metadata               |
| GET    | `/api/v1/health`         | Health and environment details |
| GET    | `/api/v1/transactions`   | List saved transactions      |
| POST   | `/api/v1/transactions`   | Create a transaction  |

## Database migrations

FastAPI applies pending Alembic revisions at startup. The default SQLite file is
`backend/transactions.db` when running from this directory. Set `APP_DATABASE_URL`
to use a different file. The initial revision adopts the existing prototype
`transactions` table if present, preserving its rows.

Run these commands from `backend/`:

```bash
uv run alembic current
uv run alembic upgrade head
uv run alembic revision --autogenerate -m "describe schema change"
uv run alembic check
```

Apply existing revisions before generating a new one. Review generated upgrade and
downgrade operations and commit the revision under `migrations/versions/`. Alembic
uses batch operations for SQLite schema changes.

## Commands

```bash
uv run pytest            # tests
uv run ruff check .      # lint
uv run ruff format .     # format
uv run ruff format --check .
```

## Configuration

Settings are read from environment variables with the `APP_` prefix, or from `.env`:

| Variable            | Default                     | Description                   |
| ------------------- | --------------------------- | ----------------------------- |
| `APP_ENVIRONMENT`   | `development`               | Environment label             |
| `APP_CORS_ORIGINS`  | `["http://localhost:3000"]` | JSON array of allowed origins |
| `APP_API_V1_PREFIX` | `/api/v1`                   | Versioned route prefix        |
| `APP_DATABASE_URL`  | `sqlite:///./transactions.db` | SQLAlchemy database URL     |

## Docker

```bash
docker build -t personal-finance-backend .
docker run --rm -p 8000:8000 personal-finance-backend
```
