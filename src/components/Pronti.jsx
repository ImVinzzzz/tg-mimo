import { useEffect, useRef } from 'react'
import { FontAwesomeIcon as Fa } from '@fortawesome/react-fontawesome'
import { faHands, faMicrophoneLines, faPlay } from '@fortawesome/free-solid-svg-icons'
import MimoTV from './MimoTV.jsx'
import Ultimo from './Ultimo.jsx'

export default function Pronti({ stato, squadre, squadra, invia, onVia }) {
  const tasto = useRef(null)
  useEffect(() => tasto.current?.focus({ preventScroll: true }), [])
  const giro = Math.floor(stato.turno / stato.numero) + 1

  return (
    <main className="pronti">
      <div className="pronti-tv"><MimoTV /></div>
      <div className="pronti-testo">
        <p className="giro">Titolo {giro} di {stato.giri}</p>
        <h2><span>Linea alla squadra</span> {squadra.nome}</h2>
        <ul className="ruoli">
          <li><Fa icon={faMicrophoneLines} fixedWidth /><span><b>Giornalista:</b> spalle allo schermo, indovina e annuncia il titolo.</span></li>
          <li><Fa icon={faHands} fixedWidth /><span><b>Mimo:</b> occhi allo schermo, bocca chiusa.</span></li>
        </ul>
        <button ref={tasto} className="tasto tasto-grande" onClick={onVia}><Fa icon={faPlay} /> Siamo pronti!</button>
        <Ultimo stato={stato} squadre={squadre} invia={invia} />
      </div>
    </main>
  )
}
