"""Create the transactions table and adopt existing prototype data."""

import sqlalchemy as sa
from alembic import op

revision = "0001_transactions"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "transactions",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("description", sa.String(200), nullable=False),
        sa.Column("amount", sa.Numeric(12, 2), nullable=False),
        sa.Column("category", sa.String(50), nullable=False),
        sa.Column("occurred_on", sa.Date(), nullable=False),
        if_not_exists=True,
    )


def downgrade() -> None:
    op.drop_table("transactions")
