import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Keyboard from './Keyboard'

describe('Keyboard', () => {
    const buttons = ['7', '8', '9', '+', '⌫']

    it('deve renderizar todos os botões', () => {
        render(<Keyboard buttons={buttons} onButtonClick={() => {}} />)

        expect(screen.getAllByRole('button')).toHaveLength(5)
    })

    it('deve exibir os números e operadores', () => {
        render(<Keyboard buttons={buttons} onButtonClick={() => {}} />)

        expect(screen.getByRole('button', { name: '7' })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument()
    })

    it('deve chamar a função ao clicar em um botão', async () => {
        const user = userEvent.setup()
        const onButtonClick = vi.fn()

        render(<Keyboard buttons={buttons} onButtonClick={onButtonClick} />)

        await user.click(screen.getByRole('button', { name: '7' }))

        expect(onButtonClick).toHaveBeenCalledWith('7')
    })

    it('deve exibir o ícone de apagar', () => {
        render(<Keyboard buttons={buttons} onButtonClick={() => {}} />)

        const deleteButton = screen.getAllByRole('button')[buttons.length - 1]

        expect(deleteButton.querySelector('svg')).toBeInTheDocument()
    })
})
