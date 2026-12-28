import { FontAwesomeIcon as Fa } from '@fortawesome/react-fontawesome'
import { faRotateLeft } from '@fortawesome/free-solid-svg-icons'

// Riepilogo dell'ultimo titolo, con la correzione per chi ha cliccato il tasto sbagliato.
export default function Ultimo({ stato, squadre, invia }) {
  const u = stato.ultimo
  if (!u) return null
  return (
    <div className="ultimo" style={{ '--team': squadre[u.squadra].colore }}>
      <p><b>{squadre[u.squadra].nome}, {u.indovinato ? '+1' : 'nessun punto'}:</b> {u.notizia}</p>
      <button className="tasto-testo" onClick={() => invia({ tipo: 'correggi' })}>
        <Fa icon={faRotateLeft} /> {u.indovinato ? 'Togli il punto' : 'Dai il punto'}
      </button>
    </div>
  )
}
