import './RestartButton.css'

function RestartButton({ onClick }) {
  return (
    <button onClick={onClick} className="btn-restart">
      🔄 Jugar de Nuevo
    </button>
  )
}

export default RestartButton