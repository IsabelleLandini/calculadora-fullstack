from schemas.calculation import Operation

def calculate(numero1: float, numero2: float, operacao: Operation) -> float:
    if operacao == Operation.SOMA:
        return numero1 + numero2

    elif operacao == Operation.SUBTRACAO:
        return numero1 - numero2

    elif operacao == Operation.MULTIPLICACAO:
        return numero1 * numero2

    elif operacao == Operation.DIVISAO:
        if numero2 == 0:
            raise ValueError("Não é possível dividir por zero.")

        return numero1 / numero2

    elif operacao == Operation.PORCENTAGEM:
        return numero1 * numero2 / 100
    