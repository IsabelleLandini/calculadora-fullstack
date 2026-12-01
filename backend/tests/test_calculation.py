from schemas.calculation import Operation
from services.calculation import calculate
import pytest

def test_divisao_por_zero():
    with pytest.raises(ValueError, match="Não é possível dividir por zero."):
        calculate(10, 0, Operation.DIVISAO)
        
def test_soma():
    resultado = calculate(10, 5, Operation.SOMA)

    assert resultado == 15

def test_subtracao():
    assert calculate(10, 5, Operation.SUBTRACAO) == 5

def test_multiplicacao():
    assert calculate(10, 5, Operation.MULTIPLICACAO) == 50

def test_divisao():
    assert calculate(10, 5, Operation.DIVISAO) == 2


def test_porcentagem():
    assert calculate(200, 10, Operation.PORCENTAGEM) == 20