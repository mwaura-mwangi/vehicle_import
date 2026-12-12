from datetime import datetime
from decimal import Decimal
import enum
from sqlalchemy import (
    Boolean,
    DateTime,
    Enum,
    ForeignKey,
    Index,
    Integer,
    Numeric,
    String,
    Text,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base


class VehicleCategory(str, enum.Enum):
    USED_CAR = "used_car"
    USED_TRUCK = "used_truck"
    USED_BUS = "used_bus"


class SteeringSide(str, enum.Enum):
    RIGHT = "right"
    LEFT = "left"


class ContentType(str, enum.Enum):
    CAR_REVIEW = "car_review"
    CAR_REVIEW_VIDEO = "car_review_video"
    CAR_WIKI = "car_wiki"
    CAR_COMPARISON = "car_comparison"
    BLOG = "blog"


# Filter Tables

class Make(Base):
    __tablename__ = "makes"

    make_id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)

    models: Mapped[list["VehicleModel"]] = relationship(back_populates="make")
    vehicles: Mapped[list["Vehicle"]] = relationship(back_populates="make")


class VehicleModel(Base):
    __tablename__ = "models"

    model_id: Mapped[int] = mapped_column(primary_key=True)
    make_id: Mapped[int] = mapped_column(ForeignKey("makes.make_id"), nullable=False)
    name: Mapped[str] = mapped_column(String(100), nullable=False)

    make: Mapped["Make"] = relationship(back_populates="models")
    model_codes: Mapped[list["ModelCode"]] = relationship(back_populates="model")
    vehicles: Mapped[list["Vehicle"]] = relationship(back_populates="model")


class ModelCode(Base):
    __tablename__ = "model_codes"

    model_code_id: Mapped[int] = mapped_column(primary_key=True)
    model_id: Mapped[int] = mapped_column(ForeignKey("models.model_id"), nullable=False)
    code: Mapped[str] = mapped_column(String(50), nullable=False)

    model: Mapped["VehicleModel"] = relationship(back_populates="model_codes")
    vehicles: Mapped[list["Vehicle"]] = relationship(back_populates="model_code")


class Fuel(Base):
    __tablename__ = "fuels"

    fuel_id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)  # e.g., diesel, petrol

    vehicles: Mapped[list["Vehicle"]] = relationship(back_populates="fuel")


class BodyType(Base):
    __tablename__ = "body_types"

    body_type_id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)

    vehicles: Mapped[list["Vehicle"]] = relationship(back_populates="body_type")


class Transmission(Base):
    __tablename__ = "transmissions"

    transmission_id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)

    vehicles: Mapped[list["Vehicle"]] = relationship(back_populates="transmission")


class ShippingCountry(Base):
    __tablename__ = "shipping_countries"

    country_id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    code: Mapped[str | None] = mapped_column(String(10))

    vehicles: Mapped[list["Vehicle"]] = relationship(back_populates="shipping_from")
    auto_parts: Mapped[list["AutoPart"]] = relationship(back_populates="shipping_from")


# Core Inventory Tables

class Vehicle(Base):
    __tablename__ = "vehicles"
    __table_args__ = (
        Index("ix_vehicles_price", "price"),
        Index("ix_vehicles_year_month", "manufacture_year", "manufacture_month"),
        Index("ix_vehicles_engine_cc", "engine_cc"),
    )

    vehicle_id: Mapped[int] = mapped_column(primary_key=True)
    ref_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    category: Mapped[VehicleCategory] = mapped_column(
        Enum(VehicleCategory), default=VehicleCategory.USED_CAR, nullable=False
    )

    make_id: Mapped[int] = mapped_column(ForeignKey("makes.make_id"), nullable=False)
    model_id: Mapped[int] = mapped_column(ForeignKey("models.model_id"), nullable=False)
    model_code_id: Mapped[int | None] = mapped_column(ForeignKey("model_codes.model_code_id"))
    fuel_id: Mapped[int | None] = mapped_column(ForeignKey("fuels.fuel_id"))
    body_type_id: Mapped[int | None] = mapped_column(ForeignKey("body_types.body_type_id"))
    transmission_id: Mapped[int | None] = mapped_column(ForeignKey("transmissions.transmission_id"))
    shipping_from_id: Mapped[int | None] = mapped_column(
        ForeignKey("shipping_countries.country_id")
    )

    price: Mapped[Decimal] = mapped_column(Numeric(12, 2), nullable=False)
    discount_pct: Mapped[Decimal] = mapped_column(Numeric(5, 2), default=Decimal("0.00"), nullable=False)
    steering: Mapped[SteeringSide] = mapped_column(
        Enum(SteeringSide), default=SteeringSide.RIGHT, nullable=False
    )

    manufacture_year: Mapped[int | None] = mapped_column(Integer)
    manufacture_month: Mapped[int | None] = mapped_column(Integer)  # 1..12
    mileage_km: Mapped[int | None] = mapped_column(Integer)
    engine_cc: Mapped[int | None] = mapped_column(Integer)
    is_new_arrival: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    make: Mapped["Make"] = relationship(back_populates="vehicles")
    model: Mapped["VehicleModel"] = relationship(back_populates="vehicles")
    model_code: Mapped["ModelCode | None"] = relationship(back_populates="vehicles")
    fuel: Mapped["Fuel | None"] = relationship(back_populates="vehicles")
    body_type: Mapped["BodyType | None"] = relationship(back_populates="vehicles")
    transmission: Mapped["Transmission | None"] = relationship(back_populates="vehicles")
    shipping_from: Mapped["ShippingCountry | None"] = relationship(back_populates="vehicles")
    reviews: Mapped[list["Review"]] = relationship(back_populates="vehicle")


class AutoPart(Base):
    __tablename__ = "auto_parts"

    part_id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    part_number: Mapped[str | None] = mapped_column(String(100))
    price: Mapped[Decimal] = mapped_column(Numeric(12, 2), nullable=False)
    shipping_from_id: Mapped[int | None] = mapped_column(
        ForeignKey("shipping_countries.country_id")
    )
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    shipping_from: Mapped["ShippingCountry | None"] = relationship(back_populates="auto_parts")


# Users & Reviews

class User(Base):
    __tablename__ = "users"

    user_id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False, index=True)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    country: Mapped[str | None] = mapped_column(String(100))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    reviews: Mapped[list["Review"]] = relationship(back_populates="user")
    content_items: Mapped[list["ContentItem"]] = relationship(back_populates="author")


class Review(Base):
    __tablename__ = "reviews"

    review_id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.user_id"), nullable=False)
    vehicle_id: Mapped[int | None] = mapped_column(ForeignKey("vehicles.vehicle_id"))
    rating: Mapped[int] = mapped_column(Integer, nullable=False)  # e.g., 1..5
    comment: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    user: Mapped["User"] = relationship(back_populates="reviews")
    vehicle: Mapped["Vehicle | None"] = relationship(back_populates="reviews")


# Reviews, Videos, Wiki, Comparisons & Blog

class ContentItem(Base):
    __tablename__ = "content_items"

    content_id: Mapped[int] = mapped_column(primary_key=True)
    content_type: Mapped[ContentType] = mapped_column(Enum(ContentType), nullable=False, index=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    slug: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    body: Mapped[str] = mapped_column(Text, nullable=False)
    video_url: Mapped[str | None] = mapped_column(String(500))  # For car review videos
    author_id: Mapped[int | None] = mapped_column(ForeignKey("users.user_id"))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    author: Mapped["User | None"] = relationship(back_populates="content_items")