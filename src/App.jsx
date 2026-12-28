import { useEffect, useReducer, useState } from 'react'
import confetti from 'canvas-confetti'
import { FontAwesomeIcon as Fa } from '@fortawesome/react-fontawesome'
import { faExpand, faFlagCheckered, faVolumeHigh, faVolumeXmark } from '@fortawesome/free-solid-svg-icons'
import sottopancia from './data/sottopancia.json'
import { carica, riduttore, salva, squadreInGioco } from './gioco.js'
import { eMuto, impostaMuto, suona } from './suoni.js'
import Home from './components/Home.jsx'
import Pronti from './components/Pronti.jsx'
import Notizia from './components/Notizia.jsx'
import Finale from './components/Finale.jsx'

function Comandi({ inPartita, onChiudi }) {
  const [muto, setMuto] = useState(eMuto)
  const [conferma, setConferma] = useState(false)
  useEffect(() => {
    if (!conferma) return
    const id = setTimeout(() => setConferma(false), 3000)
    return () => clearTimeout(id)
  }, [conferma])

  return (
    <div className="comandi">
      {inPartita && (
        <button className="tasto-icona" onClick={() => (conferma ? onChiudi() : setConferma(true))} aria-label="Termina la partita" title="Termina la partita">
          <Fa icon={faFlagCheckered} />{conferma && <span>Terminare?</span>}
        </button>
      )}
      <button
        className="tasto-icona"
        aria-label={muto ? 'Attiva i suoni' : 'Disattiva i suoni'}
        title={muto ? 'Attiva i suoni' : 'Disattiva i suoni'}
        onClick={() => {
          impostaMuto(!muto)
          setMuto(!muto)
        }}
      >
        <Fa icon={muto ? faVolumeXmark : faVolumeHigh} fixedWidth />
      </button>
      {document.fullscreenEnabled && (
        <button
          className="tasto-icona"
          aria-label="Schermo intero"
          title="Schermo intero"
          onClick={() => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}))}
        >
          <Fa icon={faExpand} fixedWidth />
        </button>
      )}
    </div>
  )
}

export default function App() {
  const [stato, invia] = useReducer(riduttore, null, carica)
  const [stacco, setStacco] = useState(null)
  useEffect(() => salva(stato), [stato])
  useEffect(() => {
    if (!stacco) return
    const id = setTimeout(() => setStacco(null), 1900)
    return () => clearTimeout(id)
  }, [stacco])

  const { fase } = stato
  const squadre = squadreInGioco(stato)
  const attiva = stato.turno % stato.numero
  const inPartita = fase === 'pronti' || fase === 'notizia'
  const squadra = squadre[attiva]

  const inizia = () => {
    suona('sigla')
    invia({ tipo: 'inizia' })
  }
  const esito = (indovinato) => {
    suona(indovinato ? 'giusto' : 'sbagliato')
    setStacco({ indovinato, colore: squadra.colore, nome: squadra.nome })
    if (indovinato)
      confetti({ particleCount: 130, spread: 100, startVelocity: 48, origin: { y: 0.65 }, colors: [squadra.colore, '#fff6ea'], zIndex: 60, disableForReducedMotion: true })
    invia({ tipo: 'esito', indovinato })
  }

  return (
    <div className={`studio fase-${fase}`} style={inPartita ? { '--team': squadra.colore } : undefined}>
      <div className="barra">
        {inPartita && (
          <ol className="tabellone" aria-label="Punteggio">
            {squadre.map((s, i) => (
              <li key={s.id} className={i === attiva ? 'attiva' : ''} style={{ '--team': s.colore }}>
                <span>{s.nome}</span> <strong key={s.punti}>{s.punti}</strong>
              </li>
            ))}
          </ol>
        )}
        <Comandi key={inPartita} inPartita={inPartita} onChiudi={() => invia({ tipo: 'chiudi' })} />
      </div>

      {fase === 'home' && <Home stato={stato} invia={invia} onInizia={inizia} />}
      {fase === 'pronti' && (
        <Pronti
          key={stato.turno}
          stato={stato}
          squadre={squadre}
          squadra={squadra}
          invia={invia}
          onVia={() => {
            suona('inOnda')
            invia({ tipo: 'inOnda' })
          }}
        />
      )}
      {fase === 'notizia' && <Notizia key={stato.turno} stato={stato} squadra={squadra} onEsito={esito} />}
      {fase === 'finale' && <Finale stato={stato} squadre={squadre} invia={invia} onRivincita={inizia} />}

      <div className="striscia" aria-hidden="true">
        <div className="striscia-nastro">
          {[0, 1].map((k) => (
            <p key={k}>{sottopancia.map((t) => <span key={t}>{t}</span>)}</p>
          ))}
        </div>
      </div>

      {stacco && (
        <div className="stacco" style={{ '--team': stacco.colore }} role="status">
          <div>
            <strong>{stacco.indovinato ? '+1' : 'Bip!'}</strong>
            <span>{stacco.indovinato ? `Notizia confermata per ${stacco.nome}` : 'Ci scusiamo per il disagio'}</span>
          </div>
        </div>
      )}
    </div>
  )
}
