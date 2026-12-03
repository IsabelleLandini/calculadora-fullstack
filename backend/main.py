from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.home import router as home_router

from database import Base, engine
from models import calculation
from routers.calculation import router as calculation_router

app = FastAPI(
    title="Calculadora API",
    description="API para realizar operações matemáticas e armazenar o histórico de cálculos.",
    version="1.0.0"    
)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://calculadora-fullstack-x1bg.onrender.com",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(home_router)

app.include_router(calculation_router)
