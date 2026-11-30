
import { Delete } from 'lucide-react'

interface KeyboardProps {
  buttons: string[]
  onButtonClick: (button: string) => void
}

function Keyboard({ buttons, onButtonClick }: KeyboardProps) {
  return (
    <div className="keyboard">
      {buttons.map((button) => (
        <button
          key={button}
          type="button"
          onClick={() => onButtonClick(button)}
        >
          {button === '⌫' ? (
            <Delete size={33} strokeWidth={1.8} />
          ) : (
            button
          )}
        </button>
      ))}
    </div>
  )
}

export default Keyboard
