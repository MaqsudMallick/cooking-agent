// World layer — anchored to objects the camera sees: tracking reticle + gesture clip.

const SEASON_DOTS = [
  { x: 40, delay: 0 }, { x: 46, delay: 0.25 }, { x: 52, delay: 0.5 },
  { x: 44, delay: 0.7 }, { x: 50, delay: 0.9 },
]

// Tracking reticle that "locks onto" the food. Dashed box + corner ticks + label.
export function TrackingMarker({ label = 'steak', state = 'locked', accent, style = {} }) {
  const col = state === 'searching' ? 'var(--amber)' : accent
  return (
    <div className={'track ' + (state === 'searching' ? 'track-search' : 'track-live')}
         style={{ position: 'absolute', ...style }}>
      <div className="track-box" style={{ borderColor: col }}>
        {['tl', 'tr', 'bl', 'br'].map((c) => (
          <span key={c} className={'tick tick-' + c} style={{ borderColor: col }} />
        ))}
      </div>
      <div className="track-label" style={{ background: col }}>
        <span className="track-dot" />{label}
      </div>
    </div>
  )
}

// The looping motion glyph the user mimics.
// kind: flip | sear | season | place | rest ; styleMode: 'abstract' | 'iconic'
function gestureArt(kind, styleMode, accent) {
  const stroke = accent
  const common = { fill: 'none', stroke, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }

  if (kind === 'flip') {
    return styleMode === 'abstract' ? (
      <g className="g-flip">
        <path d="M14 52 A34 34 0 0 1 82 52" {...common} />
        <path d="M82 52 l-9 -3 m9 3 l-3 9" {...common} />
      </g>
    ) : (
      <g>
        <g className="g-flip">
          <rect x="30" y="44" width="36" height="14" rx="7" fill={stroke} opacity="0.9" />
        </g>
        <path d="M12 50 A36 36 0 0 1 84 50" {...common} strokeDasharray="2 7" opacity="0.7" />
        <path d="M84 50 l-9 -3 m9 3 l-3 9" {...common} />
      </g>
    )
  }
  if (kind === 'sear') {
    return (
      <g>
        {[28, 48, 68].map((x, i) => (
          <path key={i} className="g-rise" style={{ animationDelay: i * 0.4 + 's' }}
                d={`M${x} 64 q-6 -10 0 -20 q6 -10 0 -20`} {...common} strokeWidth="2.5" />
        ))}
        <line x1="22" y1="74" x2="74" y2="74" {...common} />
      </g>
    )
  }
  if (kind === 'season') {
    return (
      <g>
        <path d="M40 20 q8 -8 16 0" {...common} />
        {SEASON_DOTS.map((d, i) => (
          <circle key={i} className="g-fall" style={{ animationDelay: d.delay + 's' }}
                  cx={d.x} cy="34" r="2.4" fill={stroke} />
        ))}
      </g>
    )
  }
  if (kind === 'place') {
    return (
      <g>
        <rect className="g-drop" x="34" y="14" width="30" height="12" rx="6" fill={stroke} opacity="0.9" />
        <line x1="24" y1="70" x2="72" y2="70" {...common} />
        <path d="M48 30 l0 26 m0 0 l-6 -7 m6 7 l6 -7" {...common} strokeWidth="2.5" opacity="0.7" />
      </g>
    )
  }
  // rest / wait
  return (
    <g className="g-pulse">
      <circle cx="48" cy="48" r="26" {...common} />
      <path d="M48 32 l0 16 l11 7" {...common} />
    </g>
  )
}

// Hero clip: the gesture glyph (enlarged) + a one-word action label.
// This is the primary instruction — the user mimics it, no reading required.
export function GestureClip({ kind, styleMode, accent, label }) {
  return (
    <div className="gclip" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9 }}>
      <div className="gesture-ring gesture-ring-lg" style={{ borderColor: accent }}>
        <svg viewBox="0 0 96 96" width="118" height="118">{gestureArt(kind, styleMode, accent)}</svg>
      </div>
      {label && (
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 999,
          background: 'rgba(12,11,9,0.6)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
          border: '0.5px solid rgba(255,255,255,0.16)', color: '#fff', fontSize: 13, fontWeight: 620, letterSpacing: 0.2,
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: accent }} />
          {label}
        </span>
      )}
    </div>
  )
}
