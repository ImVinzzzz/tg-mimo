// Tutti i suoni sono sintetizzati: nessun file audio da caricare.
let ctx
let muto = false
try {
  muto = localStorage.getItem('tg-mimo-muto') === '1'
} catch {
  /* niente */
}

export const eMuto = () => muto
export function impostaMuto(v) {
  muto = v
  try {
    localStorage.setItem('tg-mimo-muto', v ? '1' : '0')
  } catch {
    /* niente */
  }
}

function nota(freq, inizio, durata, { tipo = 'sawtooth', volume = 0.12, fine = freq, filtro = 2400 } = {}) {
  const t = ctx.currentTime + inizio
  const osc = ctx.createOscillator()
  const lp = ctx.createBiquadFilter()
  const g = ctx.createGain()
  osc.type = tipo
  osc.frequency.setValueAtTime(freq, t)
  osc.frequency.exponentialRampToValueAtTime(fine, t + durata)
  lp.type = 'lowpass'
  lp.frequency.value = filtro
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(volume, t + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t + durata)
  osc.connect(lp).connect(g).connect(ctx.destination)
  osc.start(t)
  osc.stop(t + durata + 0.05)
}

const spartiti = {
  sigla() {
    ;[392, 392, 392, 523, 659, 587, 784].forEach((f, i) => {
      const t = [0, 0.12, 0.24, 0.36, 0.6, 0.84, 1.0][i]
      nota(f, t, i === 6 ? 0.9 : 0.24)
      nota(f / 2, t, i === 6 ? 0.9 : 0.24, { tipo: 'square', volume: 0.05 })
    })
  },
  inOnda() {
    nota(180, 0, 0.35, { fine: 900, volume: 0.07 })
    nota(784, 0.3, 0.14, { tipo: 'square', volume: 0.07 })
    nota(784, 0.46, 0.14, { tipo: 'square', volume: 0.07 })
    nota(1046, 0.62, 0.4, { tipo: 'square', volume: 0.07 })
  },
  giusto() {
    ;[523, 659, 784, 1046, 1318].forEach((f, i) => nota(f, i * 0.08, 0.3, { tipo: 'triangle', volume: 0.2 }))
  },
  sbagliato() {
    ;[311, 293, 277].forEach((f, i) => nota(f, i * 0.26, 0.24, { filtro: 1100 }))
    nota(261, 0.78, 0.8, { fine: 220, filtro: 1100 })
  },
  tic() {
    nota(1200, 0, 0.06, { tipo: 'square', volume: 0.05 })
  },
  scaduto() {
    nota(150, 0, 0.7, { tipo: 'square', volume: 0.12, filtro: 900 })
  },
  vittoria() {
    spartiti.sigla()
    ;[784, 988, 1175, 1568].forEach((f, i) => nota(f, 1.5 + i * 0.1, 0.6, { tipo: 'triangle', volume: 0.16 }))
  },
}

export function suona(nome) {
  if (muto) return
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') ctx.resume()
    spartiti[nome]()
  } catch {
    /* audio non disponibile */
  }
}
