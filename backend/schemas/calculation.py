from enum import Enum
from pydantic import BaseModel

class Operation(str, Enum):
    SOMA = "soma"
    SUBTRACAO = "subtracao"
    MULTIPLICACAO = "multiplicacao"
    DIVISAO = "divisao"

class CalculationCreate(BaseModel):
    numero1: float
    numero2: float
    operacao: Operation
