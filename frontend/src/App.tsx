import './App.css'
import { History, Delete } from 'lucide-react'

function App() {
  const buttons = [
    'C', '⌫', '%', '÷',
    '7', '8', '9', '×',
    '4', '5', '6', '−',
    '1', '2', '3', '+',
    '±', '0', '.', '=',
  ]

  return (
    <main className='app'>
      <header className="app-header">
        <h1>Calculadora</h1>
        <History size={24} strokeWidth={1.8} />
      </header>

      <div className='calculator'>
        {/* Visor da calculadora */}
        <div className="display">
          <div className="display-expression">
            125 + 25
          </div>
          <div className="display-result">
            150
          </div>
        </div>

        {/* Teclado da calculadora */}
        <div className='keyboard'>
          {buttons.map((button) => (
            <button key={button}>
              {button === '⌫' ? (
                <Delete size={33} strokeWidth={1.8} />
              ) : (
                button
              )}
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}

export default App
