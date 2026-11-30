from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from schemas.calculation import CalculationCreate
from services.calculation import calculate
from repositories.calculation import create_calculation, get_calculations

router = APIRouter(
    prefix="/calculations",
    tags=["Calculations"]  
)

@router.post("/")
def calculate_operation(
    calculation_data: CalculationCreate,
    db: Session = Depends(get_db)    
):
    try:
        resultado = calculate(
            calculation_data.numero1,
            calculation_data.numero2,
            calculation_data.operacao
        )
    except ValueError as erro:
        raise HTTPException(
            status_code=400,
            detail=str(erro)
        )

    saved_calculation = create_calculation(
        db=db,
        calculation_data=calculation_data,
        resultado=resultado
    )

    return {
        "id": saved_calculation.id,
        "numero1": saved_calculation.numero1,
        "numero2": saved_calculation.numero2,
        "operacao": saved_calculation.operacao,
        "resultado": saved_calculation.resultado,
        "data_criacao": saved_calculation.data_criacao    
    }

@router.get("/")
def list_calculations(
    db: Session = Depends(get_db)    
):
    calculations = get_calculations(db)

    return calculations
