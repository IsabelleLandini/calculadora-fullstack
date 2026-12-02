import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Display from './Display'

describe('Display', () => {
  it('deve exibir a expressão matemática', () => {
    render(<Display expression="10 + 5" display="15" />)

    expect(screen.getByText('10 + 5')).toBeInTheDocument()
  })

  it('deve exibir o resultado atual', () => {
    render(<Display expression="10 + 5" display="15" />)

    expect(screen.getByText('15')).toBeInTheDocument()
  })

  it('deve exibir expressão e resultado simultaneamente', () => {
    render(<Display expression="20 × 3" display="60" />)

    expect(screen.getByText('20 × 3')).toBeInTheDocument()
    expect(screen.getByText('60')).toBeInTheDocument()
  })
})
