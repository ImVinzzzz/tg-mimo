import { FontAwesomeIcon as Fa } from '@fortawesome/react-fontawesome'
import { faPen, faTowerBroadcast } from '@fortawesome/free-solid-svg-icons'
import squadre from '../data/squadre.json'
import { GIRI, TEMPI } from '../gioco.js'
import MimoTV from './MimoTV.jsx'

function Scelta({ titolo, opzioni, valore, etichetta = String, onScegli }) {
  return (
    <fieldset className="scelta">
      <legend>{titolo}</legend>
      <div className="scelta-riga">
        {opzioni.map((o) => (
          <label key={o}>
            <input type="radio" name={titolo} checked={o === valore} onChange={() => onScegli(o)} />
            <span>{etichetta(o)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function Home({ stato, invia, onInizia }) {
  const imposta = (valori) => invia({ tipo: 'imposta', valori })
  return (
    <main className="home">
      <header className="testata">
        <h1>
          <span className="tg">TG</span> <span className="mimo">Mimo</span>
        </h1>
        <p>Il telegiornale che non dice una parola</p>
      </header>

      <div className="home-tv"><MimoTV /></div>

      <form
        className="regia"
        onSubmit={(e) => {
          e.preventDefault()
          onInizia()
        }}
      >
        <Scelta titolo="Squadre da 2 persone" opzioni={[2, 3, 4]} valore={stato.numero} onScegli={(numero) => imposta({ numero })} />
        <ul className="nomi">
          {squadre.slice(0, stato.numero).map((s, i) => (
            <li key={s.id} style={{ '--team': s.colore }}>
              <label>
                <input
                  value={stato.nomi[i]}
                  placeholder={s.nome}
                  maxLength={16}
                  aria-label={`Nome della squadra ${i + 1}`}
                  onChange={(e) => invia({ tipo: 'nome', indice: i, nome: e.target.value })}
                />
                <Fa icon={faPen} />
              </label>
            </li>
          ))}
        </ul>
        <div className="opzioni">
          <Scelta titolo="Titoli a squadra" opzioni={GIRI} valore={stato.giri} onScegli={(giri) => imposta({ giri })} />
          <Scelta
            titolo="Secondi per titolo"
            opzioni={TEMPI}
            valore={stato.tempo}
            etichetta={(t) => (t ? t : 'Liberi')}
            onScegli={(tempo) => imposta({ tempo })}
          />
        </div>
        <button className="tasto tasto-grande"><Fa icon={faTowerBroadcast} /> Inizia il TG</button>
      </form>
    </main>
  )
}
