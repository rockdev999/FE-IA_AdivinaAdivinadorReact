import './InputNumber.css'

function InputNumber({ value, onChange, onSubmit }) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSubmit()
    }
  }

  return (
    <div className="input-container">
      <input
        type="number"
        min="1"
        max="100"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Escribe tu número..."
        className="input-number"
      />
      <button onClick={onSubmit} className="btn-adivinar">
        Adivinar
      </button>
    </div>
  )
}

export default InputNumber