from decimal import Decimal
from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from database import SessionLocal
from models import (
    BodyType,
    Fuel,
    Make,
    ModelCode,
    Review,
    ShippingCountry,
    Transmission,
    Vehicle,
    VehicleCategory,
    VehicleModel,
)

app = FastAPI(title="Auto Platform API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def serialize_vehicle(v: Vehicle) -> dict:
    price = float(v.price) if v.price is not None else 0.0
    discount = float(v.discount_pct) if v.discount_pct is not None else 0.0
    original_price = (
        round(price / (1 - discount / 100), 2) if 0 < discount < 100 else price
    )

    steering_label = (
        "Right Hand Drive (RHD)"
        if getattr(v.steering, "value", v.steering) == "RHD"
        else "Left Hand Drive (LHD)"
        if getattr(v.steering, "value", v.steering) == "LHD"
        else str(v.steering or "Right Hand Drive (RHD)")
    )

    fuel_name = v.fuel.name.capitalize() if v.fuel else "Petrol"
    body_name = v.body_type.name if v.body_type else "Car"
    trans_name = v.transmission.name if v.transmission else "Automatic"
    origin_name = v.shipping_from.name if v.shipping_from else "Japan"
    make_name = v.make.name if v.make else ""
    model_name = v.model.name if v.model else ""
    model_code_val = v.model_code.code if v.model_code else ""

    return {
        "vehicle_id": v.vehicle_id,
        "ref_code": v.ref_code,
        "title": v.title,
        "subtitle": f"{model_code_val} · {fuel_name} · {trans_name}".strip(" ·"),
        "category": getattr(v.category, "value", v.category),
        "make": make_name,
        "model": model_name,
        "model_code": model_code_val,
        "fuel": fuel_name,
        "body_type": body_name,
        "transmission": trans_name,
        "steering": steering_label,
        "shipping_from": origin_name,
        "port": f"{origin_name} Export Port",
        "price": price,
        "original_price": original_price,
        "discount_pct": discount,
        "manufacture_year": v.manufacture_year,
        "manufacture_month": v.manufacture_month or 1,
        "mileage_km": v.mileage_km or 0,
        "engine_cc": v.engine_cc or 0,
        "color": "Standard Export Finish",
        "drive": "2WD",
        "interior": "Standard Trim",
        "is_new_arrival": bool(v.is_new_arrival),
        "images": [
            "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=80",
        ],
        "reviews": [
            {
                "id": r.review_id,
                "author": r.user.email.split("@")[0] if r.user and r.user.email else "Verified Buyer",
                "country": r.user.country if r.user and r.user.country else "Export Buyer",
                "rating": r.rating,
                "comment": r.comment or "",
            }
            for r in (v.reviews or [])
        ],
    }


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/filters")
def get_filters(db: Session = Depends(get_db)):
    return {
        "makes": db.scalars(select(Make.name).order_by(Make.name)).all(),
        "models": db.scalars(select(VehicleModel.name).order_by(VehicleModel.name)).all(),
        "model_codes": db.scalars(select(ModelCode.code).order_by(ModelCode.code)).all(),
        "fuels": db.scalars(select(Fuel.name).order_by(Fuel.name)).all(),
        "body_types": db.scalars(select(BodyType.name).order_by(BodyType.name)).all(),
        "transmissions": db.scalars(select(Transmission.name).order_by(Transmission.name)).all(),
        "shipping_countries": db.scalars(
            select(ShippingCountry.name).order_by(ShippingCountry.name)
        ).all(),
    }


@app.get("/vehicles")
def list_vehicles(
    db: Session = Depends(get_db),
    category: str | None = None,
    countries: str | None = None,
    transmissions: str | None = None,
    make: str | None = None,
    model: str | None = None,
    fuel: str | None = None,
    max_price: Decimal | None = Query(default=None),
    min_year: int | None = Query(default=None),
    min_engine_cc: int | None = Query(default=None),
    sort_by: str = "price_low_to_high",
):
    stmt = select(Vehicle).options(
        joinedload(Vehicle.make),
        joinedload(Vehicle.model),
        joinedload(Vehicle.model_code),
        joinedload(Vehicle.fuel),
        joinedload(Vehicle.body_type),
        joinedload(Vehicle.transmission),
        joinedload(Vehicle.shipping_from),
        joinedload(Vehicle.reviews).joinedload(Review.user),
    )

    if category and category != "all":
        try:
            stmt = stmt.where(Vehicle.category == VehicleCategory(category))
        except ValueError:
            pass

    if countries:
        country_list = [c.strip() for c in countries.split(",") if c.strip()]
        if country_list:
            stmt = stmt.join(Vehicle.shipping_from).where(
                ShippingCountry.name.in_(country_list)
            )

    if transmissions:
        trans_list = [t.strip() for t in transmissions.split(",") if t.strip()]
        if trans_list:
            stmt = stmt.join(Vehicle.transmission).where(
                Transmission.name.in_(trans_list)
            )

    if make:
        stmt = stmt.join(Vehicle.make).where(Make.name == make)

    if model:
        stmt = stmt.join(Vehicle.model).where(VehicleModel.name == model)

    if fuel:
        stmt = stmt.join(Vehicle.fuel).where(Fuel.name.ilike(fuel))

    if max_price is not None:
        stmt = stmt.where(Vehicle.price <= max_price)

    if min_year is not None:
        stmt = stmt.where(Vehicle.manufacture_year >= min_year)

    if min_engine_cc is not None:
        stmt = stmt.where(Vehicle.engine_cc >= min_engine_cc)

    order_map = {
        "price_low_to_high": Vehicle.price.asc(),
        "price_high_to_low": Vehicle.price.desc(),
        "discount_high_to_low": Vehicle.discount_pct.desc(),
        "year_new_to_old": Vehicle.manufacture_year.desc(),
        "year_old_to_new": Vehicle.manufacture_year.asc(),
        "engine_high_to_low": Vehicle.engine_cc.desc(),
        "new_arrivals": Vehicle.vehicle_id.desc(),
    }
    stmt = stmt.order_by(order_map.get(sort_by, Vehicle.price.asc()))

    vehicles = db.scalars(stmt).unique().all()
    return [serialize_vehicle(v) for v in vehicles]


@app.get("/vehicles/{vehicle_id}")
def get_vehicle(vehicle_id: int, db: Session = Depends(get_db)):
    stmt = (
        select(Vehicle)
        .options(
            joinedload(Vehicle.make),
            joinedload(Vehicle.model),
            joinedload(Vehicle.model_code),
            joinedload(Vehicle.fuel),
            joinedload(Vehicle.body_type),
            joinedload(Vehicle.transmission),
            joinedload(Vehicle.shipping_from),
            joinedload(Vehicle.reviews).joinedload(Review.user),
        )
        .where(Vehicle.vehicle_id == vehicle_id)
    )
    vehicle = db.scalars(stmt).unique().first()
    if vehicle is None:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    return serialize_vehicle(vehicle)