
import { describe, expect, it } from 'vitest'
import { calculate, formatNumber } from './calculator'

describe('calculate', () => {
  it('deve realizar uma soma', () => {
    expect(calculate(10, 5, '+')).toBe(15)
  })

  it('deve realizar uma subtração', () => {
    expect(calculate(10, 5, '−')).toBe(5)
  })

  it('deve realizar uma multiplicação', () => {
    expect(calculate(10, 5, '×')).toBe(50)
  })

  it('deve realizar uma divisão', () => {
    expect(calculate(10, 5, '÷')).toBe(2)
  })

  it('deve retornar NaN ao dividir por zero', () => {
    expect(calculate(10, 0, '÷')).toBeNaN()
  })
})

describe('formatNumber', () => {
  it('deve remover casas decimais desnecessárias', () => {
    expect(formatNumber(10.500000)).toBe('10.5')
  })

  it('deve limitar o resultado a 10 casas decimais', () => {
    expect(formatNumber(1.123456789123)).toBe('1.1234567891')
  })

  it('deve retornar Erro para valores não finitos', () => {
    expect(formatNumber(Infinity)).toBe('Erro')
  })
})
