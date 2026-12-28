import { useEffect, useRef } from 'react'

function Mano({ className, x, specchio }) {
  return (
    <g transform={`translate(${x} 196) scale(${specchio ? -1 : 1} 1)`}>
      <g className={className}>
        <path d="M6 34 C 0 66 14 92 50 112" className="manica" />
        <g className="guanto">
          <path d="M-17 -2 L-25 -32 M-5 -8 L-8 -44 M9 -8 L11 -42 M21 -1 L29 -29 M20 16 L42 4" className="dita-bordo" />
          <ellipse cx="2" cy="10" rx="27" ry="25" className="palmo-bordo" />
          <path d="M-17 -2 L-25 -32 M-5 -8 L-8 -44 M9 -8 L11 -42 M21 -1 L29 -29 M20 16 L42 4" className="dita" />
          <ellipse cx="2" cy="10" rx="24" ry="22" className="palmo" />
          <path d="M-9 12 q10 8 22 0" className="piega" />
        </g>
      </g>
    </g>
  )
}

// Il conduttore: un mimo chiuso dentro il televisore, con le mani sul vetro.
export default function MimoTV({ umore = 'neutro' }) {
  const occhi = useRef(null)
  const svg = useRef(null)

  useEffect(() => {
    const segui = (e) => {
      if (!svg.current || !occhi.current) return
      const r = svg.current.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height * 0.45)
      const d = Math.hypot(dx, dy) || 1
      const k = Math.min(5, d / 40)
      occhi.current.setAttribute('transform', `translate(${(dx / d) * k} ${(dy / d) * k})`)
    }
    window.addEventListener('pointermove', segui)
    return () => window.removeEventListener('pointermove', segui)
  }, [])

  return (
    <svg ref={svg} className={`mimo-tv umore-${umore}`} viewBox="0 0 440 400" aria-hidden="true">
      <defs>
        <clipPath id="schermo"><rect x="38" y="78" width="364" height="268" rx="40" /></clipPath>
        <clipPath id="maglia"><path d="M172 270 L220 262 L268 270 L262 360 L178 360 Z" /></clipPath>
      </defs>
      <path d="M150 12 L214 62 L296 6" className="antenna" />
      <circle cx="150" cy="12" r="9" className="pomello" />
      <circle cx="296" cy="6" r="6" className="pomello" />
      <path d="M96 366 L78 394 M344 366 L362 394" className="piedi" />
      <rect x="14" y="54" width="412" height="316" rx="62" className="scocca" />
      <rect x="38" y="78" width="364" height="268" rx="40" className="fondale" />
      <g clipPath="url(#schermo)">
        <g className="mondo">
          <circle cx="220" cy="196" r="128" />
          <ellipse cx="220" cy="196" rx="52" ry="128" />
          <ellipse cx="220" cy="196" rx="100" ry="128" />
          <path d="M92 196 H348 M108 134 H332 M108 258 H332" />
        </g>
        <g className="corpo">
          <path d="M112 360 C112 296 158 270 220 270 C282 270 328 296 328 360 Z" className="giacca" />
          <g clipPath="url(#maglia)">
            <rect x="168" y="256" width="104" height="104" fill="#fff6ea" />
            <path d="M168 278 H272 M168 298 H272 M168 318 H272 M168 338 H272" stroke="#170c20" strokeWidth="9" />
          </g>
          <path d="M172 272 L196 262 L218 306 L186 346 Z M268 272 L244 262 L222 306 L254 346 Z" className="bavero" />
          <path d="M210 278 H230 L227 294 L236 346 H204 L213 294 Z" className="cravatta" />
          <rect x="202" y="244" width="36" height="32" rx="14" fill="#e9dccb" />
          <g className="testa">
            <path d="M152 168 C146 214 158 232 166 236 L274 236 C282 232 294 214 288 168 Z" fill="#170c20" />
            <ellipse cx="220" cy="192" rx="60" ry="68" fill="#fff6ea" />
            <path d="M143 152 C136 96 292 84 304 138 C308 160 250 150 220 151 C186 152 150 172 143 152 Z" className="basco" />
            <path d="M236 102 q3 -14 12 -16" className="picciolo" />
            <path d="M184 168 q12 -11 24 -3 M232 165 q12 -8 24 3" className="sopracciglia" />
            <g className="occhi">
              <ellipse cx="197" cy="190" rx="14" ry="16" className="bulbo" />
              <ellipse cx="243" cy="190" rx="14" ry="16" className="bulbo" />
              <g ref={occhi}>
                <circle cx="197" cy="191" r="7" fill="#170c20" />
                <circle cx="243" cy="191" r="7" fill="#170c20" />
              </g>
            </g>
            <path d="M197 210 l6 10 -6 12 -6 -12z M243 210 l6 10 -6 12 -6 -12z" fill="#170c20" />
            <path d="M216 206 q4 6 9 0" className="naso" />
            <path d="M204 238 Q220 228 236 238 Q220 249 204 238 Z" className="bocca bocca-neutra" />
            <path d="M200 230 Q220 238 240 230 Q236 254 220 254 Q204 254 200 230 Z" className="bocca bocca-felice" />
          </g>
        </g>
        <Mano className="mano mano-sx" x={96} />
        <Mano className="mano mano-dx" x={344} specchio />
        <path d="M60 78 H150 L70 346 H-20 Z" className="riflesso" />
      </g>
    </svg>
  )
}
