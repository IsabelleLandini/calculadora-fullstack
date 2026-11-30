from fastapi import FastAPI
from routers.home import router as home_router

app = FastAPI(
    title="Calculadora API",
    description="API para realizar operações matemáticas e armazenar o histórico de cálculos.",
    version="1.0.0"    
)

app.include_router(home_router)
