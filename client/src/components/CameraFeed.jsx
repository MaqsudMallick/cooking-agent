// CSS-simulated "live camera feed": cast-iron pan + searing steak.
// This is the canvas everything floats on — an honest stand-in for a real feed.

const SIZZLE = Array.from({ length: 14 }, () => ({
  x: 18 + Math.random() * 64, y: 22 + Math.random() * 56,
  s: 3 + Math.random() * 4, d: (Math.random() * 1.6).toFixed(2),
}))
const STEAM = [
  { x: 40, y: 44, w: 90, h: 220, d: 0, dur: 7 },
  { x: 52, y: 46, w: 70, h: 190, d: 1.8, dur: 8 },
  { x: 46, y: 42, w: 110, h: 250, d: 3.4, dur: 9 },
  { x: 58, y: 45, w: 64, h: 170, d: 2.5, dur: 7.5 },
]

export function CameraFeed({ searing = false, dim = false, lostJitter = false }) {
  return (
    <div className="cam-root" style={{
      position: 'absolute', inset: 0, overflow: 'hidden',
      background: 'radial-gradient(120% 90% at 50% 8%, #2a2622 0%, #1a1714 45%, #0d0b09 100%)',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(80% 55% at 38% 18%, rgba(255,228,180,0.10), rgba(0,0,0,0) 60%)' }} />

      {/* ── the pan ── */}
      <div className={lostJitter ? 'cam-jitter' : ''} style={{
        position: 'absolute', left: '50%', top: '46%',
        width: 560, height: 560, transform: 'translate(-50%,-50%)',
      }}>
        <div style={{
          position: 'absolute', right: -188, top: '46%',
          width: 240, height: 46, transform: 'translateY(-50%) rotate(-7deg)', borderRadius: 22,
          background: 'linear-gradient(180deg, #3a342e 0%, #211d19 50%, #16120f 100%)',
          boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.08), 0 8px 20px rgba(0,0,0,0.5)',
        }} />
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: 'radial-gradient(60% 55% at 42% 36%, #4a443d 0%, #322d28 30%, #1e1a16 62%, #14110e 100%)',
          boxShadow: '0 30px 60px rgba(0,0,0,0.55), inset 0 0 0 14px rgba(0,0,0,0.25), inset 0 8px 30px rgba(255,235,200,0.05)',
        }} />
        <div style={{
          position: 'absolute', inset: 44, borderRadius: '50%',
          background: 'radial-gradient(58% 52% at 44% 40%, #2c2722 0%, #1c1814 48%, #100d0b 100%)',
          boxShadow: 'inset 0 6px 24px rgba(0,0,0,0.6)',
        }} />
        <div style={{
          position: 'absolute', inset: 60, borderRadius: '50%',
          background: 'radial-gradient(40% 30% at 60% 64%, rgba(255,214,150,0.14), rgba(255,214,150,0) 55%), radial-gradient(26% 20% at 34% 30%, rgba(255,224,170,0.10), rgba(0,0,0,0) 60%)',
          mixBlendMode: 'screen',
        }} />

        {/* ── the steak ── */}
        <div style={{
          position: 'absolute', left: '50%', top: '52%',
          width: 250, height: 186, transform: 'translate(-50%,-50%) rotate(-9deg)',
          borderRadius: '46% 54% 50% 50% / 58% 56% 44% 42%',
          background: 'radial-gradient(60% 60% at 42% 34%, #7a3b28 0%, #5e2c1d 36%, #44200f 66%, #2e1509 100%)',
          boxShadow: 'inset 0 0 0 6px rgba(28,12,4,0.55), inset 0 -10px 22px rgba(0,0,0,0.45), 0 10px 26px rgba(0,0,0,0.5)',
        }}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: 'inherit',
            background: 'radial-gradient(30% 26% at 38% 32%, rgba(255,180,120,0.22), rgba(0,0,0,0) 60%), radial-gradient(24% 20% at 66% 60%, rgba(120,52,28,0.5), rgba(0,0,0,0) 60%)',
            mixBlendMode: 'screen',
          }} />
          <div style={{
            position: 'absolute', right: 4, top: 14, width: 40, height: 150, borderRadius: '40%',
            background: 'linear-gradient(180deg, rgba(225,206,168,0.5), rgba(180,150,110,0.18))', filter: 'blur(2px)',
          }} />
        </div>

        {searing && (
          <div style={{ position: 'absolute', inset: 70, borderRadius: '50%', overflow: 'hidden' }}>
            {SIZZLE.map((b, i) => (
              <span key={i} className="sizzle" style={{ left: b.x + '%', top: b.y + '%', animationDelay: b.d + 's', width: b.s, height: b.s }} />
            ))}
          </div>
        )}
      </div>

      {/* steam wisps */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {STEAM.map((s, i) => (
          <span key={i} className={'steam' + (searing ? ' steam-hot' : '')} style={{
            left: s.x + '%', bottom: s.y + '%', width: s.w, height: s.h,
            animationDelay: s.d + 's', animationDuration: s.dur + 's',
          }} />
        ))}
      </div>

      {/* lens vignette + grain */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(120% 100% at 50% 42%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.55) 100%)' }} />
      <div className="cam-grain" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.06 }} />
      {dim && <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,6,4,0.45)', backdropFilter: 'blur(1.5px)', WebkitBackdropFilter: 'blur(1.5px)', transition: 'opacity .5s' }} />}
    </div>
  )
}

export default CameraFeed
