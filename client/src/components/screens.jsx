import { AssistantBubble, PrimaryButton } from './caption.jsx'
import { DetectionReadout } from './hud.jsx'

// SCREEN 1 · goal + camera-framing setup.
export function SetupScreen({ accent, onStart, framed }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      {/* framing guide — brackets that go green once the subject is detected */}
      <div style={{ position: 'absolute', left: 28, right: 28, top: 150, height: 360, pointerEvents: 'none' }}>
        {['tl', 'tr', 'bl', 'br'].map((c) => (
          <span key={c} className={'frame-corner fc-' + c} style={{ borderColor: framed ? accent : 'rgba(255,255,255,0.55)' }} />
        ))}
        {framed && (
          <div style={{ position: 'absolute', left: '50%', top: -34, transform: 'translateX(-50%)' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 13px', borderRadius: 999,
              background: accent, color: '#08240f', fontSize: 13, fontWeight: 620, whiteSpace: 'nowrap', boxShadow: '0 6px 18px rgba(0,0,0,0.4)',
            }}>
              <svg width="13" height="13" viewBox="0 0 13 13"><path d="M2 7l3 3 6-7" stroke="#08240f" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Pan &amp; steak in frame
            </div>
          </div>
        )}
      </div>

      <div style={{ position: 'absolute', top: 70, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <DetectionReadout text={framed ? 'cast-iron pan, raw steak' : 'searching for pan…'} confident={framed} />
      </div>

      {/* bottom: slim goal + framing guidance bubble + one action */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 92,
        background: 'linear-gradient(to top, rgba(8,6,4,0.94) 0%, rgba(8,6,4,0.7) 48%, rgba(8,6,4,0) 100%)',
      }}>
        <div style={{ padding: '0 18px 26px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AssistantBubble
            open speaking={framed} accent={framed ? accent : 'var(--amber)'}
            text={framed
              ? 'Looks good — pan and steak are clearly in view. Prop the phone here and keep it steady.'
              : 'Prop your phone so the pan fills the brackets. I cook by watching.'} />

          <div style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '11px 12px 11px 16px', borderRadius: 16,
            background: 'rgba(16,14,12,0.6)', backdropFilter: 'blur(16px) saturate(160%)', WebkitBackdropFilter: 'blur(16px) saturate(160%)',
            border: '0.5px solid rgba(255,255,255,0.14)',
          }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: 1, color: 'rgba(255,255,255,0.5)', marginBottom: 2 }}>TODAY’S GOAL</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 9 }}>
                <span style={{ color: '#fff', fontSize: 21, fontWeight: 660, letterSpacing: -0.4 }}>Pan-seared steak</span>
                <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.5)', fontWeight: 460, whiteSpace: 'nowrap' }}>6 steps</span>
              </div>
            </div>
            <button className="edit-chip" style={{
              height: 32, padding: '0 13px', borderRadius: 999, cursor: 'pointer', flexShrink: 0,
              background: 'rgba(255,255,255,0.1)', border: '0.5px solid rgba(255,255,255,0.2)',
              color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 540, fontFamily: 'inherit',
            }}>Edit</button>
          </div>

          <PrimaryButton onClick={onStart} accent={accent} shape="pill">
            {framed ? 'Start cooking' : 'Start anyway'}
            <svg width="18" height="18" viewBox="0 0 18 18"><path d="M3 9h11M10 4l5 5-5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </PrimaryButton>
        </div>
      </div>
    </div>
  )
}

// SCREEN 3 · safety alert override. Independent monitor; hazard first, then action.
export function SafetyAlert({ onResolve, intensity = 'urgent' }) {
  const flood = intensity === 'urgent'
  return (
    <div className={'safety ' + (flood ? 'safety-flood' : 'safety-calm')} style={{
      position: 'absolute', inset: 0, zIndex: 90,
      background: flood
        ? 'radial-gradient(120% 90% at 50% 30%, #c8281c 0%, #97140c 60%, #6d0a05 100%)'
        : 'rgba(8,6,4,0.0)',
      display: 'flex', flexDirection: 'column',
    }}>
      {!flood && <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,6,4,0.55)', backdropFilter: 'blur(2px)' }} />}
      <div className="safety-pulse" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      <div style={{
        position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 30px',
        margin: flood ? 0 : 18, borderRadius: flood ? 0 : 30,
        background: flood ? 'transparent' : 'linear-gradient(180deg, #c8281c, #8f120b)',
        boxShadow: flood ? 'none' : '0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.12)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 26 }}>
          <span className="hazard-tri">
            <svg width="34" height="30" viewBox="0 0 34 30">
              <path d="M17 3 L32 27 H2 Z" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M17 12 v7" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="17" cy="23" r="1.7" fill="#fff" />
            </svg>
          </span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, letterSpacing: 1, color: 'rgba(255,255,255,0.82)', textTransform: 'uppercase' }}>
            Safety monitor · smoke detected
          </span>
        </div>

        <div style={{ fontSize: 19, fontWeight: 560, color: 'rgba(255,255,255,0.9)', marginBottom: 6, letterSpacing: -0.2 }}>Your pan is smoking</div>
        <h1 style={{ margin: 0, color: '#fff', fontSize: 52, lineHeight: 1.02, fontWeight: 760, letterSpacing: -1.6 }}>
          Turn the heat<br />down now
        </h1>
        <p style={{ margin: '20px 0 0', fontSize: 17, lineHeight: 1.4, color: 'rgba(255,255,255,0.86)', fontWeight: 460, maxWidth: 320 }}>
          Move the pan off the burner if it keeps smoking. Don’t add water.
        </p>
      </div>

      <div style={{ position: 'relative', padding: '0 22px calc(env(safe-area-inset-bottom) + 40px)', margin: flood ? 0 : '0 18px 18px' }}>
        <button className="safety-done" onClick={onResolve} style={{
          width: '100%', height: 64, borderRadius: 18, border: 'none', cursor: 'pointer',
          background: '#fff', color: '#b01409', fontSize: 19, fontWeight: 720, letterSpacing: -0.3,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: '0 10px 30px rgba(0,0,0,0.35)', fontFamily: 'inherit',
        }}>
          Done — heat is down
        </button>
        <div style={{ textAlign: 'center', marginTop: 14, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>Cooking guidance paused</div>
      </div>
    </div>
  )
}

// Completion card.
export function DoneCard({ accent, onRestart }) {
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 80, zIndex: 30,
      background: 'linear-gradient(to top, rgba(8,6,4,0.9) 0%, rgba(8,6,4,0.5) 55%, rgba(8,6,4,0) 100%)',
    }}>
      <div style={{ padding: '0 18px 26px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 14px', borderRadius: 999,
          background: accent, color: '#08240f', fontSize: 13, fontWeight: 640,
        }}>
          <svg width="13" height="13" viewBox="0 0 13 13"><path d="M2 7l3 3 6-7" stroke="#08240f" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Steak’s done
        </div>
        <h1 style={{ margin: 0, color: '#fff', fontSize: 24, fontWeight: 640, letterSpacing: -0.4, lineHeight: 1.18 }}>
          Beautifully seared.<br />Let it rest, then slice.
        </h1>
        <button className="primary-btn" onClick={onRestart} style={{
          height: 56, padding: '0 28px', minWidth: 200, borderRadius: 999, border: 'none', cursor: 'pointer',
          background: '#fff', color: '#16110c', fontSize: 17, fontWeight: 640, fontFamily: 'inherit', boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        }}>Cook something else</button>
      </div>
    </div>
  )
}
