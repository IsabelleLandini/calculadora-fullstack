from fastapi import FastAPI
from routers.home import router as home_router

from database import Base, engine
from models import calculation
from routers.calculation import router as calculation_router

app = FastAPI(
    title="Calculadora API",
    description="API para realizar operações matemáticas e armazenar o histórico de cálculos.",
    version="1.0.0"    
)

Base.metadata.create_all(bind=engine)

app.include_router(home_router)

app.include_router(calculation_router)
