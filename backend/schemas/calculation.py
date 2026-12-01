from datetime import datetime
from enum import Enum
from pydantic import BaseModel, ConfigDict

class Operation(str, Enum):
    SOMA = "soma"
    SUBTRACAO = "subtracao"
    MULTIPLICACAO = "multiplicacao"
    DIVISAO = "divisao"
    PORCENTAGEM = "porcentagem"

class CalculationCreate(BaseModel):
    numero1: float
    numero2: float
    operacao: Operation

class CalculationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    numero1: float
    numero2: float
    operacao: str
    resultado: float
    data_criacao: datetime