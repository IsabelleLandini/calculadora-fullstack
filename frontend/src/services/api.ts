import type {
  ApiOperation,
  CalculationCreate,
  CalculationResponse,
  Operator,
} from '../types/calculator'

const API_URL = (
  import.meta.env.VITE_API_URL ?? 'http://localhost:8000'
).replace(/\/+$/, '')

const OPERATOR_TO_API: Record<Operator, ApiOperation> = {
  '+': 'soma',
  '−': 'subtracao',
  '×': 'multiplicacao',
  '÷': 'divisao',
}

export function mapOperatorToApi(operator: Operator): ApiOperation {
  return OPERATOR_TO_API[operator]
}

export async function fetchCalculations(): Promise<CalculationResponse[]> {
  const response = await fetch(`${API_URL}/calculations/`)

  if (!response.ok) {
    throw new Error('Falha ao carregar o histórico de cálculos.')
  }

  return response.json()
}

export async function createCalculation(
  payload: CalculationCreate
): Promise<CalculationResponse> {
  const response = await fetch(`${API_URL}/calculations/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null)
    throw new Error(errorBody?.detail ?? 'Erro ao salvar cálculo na API.')
  }

  return response.json()
}