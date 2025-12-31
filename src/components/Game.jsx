import { useState } from 'react'
import InputNumber from './InputNumber'
import Message from './Message'
import RestartButton from './RestartButton'
import './Game.css'

function Game() {
  // Generar número aleatorio entre 1 y 100
  const [numeroSecreto] = useState(() => Math.floor(Math.random() * 100) + 1)
  const [numeroUsuario, setNumeroUsuario] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [intentos, setIntentos] = useState(0)
  const [ganado, setGanado] = useState(false)

  // Función para verificar el número
  const verificarNumero = () => {
    const numero = parseInt(numeroUsuario)
    
    if (!numero || numero < 1 || numero > 100) {
      setMensaje('❌ Por favor ingresa un número válido entre 1 y 100')
      return
    }

    setIntentos(intentos + 1)

    if (numero === numeroSecreto) {
      setMensaje(`🎉 ¡Correcto! El número era ${numeroSecreto}`)
      setGanado(true)
    } else if (numero < numeroSecreto) {
      setMensaje('📈 El número es MAYOR')
    } else {
      setMensaje('📉 El número es MENOR')
    }

    setNumeroUsuario('')
  }

  // Función para reiniciar el juego
  const reiniciarJuego = () => {
    window.location.reload()
  }

  return (
    <div className="game-container">
      <h1>🎯 Adivina el Número</h1>
      <p className="instrucciones">
        Estoy pensando en un número entre 1 y 100
      </p>

      <div className="intentos">
        Intentos: <span>{intentos}</span>
      </div>

      {!ganado ? (
        <>
          <InputNumber
            value={numeroUsuario}
            onChange={setNumeroUsuario}
            onSubmit={verificarNumero}
          />
          
          <Message mensaje={mensaje} ganado={ganado} />
        </>
      ) : (
        <>
          <Message mensaje={mensaje} ganado={ganado} />
          <div className="victoria">
            <p>¡Lo lograste en {intentos} intentos! 🏆</p>
          </div>
          <RestartButton onClick={reiniciarJuego} />
        </>
      )}
    </div>
  )
}

export default Game