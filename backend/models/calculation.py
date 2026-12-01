from sqlalchemy import Column, Integer, Float, String, DateTime
from datetime import datetime, timezone

from database import Base

class Calculation(Base):
    __tablename__ = "calculations"

    id = Column(Integer, primary_key=True, index=True)
    numero1 = Column(Float, nullable=False)
    numero2 = Column(Float, nullable=False)
    operacao = Column(String, nullable=False)
    resultado = Column(Float, nullable=False)
    data_criacao = Column(
        DateTime(timezone=True), 
        default=lambda: datetime.now(timezone.utc))