
import type { HistoryItem } from '../types/calculator'

interface HistoryPanelProps {
  history: HistoryItem[]
  onSelect: (item: HistoryItem) => void
}

function HistoryPanel({ history, onSelect }: HistoryPanelProps) {
  return (
    <div className="history-panel">
      {history.length === 0 ? (
        <p>Sem cálculos ainda.</p>
      ) : (
        history.map((item, index) => (
          <button
            key={`${item.expression}-${index}`}
            type="button"
            onClick={() => onSelect(item)}
          >
            <span>{item.expression}</span>
            <strong>= {item.result}</strong>
          </button>
        ))
      )}
    </div>
  )
}

export default HistoryPanel
