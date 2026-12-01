from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import get_db
from schemas.calculation import CalculationCreate, CalculationResponse
from services.calculation import calculate
from repositories.calculation import create_calculation, get_calculations

router = APIRouter(
    prefix="/calculations",
    tags=["Calculations"]  
)

@router.post("/", response_model=CalculationResponse, status_code=status.HTTP_201_CREATED)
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

    return create_calculation(
        db=db,
        calculation_data=calculation_data,
        resultado=resultado,
    )

@router.get("/", response_model=list[CalculationResponse])
def list_calculations(
    db: Session = Depends(get_db)    
):

    return get_calculations(db)
