from enum import Enum
from pydantic import BaseModel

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
