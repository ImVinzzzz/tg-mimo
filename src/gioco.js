import notizie from './data/notizie.json'
import squadreBase from './data/squadre.json'

const CHIAVE = 'tg-mimo-v1'
export const GIRI = [3, 5, 8]
export const TEMPI = [0, 60, 90, 120]

function mescola(lista) {
  const a = [...lista]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const statoIniziale = {
  fase: 'home', // home | pronti | notizia | finale
  numero: 2,
  nomi: squadreBase.map((s) => s.nome),
  giri: 5,
  tempo: 0,
  punti: [],
  turno: 0,
  notizia: null,
  mazzo: [], // titoli non ancora usciti: sopravvive tra una partita e l'altra
  ultimo: null, // { squadra, notizia, indovinato }
}

export const squadreInGioco = (s) =>
  squadreBase
    .slice(0, s.numero)
    .map((b, i) => ({ ...b, nome: s.nomi[i].trim() || b.nome, punti: s.punti[i] ?? 0 }))

export function riduttore(s, a) {
  switch (a.tipo) {
    case 'imposta':
      return { ...s, ...a.valori }
    case 'nome':
      return { ...s, nomi: s.nomi.map((n, i) => (i === a.indice ? a.nome : n)) }
    case 'inizia':
      return { ...s, fase: 'pronti', punti: Array(s.numero).fill(0), turno: 0, notizia: null, ultimo: null }
    case 'inOnda': {
      if (s.fase !== 'pronti') return s
      const mazzo = s.mazzo.length ? s.mazzo : mescola(notizie)
      return { ...s, fase: 'notizia', notizia: mazzo[0], mazzo: mazzo.slice(1) }
    }
    case 'esito': {
      if (s.fase !== 'notizia') return s
      const squadra = s.turno % s.numero
      const turno = s.turno + 1
      return {
        ...s,
        punti: s.punti.map((p, i) => p + (i === squadra && a.indovinato ? 1 : 0)),
        ultimo: { squadra, notizia: s.notizia, indovinato: a.indovinato },
        notizia: null,
        turno,
        fase: turno >= s.giri * s.numero ? 'finale' : 'pronti',
      }
    }
    case 'correggi': {
      if (!s.ultimo) return s
      const { squadra, indovinato } = s.ultimo
      return {
        ...s,
        punti: s.punti.map((p, i) => (i === squadra ? p + (indovinato ? -1 : 1) : p)),
        ultimo: { ...s.ultimo, indovinato: !indovinato },
      }
    }
    case 'chiudi':
      return { ...s, fase: 'finale', notizia: null }
    case 'home':
      return { ...s, fase: 'home', ultimo: null, notizia: null }
    default:
      return s
  }
}

// Ricaricando la pagina la partita riprende da dove era rimasta.
export function carica() {
  try {
    const s = { ...statoIniziale, ...JSON.parse(localStorage.getItem(CHIAVE)) }
    s.mazzo = s.mazzo.filter((t) => notizie.includes(t))
    return s
  } catch {
    return statoIniziale
  }
}

export function salva(s) {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(s))
  } catch {
    /* memoria del browser non disponibile: si gioca lo stesso */
  }
}
