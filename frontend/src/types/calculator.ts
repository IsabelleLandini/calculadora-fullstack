export type Operator = '+' | '−' | '×' | '÷'

export type ApiOperation =
  | 'soma'
  | 'subtracao'
  | 'multiplicacao'
  | 'divisao'
  | 'porcentagem'

export interface CalculationCreate {
  numero1: number
  numero2: number
  operacao: ApiOperation
}

export interface CalculationResponse {
  id: number
  numero1: number
  numero2: number
  operacao: ApiOperation 
  resultado: number
  data_criacao: string
}

export interface HistoryItem {
  id?: number
  expression: string
  result: string
  dataCriacao?: string
}
