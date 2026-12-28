import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon as Fa } from '@fortawesome/react-fontawesome'
import { faCheck, faForward } from '@fortawesome/free-solid-svg-icons'
import { suona } from '../suoni.js'

function Cronometro({ secondi }) {
  const [resto, setResto] = useState(secondi)
  useEffect(() => {
    const fine = Date.now() + secondi * 1000
    let prima = secondi
    const id = setInterval(() => {
      const r = Math.max(0, Math.ceil((fine - Date.now()) / 1000))
      if (r === prima) return
      prima = r
      setResto(r)
      if (r === 0) {
        suona('scaduto')
        clearInterval(id)
      } else if (r <= 10) suona('tic')
    }, 200)
    return () => clearInterval(id)
  }, [secondi])

  return (
    <div className={`crono ${resto <= 10 ? 'crono-fine' : ''}`} role="timer">
      <div className="crono-barra"><i style={{ transform: `scaleX(${resto / secondi})` }} /></div>
      <strong>{resto === 0 ? 'Tempo scaduto!' : resto}</strong>
    </div>
  )
}

export default function Notizia({ stato, squadra, onEsito }) {
  const titolo = useRef(null)
  // Evita che un doppio clic su "Siamo pronti" assegni subito il punto.
  const [attivo, setAttivo] = useState(false)
  useEffect(() => {
    titolo.current?.focus({ preventScroll: true })
    const id = setTimeout(() => setAttivo(true), 900)
    return () => clearTimeout(id)
  }, [])

  return (
    <main className="notizia">
      {stato.tempo > 0 && <Cronometro secondi={stato.tempo} />}
      <article className="lancio">
        <p className="lancio-etichetta">Ultim'ora <span>{squadra.nome}</span></p>
        <h2 ref={titolo} tabIndex={-1}>{stato.notizia}</h2>
      </article>
      <div className="verdetto">
        <button className="tasto tasto-grande" disabled={!attivo} onClick={() => onEsito(true)}><Fa icon={faCheck} /> Indovinato!</button>
        <button className="tasto tasto-vuoto" disabled={!attivo} onClick={() => onEsito(false)}><Fa icon={faForward} /> Passa la linea</button>
      </div>
    </main>
  )
}
