import { useState } from 'react'
import type { Operator, HistoryItem } from '../types/calculator'
import { calculate, formatNumber } from '../utils/calculator'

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
    const handleEquals = () => {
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

        if (formatted !== 'Erro') {
        setHistory((prev) => [
            { expression: fullExpression, result: formatted },
            ...prev,
        ])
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
