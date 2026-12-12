from decimal import Decimal
from sqlalchemy import select
from sqlalchemy.orm import Session

from database import SessionLocal
from models import (
    AutoPart,
    BodyType,
    ContentItem,
    ContentType,
    Fuel,
    Make,
    ModelCode,
    Review,
    ShippingCountry,
    SteeringSide,
    Transmission,
    User,
    Vehicle,
    VehicleCategory,
    VehicleModel,
)


def get_or_create(db: Session, model, defaults: dict | None = None, **lookup):
    instance = db.scalar(select(model).filter_by(**lookup))
    if instance is not None:
        return instance
    params = {**lookup, **(defaults or {})}
    instance = model(**params)
    db.add(instance)
    db.flush()
    return instance


def seed() -> None:
    with SessionLocal() as db:
        # Shipping countries from sketch
        countries_data = [
            ("Japan", "JP"),
            ("Singapore", "SG"),
            ("UK", "GB"),
            ("UAE", "AE"),
            ("Thailand", "TH"),
            ("Korea", "KR"),
            ("China", "CN"),
            ("Taiwan", "TW"),
            ("Australia", "AU"),
            ("Belgium", "BE"),
            ("Philippines", "PH"),
        ]
        countries = {}
        for name, code in countries_data:
            countries[name] = get_or_create(
                db, ShippingCountry, name=name, defaults={"code": code}
            )

        # Fuels, body types, transmissions
        fuels = {
            name: get_or_create(db, Fuel, name=name)
            for name in ["petrol", "diesel", "hybrid", "electric"]
        }
        body_types = {
            name: get_or_create(db, BodyType, name=name)
            for name in ["Sedan", "SUV", "Hatchback", "Wagon", "Truck", "Bus", "Van"]
        }
        transmissions = {
            name: get_or_create(db, Transmission, name=name)
            for name in ["Automatic", "Manual", "CVT"]
        }

        # Makes, models, and model codes
        toyota = get_or_create(db, Make, name="Toyota")
        nissan = get_or_create(db, Make, name="Nissan")
        isuzu = get_or_create(db, Make, name="Isuzu")

        corolla_fielder = get_or_create(
            db, VehicleModel, make_id=toyota.make_id, name="Corolla Fielder"
        )
        land_cruiser = get_or_create(
            db, VehicleModel, make_id=toyota.make_id, name="Land Cruiser Prado"
        )
        x_trail = get_or_create(
            db, VehicleModel, make_id=nissan.make_id, name="X-Trail"
        )
        elf_truck = get_or_create(
            db, VehicleModel, make_id=isuzu.make_id, name="Elf"
        )

        code_nke165 = get_or_create(
            db, ModelCode, model_id=corolla_fielder.model_id, code="NKE165G"
        )
        code_trj150 = get_or_create(
            db, ModelCode, model_id=land_cruiser.model_id, code="TRJ150W"
        )
        code_t32 = get_or_create(
            db, ModelCode, model_id=x_trail.model_id, code="DBA-T32"
        )
        code_npr85 = get_or_create(
            db, ModelCode, model_id=elf_truck.model_id, code="NPR85"
        )

        # Sample vehicles (cars, truck, bus)
        vehicles_data = [
            {
                "ref_code": "REF-10001",
                "title": "2020 Toyota Corolla Fielder Hybrid",
                "category": VehicleCategory.USED_CAR,
                "make_id": toyota.make_id,
                "model_id": corolla_fielder.model_id,
                "model_code_id": code_nke165.model_code_id,
                "fuel_id": fuels["hybrid"].fuel_id,
                "body_type_id": body_types["Wagon"].body_type_id,
                "transmission_id": transmissions["CVT"].transmission_id,
                "shipping_from_id": countries["Japan"].country_id,
                "price": Decimal("8400.00"),
                "discount_pct": Decimal("10.00"),
                "steering": SteeringSide.RIGHT,
                "manufacture_year": 2020,
                "manufacture_month": 6,
                "mileage_km": 62000,
                "engine_cc": 1500,
                "is_new_arrival": True,
            },
            {
                "ref_code": "REF-10002",
                "title": "2019 Toyota Land Cruiser Prado TX",
                "category": VehicleCategory.USED_CAR,
                "make_id": toyota.make_id,
                "model_id": land_cruiser.model_id,
                "model_code_id": code_trj150.model_code_id,
                "fuel_id": fuels["petrol"].fuel_id,
                "body_type_id": body_types["SUV"].body_type_id,
                "transmission_id": transmissions["Automatic"].transmission_id,
                "shipping_from_id": countries["UAE"].country_id,
                "price": Decimal("29500.00"),
                "discount_pct": Decimal("5.00"),
                "steering": SteeringSide.RIGHT,
                "manufacture_year": 2019,
                "manufacture_month": 3,
                "mileage_km": 78500,
                "engine_cc": 2700,
                "is_new_arrival": True,
            },
            {
                "ref_code": "REF-10003",
                "title": "2018 Nissan X-Trail 2.0X",
                "category": VehicleCategory.USED_CAR,
                "make_id": nissan.make_id,
                "model_id": x_trail.model_id,
                "model_code_id": code_t32.model_code_id,
                "fuel_id": fuels["petrol"].fuel_id,
                "body_type_id": body_types["SUV"].body_type_id,
                "transmission_id": transmissions["CVT"].transmission_id,
                "shipping_from_id": countries["Singapore"].country_id,
                "price": Decimal("11200.00"),
                "discount_pct": Decimal("15.00"),
                "steering": SteeringSide.RIGHT,
                "manufacture_year": 2018,
                "manufacture_month": 9,
                "mileage_km": 84000,
                "engine_cc": 2000,
                "is_new_arrival": False,
            },
            {
                "ref_code": "REF-10004",
                "title": "2017 Isuzu Elf Light Duty Truck",
                "category": VehicleCategory.USED_TRUCK,
                "make_id": isuzu.make_id,
                "model_id": elf_truck.model_id,
                "model_code_id": code_npr85.model_code_id,
                "fuel_id": fuels["diesel"].fuel_id,
                "body_type_id": body_types["Truck"].body_type_id,
                "transmission_id": transmissions["Manual"].transmission_id,
                "shipping_from_id": countries["Japan"].country_id,
                "price": Decimal("15800.00"),
                "discount_pct": Decimal("0.00"),
                "steering": SteeringSide.RIGHT,
                "manufacture_year": 2017,
                "manufacture_month": 11,
                "mileage_km": 115000,
                "engine_cc": 3000,
                "is_new_arrival": True,
            },
            {
                "ref_code": "REF-10005",
                "title": "2018 Isuzu Elf Shuttle Bus",
                "category": VehicleCategory.USED_BUS,
                "make_id": isuzu.make_id,
                "model_id": elf_truck.model_id,
                "model_code_id": code_npr85.model_code_id,
                "fuel_id": fuels["diesel"].fuel_id,
                "body_type_id": body_types["Bus"].body_type_id,
                "transmission_id": transmissions["Manual"].transmission_id,
                "shipping_from_id": countries["Thailand"].country_id,
                "price": Decimal("18900.00"),
                "discount_pct": Decimal("7.50"),
                "steering": SteeringSide.RIGHT,
                "manufacture_year": 2018,
                "manufacture_month": 4,
                "mileage_km": 96000,
                "engine_cc": 3000,
                "is_new_arrival": False,
            },
        ]

        seeded_vehicles = []
        for item in vehicles_data:
            ref_code = item["ref_code"]
            defaults = {k: v for k, v in item.items() if k != "ref_code"}
            seeded_vehicles.append(
                get_or_create(db, Vehicle, ref_code=ref_code, defaults=defaults)
            )

        # Sample auto parts
        get_or_create(
            db,
            AutoPart,
            name="Front Brake Pad Set",
            defaults={
                "part_number": "04465-12600",
                "price": Decimal("65.00"),
                "shipping_from_id": countries["Japan"].country_id,
            },
        )
        get_or_create(
            db,
            AutoPart,
            name="Oil Filter Element",
            defaults={
                "part_number": "90915-YZZD4",
                "price": Decimal("18.50"),
                "shipping_from_id": countries["UK"].country_id,
            },
        )

        # Sample user & customer review (placeholder hash for dev seeding)
        demo_user = get_or_create(
            db,
            User,
            email="buyer@example.com",
            defaults={
                "password_hash": "seeded-dev-placeholder-replace-with-pwdlib-hash",
                "country": "Kenya",
            },
        )
        existing_review = db.scalar(
            select(Review).where(
                Review.user_id == demo_user.user_id,
                Review.vehicle_id == seeded_vehicles[0].vehicle_id,
            )
        )
        if existing_review is None:
            db.add(
                Review(
                    user_id=demo_user.user_id,
                    vehicle_id=seeded_vehicles[0].vehicle_id,
                    rating=5,
                    comment="Clean inspection sheet and smooth export paperwork.",
                )
            )

        # Content hub items (reviews, videos, wiki, comparison, blog)
        content_seed = [
            (
                ContentType.CAR_REVIEW,
                "Toyota Corolla Fielder Hybrid Buyer Guide",
                "corolla-fielder-hybrid-buyer-guide",
                "Fuel economy, cabin space, and import tips for the NKE165G chassis.",
                None,
            ),
            (
                ContentType.CAR_REVIEW_VIDEO,
                "Walkaround: 2019 Land Cruiser Prado TX",
                "walkaround-2019-land-cruiser-prado-tx",
                "Exterior, undercarriage, and interior walkaround video notes.",
                "https://example.com/videos/prado-tx-walkaround",
            ),
            (
                ContentType.CAR_WIKI,
                "How Japanese Chassis & Model Codes Work",
                "how-japanese-chassis-model-codes-work",
                "Reference guide for decoding model codes, engine families, and trims.",
                None,
            ),
            (
                ContentType.CAR_COMPARISON,
                "Nissan X-Trail vs Toyota Corolla Fielder",
                "nissan-x-trail-vs-toyota-corolla-fielder",
                "Comparing ride height, cargo capacity, engine displacement, and running costs.",
                None,
            ),
            (
                ContentType.BLOG,
                "Checklist Before Importing a Used Vehicle",
                "checklist-before-importing-used-vehicle",
                "Key steps covering inspection reports, shipping origins, and customs clearance.",
                None,
            ),
        ]
        for c_type, title, slug, body, video_url in content_seed:
            get_or_create(
                db,
                ContentItem,
                slug=slug,
                defaults={
                    "content_type": c_type,
                    "title": title,
                    "body": body,
                    "video_url": video_url,
                    "author_id": demo_user.user_id,
                },
            )

        db.commit()
        print("Database seeded successfully.")


if __name__ == "__main__":
    seed()