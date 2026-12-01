
import type { HistoryItem } from '../types/calculator'

interface HistoryPanelProps {
  history: HistoryItem[]
  onSelect: (item: HistoryItem) => void
}

function getDateGroupLabel(dateString?: string): string {
  if (!dateString) return 'Sem data'

  const normalizedDate = /(?:Z|[+-]\d{2}:\d{2})$/.test(dateString)
    ? dateString
    : `${dateString}Z`

  const date = new Date(normalizedDate)

  if (Number.isNaN(date.getTime())) return 'Sem data'

  const today = new Date()
  const calculationDay = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  )
  const todayDay = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  )

  const difference = Math.round(
    (todayDay.getTime() - calculationDay.getTime()) / 86400000
  )

  if (difference === 0) return 'Hoje'
  if (difference === 1) return 'Ontem'

  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    ...(date.getFullYear() !== today.getFullYear()
      ? { year: 'numeric' }
      : {}),
  })
}

function HistoryPanel({ history, onSelect }: HistoryPanelProps) {
  const groupedHistory = history.reduce<
    { label: string; items: HistoryItem[] }[]
  >((groups, item) => {
    const label = getDateGroupLabel(item.dataCriacao)
    const existingGroup = groups.find((group) => group.label === label)

    if (existingGroup) {
      existingGroup.items.push(item)
    } else {
      groups.push({ label, items: [item] })
    }

    return groups
  }, []) 

  return (
    <div className="history-panel">
      {history.length === 0 ? (
        <p>Sem cálculos ainda.</p>
      ) : (
        groupedHistory.map((group) => (
          <section className="history-group" key={group.label}>
            <h3>{group.label}</h3>

            <div className="history-group-items">
              {group.items.map((item, index) => (
                <button
                  key={item.id ?? `${item.expression}-${index}`}
                  type="button"
                  onClick={() => onSelect(item)}
                >
                  <span>{item.expression}</span>
                  <strong>= {item.result}</strong>
                </button>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  )
}

export default HistoryPanel
