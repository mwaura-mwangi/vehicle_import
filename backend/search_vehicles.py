from sqlalchemy import Select, desc, asc, select
from sqlalchemy.orm import Session
from models import ShippingCountry, Vehicle, ContentItem


def build_vehicle_query(
        *,
        make_id: int | None = None,
        model_id: int | None = None,
        model_code_id: int | None = None,
        fuel_id: int | None = None,
        body_type_id: int | None = None,
        transmission_id: int | None = None,
        shipping_from_name: str | None = None,
        min_price: float | None = None,
        max_price: float | None = None,
        min_year: int | None = None,
        max_year: int | None = None,
        min_mileage: int | None = None,
        max_mileage: int | None = None,
        min_engine_cc: int | None = None,
        max_engine_cc: int | None = None,
        sort_by: str = "new_arrivals",
) -> Select:
    stmt = select(Vehicle)

    if make_id is not None:
        stmt = stmt.where(Vehicle.make_id == make_id)
    if model_id is not None:
        stmt = stmt.where(Vehicle.model_id == model_id)
    if model_code_id is not None:
        stmt = stmt.where(Vehicle.model_code_id == model_code_id)
    if fuel_id is not None:
        stmt = stmt.where(Vehicle.fuel_id == fuel_id)
    if body_type_id is not None:
        stmt = stmt.where(Vehicle.body_type_id == body_type_id)
    if transmission_id is not None:
        stmt = stmt.where(Vehicle.transmission_id == transmission_id)

    if shipping_from_name and shipping_from_name.lower() != "all":
        stmt = stmt.join(ShippingCountry).where(ShippingCountry.name == shipping_from_name)


    if min_price is not None:
        stmt = stmt.where(Vehicle.price >= min_price)
    if max_price is not None:
        stmt = stmt.where(Vehicle.price <= max_price)
    if min_year is not None:
        stmt = stmt.where(Vehicle.manufacture_year >= min_year)
    if max_year is not None:
        stmt = stmt.where(Vehicle.manufacture_year <= max_year)
    if min_mileage is not None:
        stmt = stmt.where(Vehicle.mileage_km >= min_mileage)
    if max_mileage is not None:
        stmt = stmt.where(Vehicle.mileage_km <= max_mileage)
    if min_engine_cc is not None:
        stmt = stmt.where(Vehicle.engine_cc >= min_engine_cc)
    if max_engine_cc is not None:
        stmt = stmt.where(Vehicle.engine_cc <= max_engine_cc)


    sort_map = {
        "price_high_to_low": desc(Vehicle.price),
        "price_low_to_high": asc(Vehicle.price),
        "discount_high_to_low": desc(Vehicle.discount_pct),
        "discount_low_to_high": asc(Vehicle.discount_pct),
        "year_new_to_old": desc(Vehicle.manufacture_year),
        "year_old_to_new": asc(Vehicle.manufacture_year),
        "ref_new_to_old": desc(Vehicle.vehicle_id),
        "engine_high_to_low": desc(Vehicle.engine_cc),
        "engine_low_to_high": asc(Vehicle.engine_cc),
        "new_arrivals": desc(Vehicle.created_at),

    }
    stmt = stmt.order_by(sort_map.get(sort_by, desc(Vehicle.created_at)))
    return stmt

def search_vehicles(db: Session, **filters) -> list[Vehicle]:
    stmt = build_vehicle_query(**filters)
    return list(db.scalars(stmt).all())