
interface DisplayProps {
  expression: string
  display: string
}

function Display({ expression, display }: DisplayProps) {
  return (
    <div className="display">
      <div className="display-expression">{expression}</div>
      <div className="display-result">{display}</div>
    </div>
  )
}

export default Display
