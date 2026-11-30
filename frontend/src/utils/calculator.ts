import type { Operator } from '../types/calculator'

export const calculate = (
  a: number,
  b: number,
  operator: Operator
): number => {
  switch (operator) {
    case '+':
      return a + b

    case '−':
      return a - b

    case '×':
      return a * b

    case '÷':
      return b === 0 ? NaN : a / b
  }
}

export const formatNumber = (num: number): string => {
  if (!Number.isFinite(num)) return 'Erro'

  return String(Number(num.toFixed(10)))
}