import { useState, useEffect } from 'react'
import type {
  ApiOperation,
  CalculationResponse,
  HistoryItem,
  Operator,
} from '../types/calculator'
import { calculate, formatNumber } from '../utils/calculator'
import {
  createCalculation,
  fetchCalculations,
  mapOperatorToApi,
} from '../services/api'

// Converter operações da API para símbolos da calculadora
const API_TO_SYMBOL: Record<ApiOperation, string> = {
  soma: '+',
  subtracao: '−',
  multiplicacao: '×',
  divisao: '÷',
  porcentagem: '%',
}

// Formatar data para o padrão brasileiro
function formatDatePtBr(isoDate: string): string {
  const date = new Date(isoDate)

  if (Number.isNaN(date.getTime())) return ''

  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Converter resposta da API para o formato da interface
function mapApiToHistoryItem(
  item: CalculationResponse
): HistoryItem {
  const symbol = API_TO_SYMBOL[item.operacao]

  return {
    id: item.id,
    expression: `${formatNumber(item.numero1)} ${symbol} ${formatNumber(item.numero2)}`,
    result: formatNumber(item.resultado),
    dataCriacao: formatDatePtBr(item.data_criacao),
  }
}

export function useCalculator() {
    // Estados da calculadora
    const [display, setDisplay] = useState('0')
    const [previousValue, setPreviousValue] = useState<number | null>(null)
    const [operator, setOperator] = useState<Operator | null>(null)
    const [shouldResetDisplay, setShouldResetDisplay] = useState(false)

    // Estados da expressão e do histórico
    const [expression, setExpression] = useState('')
    const [history, setHistory] = useState<HistoryItem[]>([])
    const [showHistory, setShowHistory] = useState(false)

    // Carregar histórico do backend ao abrir a aplicação
    useEffect(() => {
    async function loadHistory() {
        try {
        const calculations = await fetchCalculations()

        setHistory(calculations.map(mapApiToHistoryItem))
        } catch (error) {
        console.error('Erro ao carregar histórico:', error)
        }
    }

    loadHistory()
    }, [])

    // Entrada de números
    const handleNumber = (number: string) => {
        if (shouldResetDisplay || display === 'Erro') {
        setDisplay(number)
        setShouldResetDisplay(false)
        return
        }

        setDisplay(display === '0' ? number : display + number)
    }

    // Entrada de números decimais
    const handleDecimal = () => {
        if (display === 'Erro' || shouldResetDisplay) {
        setDisplay('0.')
        setShouldResetDisplay(false)
        return
        }

        if (!display.includes('.')) {
        setDisplay(`${display}.`)
        }
    }

    // Seleção de operador
    const handleOperator = (nextOperator: Operator) => {
        const currentValue = parseFloat(display)

        if (Number.isNaN(currentValue)) return

        if (previousValue === null) {
        setPreviousValue(currentValue)
        setExpression(`${formatNumber(currentValue)} ${nextOperator}`)
        } else if (operator && !shouldResetDisplay) {
        const result = calculate(previousValue, currentValue, operator)
        const formatted = formatNumber(result)

        setDisplay(formatted)
        setPreviousValue(Number.isNaN(result) ? null : result)
        setExpression(`${formatted} ${nextOperator}`)
        } else {
        setExpression(`${formatNumber(previousValue)} ${nextOperator}`)
        }

        setOperator(nextOperator)
        setShouldResetDisplay(true)
    }

    // Execução do cálculo
    const handleEquals = async () => {
        if (operator === null || previousValue === null) return

        const currentValue = parseFloat(display)

        if (Number.isNaN(currentValue)) return

        const fullExpression =
        `${formatNumber(previousValue)} ${operator} ${formatNumber(currentValue)}`

        const result = calculate(previousValue, currentValue, operator)
        const formatted = formatNumber(result)

        setDisplay(formatted)
        setExpression(`${fullExpression} =`)
        setPreviousValue(null)
        setOperator(null)
        setShouldResetDisplay(true)

        if (formatted === 'Erro') return

        try {
            const savedCalculation = await createCalculation({
            numero1: previousValue,
            numero2: currentValue,
            operacao: mapOperatorToApi(operator),
            })

            setHistory((prev) => [
            {
                id: savedCalculation.id,
                expression: fullExpression,
                result: formatted,
                dataCriacao: formatDatePtBr(savedCalculation.data_criacao),
            },
            ...prev,
            ])
        } catch (error) {
            console.error('Erro ao salvar cálculo:', error)
        }
    }

    // Limpar calculadora
    const handleClear = () => {
        setDisplay('0')
        setExpression('')
        setPreviousValue(null)
        setOperator(null)
        setShouldResetDisplay(false)
    }

    // Apagar último dígito
    const handleBackspace = () => {
        if (display === 'Erro' || shouldResetDisplay) {
        handleClear()
        return
        }

        setDisplay(display.length > 1 ? display.slice(0, -1) : '0')
    }

    // Inverter sinal do número
    const handleToggleSign = () => {
        if (display === '0' || display === 'Erro') return

        setDisplay(
        display.startsWith('-') ? display.slice(1) : `-${display}`
        )
    }

    // Calcular porcentagem
    const handlePercent = () => {
        const currentValue = parseFloat(display)

        if (Number.isNaN(currentValue)) return

        const percentValue =
        previousValue !== null
            ? (previousValue * currentValue) / 100
            : currentValue / 100

        setDisplay(formatNumber(percentValue))
        setShouldResetDisplay(true)
    }

    // Identificar o botão clicado
    const handleButtonClick = (button: string) => {
        if (/^[0-9]$/.test(button)) return handleNumber(button)
        if (button === '.') return handleDecimal()
        if (button === 'C') return handleClear()
        if (button === '⌫') return handleBackspace()
        if (button === '±') return handleToggleSign()
        if (button === '%') return handlePercent()
        if (button === '=') return handleEquals()

        if (['+', '−', '×', '÷'].includes(button)) {
        return handleOperator(button as Operator)
        }
    }

    // Disponibilizar estados e funções para o componente
    return {
        display,
        expression,
        history,
        showHistory,
        setDisplay,
        setExpression,
        setShouldResetDisplay,
        setShowHistory,
        handleButtonClick,
    }
}
