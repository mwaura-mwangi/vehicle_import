#check contents in the db

from sqlalchemy import func, select
from sqlalchemy.orm import joinedload
from database import SessionLocal
from models import (
    AutoPart,
    ContentItem,
    Make,
    Review,
    ShippingCountry,
    User,
    Vehicle,
    VehicleModel,
)


def main() -> None:
    with SessionLocal() as db:
        models_to_count = [
            ("makes", Make),
            ("models", VehicleModel),
            ("shipping_countries", ShippingCountry),
            ("vehicles", Vehicle),
            ("auto_parts", AutoPart),
            ("users", User),
            ("reviews", Review),
            ("content_items", ContentItem),
        ]
        print("=== Row Counts ===")
        for label, cls in models_to_count:
            count = db.scalar(select(func.count()).select_from(cls))
            print(f"  {label}: {count}")

        print("\n=== Seeded Vehicles ===")
        vehicles = db.scalars(
            select(Vehicle)
            .options(
                joinedload(Vehicle.make),
                joinedload(Vehicle.model),
                joinedload(Vehicle.shipping_from),
            )
            .order_by(Vehicle.vehicle_id)
        ).all()
        for v in vehicles:
            origin = v.shipping_from.name if v.shipping_from else "N/A"
            print(
                f"  {v.ref_code} | {v.title} | {v.make.name} {v.model.name} "
                f"| From: {origin} | ${v.price} | {v.manufacture_year}"
            )

        print("\n=== Content Items ===")
        for item in db.scalars(select(ContentItem).order_by(ContentItem.content_id)).all():
            print(f"  [{item.content_type.value}] {item.title} (/{item.slug})")


if __name__ == "__main__":
    main()