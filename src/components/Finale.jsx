import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { FontAwesomeIcon as Fa } from '@fortawesome/react-fontawesome'
import { faArrowsRotate, faSliders } from '@fortawesome/free-solid-svg-icons'
import { suona } from '../suoni.js'
import MimoTV from './MimoTV.jsx'
import Ultimo from './Ultimo.jsx'

export default function Finale({ stato, squadre, invia, onRivincita }) {
  const max = Math.max(...squadre.map((s) => s.punti))
  const prime = squadre.filter((s) => s.punti === max)
  const vincitrice = prime.length === 1 ? prime[0] : null

  useEffect(() => {
    if (!max) return
    suona('vittoria')
    const colori = prime.map((s) => s.colore).concat('#fff6ea')
    const spara = () => {
      confetti({ particleCount: 70, angle: 60, spread: 65, origin: { x: 0, y: 0.8 }, colors: colori, disableForReducedMotion: true })
      confetti({ particleCount: 70, angle: 120, spread: 65, origin: { x: 1, y: 0.8 }, colors: colori, disableForReducedMotion: true })
    }
    const timer = [300, 1100, 1900].map((t) => setTimeout(spara, t))
    return () => timer.forEach(clearTimeout)
    // solo all'ingresso: una correzione del punteggio non rilancia i coriandoli
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <main className="finale" style={{ '--team': vincitrice?.colore ?? '#fff6ea' }}>
      <div className="finale-testo">
        <h2>
          {max === 0 ? <><span>Nessuna notizia,</span> buona notizia</> : vincitrice ? <><span>Edizione vinta da</span> {vincitrice.nome}</> : <><span>Clamoroso in studio:</span> pareggio!</>}
        </h2>
        <div className="finale-tasti">
          <button className="tasto tasto-grande" onClick={onRivincita}><Fa icon={faArrowsRotate} /> Rivincita</button>
          <button className="tasto tasto-vuoto" onClick={() => invia({ tipo: 'home' })}><Fa icon={faSliders} /> Cambia squadre</button>
        </div>
        <Ultimo stato={stato} squadre={squadre} invia={invia} />
      </div>
      <div className="podio-area">
        <div className="podio-tv"><MimoTV umore={max ? 'felice' : 'neutro'} /></div>
        <ol className="podio">
          {squadre.map((s) => (
            <li key={s.id} style={{ '--team': s.colore, '--h': max ? s.punti / max : 0 }}>
              <strong>{s.punti}</strong>
              <span>{s.nome}</span>
            </li>
          ))}
        </ol>
      </div>
    </main>
  )
}
