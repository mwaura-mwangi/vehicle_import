from sqlalchemy import text
from database import Base, engine
import models


def main() -> None:
    with engine.connect() as conn:
        version = conn.execute(text("SELECT version();")).scalar_one()
        print("Connected to PostgreSQL:", version)


    print("Tables to create:", list(Base.metadata.tables.keys()))
    Base.metadata.create_all(bind=engine)
    print("Tables created successfully.")


if __name__ == "__main__":
    main()