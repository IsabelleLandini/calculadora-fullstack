import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HistoryPanel from './HistoryPanel'
import type { HistoryItem } from '../types/calculator'

describe('HistoryPanel', () => {
    const history: HistoryItem[] = [
        {
        id: 1,
        expression: '10 + 5',
        result: '15',
        dataCriacao: new Date().toISOString(),
        },
    ]

    it('deve exibir mensagem quando o histórico estiver vazio', () => {
        render(<HistoryPanel history={[]} onSelect={() => {}} />)

        expect(screen.getByText('Sem cálculos ainda.')).toBeInTheDocument()
    })

    it('deve exibir a expressão e o resultado', () => {
        render(<HistoryPanel history={history} onSelect={() => {}} />)

        expect(screen.getByText('10 + 5')).toBeInTheDocument()
        expect(screen.getByText('= 15')).toBeInTheDocument()
    })

    it('deve agrupar cálculos de hoje', () => {
        render(<HistoryPanel history={history} onSelect={() => {}} />)

        expect(screen.getByRole('heading', { name: 'Hoje' })).toBeInTheDocument()
    })

    it('deve agrupar cálculos de ontem', () => {
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)

        const yesterdayHistory: HistoryItem[] = [
            {
                ...history[0],
                dataCriacao: yesterday.toISOString(),
            },
        ]

        render(<HistoryPanel history={yesterdayHistory} onSelect={() => {}} />)

        expect(screen.getByRole('heading', { name: 'Ontem' })).toBeInTheDocument()
    })

    it('deve formatar a data de cálculos anteriores', () => {
        const olderDate = new Date()
        olderDate.setDate(olderDate.getDate() - 3)

        const olderHistory: HistoryItem[] = [
            {
                ...history[0],
                dataCriacao: olderDate.toISOString(),
            },
        ]

        const expectedDate = olderDate.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            ...(olderDate.getFullYear() !== new Date().getFullYear()
                ? { year: 'numeric' as const }
                : {}),
        })

        render(<HistoryPanel history={olderHistory} onSelect={() => {}} />)

        expect(
            screen.getByRole('heading', { name: expectedDate })
        ).toBeInTheDocument()
    })

    it('deve exibir Sem data quando a data estiver ausente', () => {
        const historyWithoutDate = [
            {
                ...history[0],
                dataCriacao: undefined,
            },
        ]

        render(<HistoryPanel history={historyWithoutDate} onSelect={() => {}} />)

        expect(screen.getByRole('heading', { name: 'Sem data' })).toBeInTheDocument()
    })

    it('deve exibir Sem data quando a data for inválida', () => {
        const historyWithInvalidDate: HistoryItem[] = [
            {
                ...history[0],
                dataCriacao: 'data-invalida',
            },
        ]

        render(<HistoryPanel history={historyWithInvalidDate} onSelect={() => {}} />)

        expect(screen.getByRole('heading', { name: 'Sem data' })).toBeInTheDocument()
    })

    it('deve chamar onSelect ao clicar em um cálculo', async () => {
        const user = userEvent.setup()
        const onSelect = vi.fn()

        render(<HistoryPanel history={history} onSelect={onSelect} />)

        await user.click(screen.getByRole('button'))

        expect(onSelect).toHaveBeenCalledWith(history[0])
    })
})
