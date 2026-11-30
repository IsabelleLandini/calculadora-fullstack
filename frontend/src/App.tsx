import './App.css'
import { History } from 'lucide-react'
import { useCalculator } from './hooks/useCalculator'
import Display from './components/Display'
import Keyboard from './components/Keyboard'
import HistoryPanel from './components/HistoryPanel'

function App() {
  const {
    display,
    expression,
    history,
    showHistory,
    setDisplay,
    setExpression,
    setShouldResetDisplay,
    setShowHistory,
    handleButtonClick,
  } = useCalculator()

  const buttons = [
    'C', '⌫', '%', '÷',
    '7', '8', '9', '×',
    '4', '5', '6', '−',
    '1', '2', '3', '+',
    '±', '0', '.', '=',
  ]

  return (
    <main className="app">
      <header className="app-header">
        <h1>Calculadora</h1>

        <button
          type="button"
          aria-label="Histórico"
          onClick={() => setShowHistory((prev) => !prev)}
        >
          <History size={24} strokeWidth={1.8} />
        </button>
      </header>

      <div className="calculator">
        {/* Visor da calculadora */}
        <Display expression={expression} display={display} />

        {/* Histórico de cálculos */}
        {showHistory && (
          <HistoryPanel
            history={history}
            onSelect={(item) => {
              setDisplay(item.result)
              setExpression(item.expression)
              setShouldResetDisplay(true)
              setShowHistory(false)
            }}
          />
        )}

        {/* Teclado da calculadora */}
        <Keyboard
          buttons={buttons}
          onButtonClick={handleButtonClick}
        />
      </div>
    </main>
  )
}

export default App
