// Caption layer — minimal: assistant speech-bubble (the only text channel,
// auto-collapses to an avatar) + a compact floating control. The camera feed
// stays dominant; the gesture clip carries the instruction.

// Assistant avatar: concentric voice mark, animates when speaking.
export function AssistantAvatar({ size = 30, speaking, accent }) {
  return (
    <span style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0, position: 'relative',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(circle at 38% 32%, #2b2723, #131110)', border: '0.5px solid rgba(255,255,255,0.18)',
    }}>
      {speaking ? (
        <span className="wave" aria-hidden="true" style={{ height: size * 0.4 }}>
          {[0, 1, 2, 3].map((i) => <i key={i} style={{ animationDelay: i * 0.12 + 's', background: accent }} />)}
        </span>
      ) : (
        <span style={{ width: size * 0.26, height: size * 0.26, borderRadius: '50%', background: accent }} />
      )}
    </span>
  )
}

// Speech bubble: open (text) ⇄ collapsed (avatar puck).
export function AssistantBubble({ text, speaking, open, onToggle, accent }) {
  if (!open) {
    return (
      <button className="bubble-avatar" onClick={onToggle} aria-label="Show hint" style={{
        width: 50, height: 50, borderRadius: '50%', cursor: 'pointer', padding: 0,
        background: 'rgba(16,14,12,0.6)', backdropFilter: 'blur(16px) saturate(160%)', WebkitBackdropFilter: 'blur(16px) saturate(160%)',
        border: '0.5px solid rgba(255,255,255,0.18)', boxShadow: '0 6px 20px rgba(0,0,0,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <AssistantAvatar size={28} speaking={speaking} accent={accent} />
      </button>
    )
  }
  return (
    <div className="bubble-open" onClick={onToggle} style={{
      display: 'inline-flex', alignItems: 'flex-start', gap: 11, cursor: 'pointer',
      maxWidth: 312, padding: '12px 15px 13px 12px', borderRadius: 20, borderBottomLeftRadius: 7,
      background: 'rgba(16,14,12,0.66)', backdropFilter: 'blur(18px) saturate(160%)', WebkitBackdropFilter: 'blur(18px) saturate(160%)',
      border: '0.5px solid rgba(255,255,255,0.16)', boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
    }}>
      <AssistantAvatar size={30} speaking={speaking} accent={accent} />
      <span style={{ color: 'rgba(255,255,255,0.94)', fontSize: 16.5, lineHeight: 1.32, fontWeight: 480, letterSpacing: -0.2, textWrap: 'pretty', paddingTop: 1 }}>{text}</span>
    </div>
  )
}

// Compact floating control: tiny progress + one primary action.
export function MiniControl({ index, total, accent, onDone, doneLabel = 'Step done', btnShape = 'pill' }) {
  const radius = btnShape === 'pill' ? 999 : 16
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 30, paddingTop: 70, pointerEvents: 'none',
      background: 'linear-gradient(to top, rgba(8,6,4,0.82) 0%, rgba(8,6,4,0.4) 55%, rgba(8,6,4,0) 100%)',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '0 18px 26px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, pointerEvents: 'auto' }}>
          {Array.from({ length: total }).map((_, i) => (
            <span key={i} style={{
              width: i === index ? 16 : 5, height: 5, borderRadius: 999,
              background: i <= index ? accent : 'rgba(255,255,255,0.28)', transition: 'all .4s cubic-bezier(.2,.8,.2,1)',
            }} />
          ))}
        </div>
        <button className="primary-btn" onClick={onDone} style={{
          pointerEvents: 'auto', height: 58, padding: '0 30px', minWidth: 188, borderRadius: radius,
          border: 'none', cursor: 'pointer', background: '#fff', color: '#16110c',
          fontSize: 18, fontWeight: 640, letterSpacing: -0.2, fontFamily: 'inherit',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9,
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)', WebkitTapHighlightColor: 'transparent',
        }}>
          {doneLabel}
          <svg width="17" height="17" viewBox="0 0 18 18" style={{ marginTop: 1 }}>
            <path d="M3 9h11M10 4l5 5-5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}

// Shared primary button (used by setup).
export function PrimaryButton({ children, onClick, accent, shape = 'pill', tone = 'light' }) {
  const radius = shape === 'pill' ? 999 : 16
  const isLight = tone === 'light'
  return (
    <button className="primary-btn" onClick={onClick} style={{
      width: '100%', height: 58, borderRadius: radius, border: 'none', cursor: 'pointer',
      background: isLight ? '#fff' : accent, color: isLight ? '#16110c' : '#08240f',
      fontSize: 18, fontWeight: 640, letterSpacing: -0.2,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      boxShadow: '0 8px 28px rgba(0,0,0,0.45)', fontFamily: 'inherit', WebkitTapHighlightColor: 'transparent',
    }}>{children}</button>
  )
}
