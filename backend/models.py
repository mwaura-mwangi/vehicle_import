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

# filter tables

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
    name: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)

    vehicles: Mapped[list["Vehicle"]] = relationship(back_populates="fuel")

class BodyType(Base):
    pass

class Transmission(Base):
    pass

class ShippingCountry(Base):
    pass

class Vehicle(Base):
    pass

class AutoPart(Base):
    pass

class User(Base):
    pass

class Review(Base):
    pass

class ContentItem(Base):
    pass