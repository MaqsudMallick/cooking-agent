// Prototype navigation strip — page chrome that lives outside the device.
export function DemoBar({ screen, lost, safety, onSafety, onLost, onRestart, onCook }) {
  const btn = (label, onClick, opts = {}) => (
    <button onClick={onClick} disabled={opts.disabled} style={{
      height: 38, padding: '0 15px', borderRadius: 10, cursor: opts.disabled ? 'default' : 'pointer',
      border: '1px solid ' + (opts.danger ? 'rgba(220,80,60,0.5)' : 'rgba(255,255,255,0.16)'),
      background: opts.disabled ? 'rgba(255,255,255,0.03)' : (opts.danger ? 'rgba(200,40,28,0.16)' : 'rgba(255,255,255,0.06)'),
      color: opts.disabled ? 'rgba(255,255,255,0.3)' : (opts.danger ? '#ff8d7a' : 'rgba(255,255,255,0.88)'),
      fontSize: 13, fontWeight: 540, fontFamily: 'inherit', letterSpacing: -0.1,
      display: 'inline-flex', alignItems: 'center', gap: 7, whiteSpace: 'nowrap',
    }}>{label}</button>
  )
  return (
    <div className="demo-bar">
      <span className="demo-label">PROTOTYPE</span>
      {btn('Cooking view', onCook, { disabled: screen === 'cook' })}
      {btn('Lose tracking', onLost, { disabled: screen !== 'cook' || lost })}
      {btn('⚠ Safety alert', onSafety, { danger: true, disabled: safety })}
      {btn('Restart', onRestart)}
    </div>
  )
}
