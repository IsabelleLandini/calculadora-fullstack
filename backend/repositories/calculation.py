from sqlalchemy.orm import Session

from models.calculation import Calculation
from schemas.calculation import CalculationCreate

def create_calculation(
    db: Session,
    calculation_data: CalculationCreate,
    resultado: float,        
):

    db_calculation = Calculation(
        numero1=calculation_data.numero1,
        numero2=calculation_data.numero2,
        operacao=calculation_data.operacao.value,
        resultado=resultado    
    )

    db.add(db_calculation)
    db.commit()
    db.refresh(db_calculation)

    return db_calculation

def get_calculations(db: Session):
    return (
        db.query(Calculation)
        .order_by(Calculation.data_criacao.desc(), Calculation.id.desc())
        .all()
    )

