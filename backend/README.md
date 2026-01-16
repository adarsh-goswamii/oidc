# OIDC Backend

FastAPI backend for the OIDC project.

## Setup

### Prerequisites

- Python 3.11+
- [uv](https://github.com/astral-sh/uv) package manager

### Installation

1. Install dependencies:
```bash
uv sync
```

2. Create a `.env` file (optional, for custom configuration):
```bash
cp .env.example .env
```

3. Initialize the database:
```bash
uv run alembic init alembic
uv run alembic revision --autogenerate -m "Initial migration"
uv run alembic upgrade head
```

## Running the Server

```bash
uv run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- API: http://localhost:8000
- Interactive docs: http://localhost:8000/docs
- Alternative docs: http://localhost:8000/redoc

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI application entry point
│   ├── config.py            # Application configuration
│   ├── database.py          # SQLAlchemy database setup
│   ├── api/
│   │   └── v1/
│   │       ├── api.py       # API router aggregation
│   │       └── endpoints/   # API endpoint modules
│   ├── models/              # SQLAlchemy models
│   └── schemas/             # Pydantic schemas
├── alembic/                 # Database migrations
├── pyproject.toml           # Project dependencies and config
└── README.md
```

## Development

### Adding Dependencies

```bash
uv add <package-name>
```

### Adding Dev Dependencies

```bash
uv add --dev <package-name>
```

### Database Migrations

Create a new migration:
```bash
uv run alembic revision --autogenerate -m "Description of changes"
```

Apply migrations:
```bash
uv run alembic upgrade head
```

Revert migration:
```bash
uv run alembic downgrade -1
```

## Environment Variables

See `.env.example` for available configuration options.
