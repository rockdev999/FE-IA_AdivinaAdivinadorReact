import './Message.css'

function Message({ mensaje, ganado }) {
  // Renderización condicional: no mostrar nada si no hay mensaje
  if (!mensaje) {
    return null
  }

  return (
    <div className={`message ${ganado ? 'success' : 'hint'}`}>
      <p>{mensaje}</p>
    </div>
  )
}

export default Message