// HUD layer — anchored to screen edges, never covers the food.

export function GlassPill({ children, tone = 'neutral', style = {} }) {
  const bg = tone === 'neutral' ? 'rgba(18,16,14,0.55)' : tone
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 8, padding: '0 16px', height: 40, borderRadius: 999,
      background: bg, backdropFilter: 'blur(14px) saturate(160%)', WebkitBackdropFilter: 'blur(14px) saturate(160%)',
      border: '0.5px solid rgba(255,255,255,0.16)', boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
      color: '#fff', fontSize: 15, fontWeight: 560, letterSpacing: -0.1, whiteSpace: 'nowrap', ...style,
    }}>{children}</div>
  )
}

export function StatusPill({ state = 'ontrack', accent }) {
  if (state === 'searching') {
    return (
      <GlassPill>
        <span className="pulse-dot" style={{ background: 'var(--amber)' }} />
        <span>Re-finding pan…</span>
      </GlassPill>
    )
  }
  return (
    <GlassPill>
      <span className="live-dot" style={{ background: accent }} />
      <span>On track</span>
    </GlassPill>
  )
}

export function CloseButton({ onClick }) {
  return (
    <button className="hud-btn" onClick={onClick} aria-label="End session" style={{
      width: 40, height: 40, borderRadius: 999, border: '0.5px solid rgba(255,255,255,0.16)',
      background: 'rgba(18,16,14,0.55)', backdropFilter: 'blur(14px) saturate(160%)',
      WebkitBackdropFilter: 'blur(14px) saturate(160%)', cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
    }}>
      <svg width="15" height="15" viewBox="0 0 15 15"><path d="M2 2l11 11M13 2L2 13" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /></svg>
    </button>
  )
}

// Countdown ring — HUD element for timed steps.
export function TimerRing({ remaining, total, accent }) {
  const r = 26, c = 2 * Math.PI * r
  const frac = Math.max(0, Math.min(1, remaining / total))
  const mm = Math.floor(remaining / 60), ss = Math.round(remaining % 60)
  const txt = total >= 60 ? `${mm}:${String(ss).padStart(2, '0')}` : String(Math.ceil(remaining))
  return (
    <div style={{
      width: 64, height: 64, borderRadius: 999, position: 'relative',
      background: 'rgba(18,16,14,0.5)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
      border: '0.5px solid rgba(255,255,255,0.16)', boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
    }}>
      <svg width="64" height="64" viewBox="0 0 64 64" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
        <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="3.5" />
        <circle cx="32" cy="32" r={r} fill="none" stroke={accent} strokeWidth="3.5"
                strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - frac)}
                style={{ transition: 'stroke-dashoffset 1s linear' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        <span style={{ fontSize: 19, fontWeight: 620, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{txt}</span>
        <span style={{ fontSize: 9, opacity: 0.6, marginTop: 2, letterSpacing: 0.4 }}>{total >= 60 ? 'MIN' : 'SEC'}</span>
      </div>
    </div>
  )
}

// Vision-model trust readout — mono, "machine talking".
export function DetectionReadout({ text, confident = true }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px 6px 10px', borderRadius: 8,
      background: 'rgba(10,9,8,0.5)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
      border: '0.5px solid rgba(255,255,255,0.12)', fontFamily: 'var(--mono)', fontSize: 11.5, letterSpacing: 0.2, color: 'rgba(255,255,255,0.86)',
    }}>
      <span className="scan-dot" style={{ background: confident ? 'var(--accent)' : 'var(--amber)' }} />
      <span style={{ opacity: 0.55 }}>DETECTING</span>
      <span>{text}</span>
    </div>
  )
}
