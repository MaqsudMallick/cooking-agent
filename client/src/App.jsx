import { useState, useEffect, useRef, Fragment } from 'react'
import { RECIPE, FOOD, CLIP_TOP } from './data/recipe.js'
import { useTweaks } from './hooks/useTweaks.js'
import { useFitScale } from './hooks/useFitScale.js'
import { IOSDevice } from './components/IOSFrame.jsx'
import { CameraFeed } from './components/CameraFeed.jsx'
import { TrackingMarker, GestureClip } from './components/world.jsx'
import { StatusPill, CloseButton, DetectionReadout, TimerRing } from './components/hud.jsx'
import { AssistantBubble, MiniControl } from './components/caption.jsx'
import { SetupScreen, SafetyAlert, DoneCard } from './components/screens.jsx'
import { DemoBar } from './components/DemoBar.jsx'
import { TweaksPanel, TweakSection, TweakColor, TweakRadio, TweakToggle } from './components/Tweaks.jsx'

const TWEAK_DEFAULTS = {
  accent: 'oklch(0.72 0.17 150)',
  gestureStyle: 'iconic',
  btnShape: 'pill',
  safetyIntensity: 'urgent',
  voice: true,
}

function saveState(s) { try { localStorage.setItem('ar-cook', JSON.stringify(s)) } catch { /* ignore */ } }
function loadState() { try { return JSON.parse(localStorage.getItem('ar-cook')) || {} } catch { return {} } }

export default function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS)
  const accent = t.accent

  const saved = loadState()
  const [screen, setScreen] = useState(saved.screen || 'setup') // setup | cook | done
  const [framed, setFramed] = useState(false)
  const [step, setStep] = useState(saved.step || 0)
  const [tracking, setTracking] = useState('locked') // locked | lost
  const [safety, setSafety] = useState(false)
  const [remaining, setRemaining] = useState(null)
  const [voiceOn, setVoiceOn] = useState(false)
  const [bubbleOpen, setBubbleOpen] = useState(true)

  const stageRef = useRef(null)
  useFitScale(stageRef)

  const cur = RECIPE[step] || RECIPE[0]

  useEffect(() => { saveState({ screen, step }) }, [screen, step])

  // setup: auto-acquire subject after a beat
  useEffect(() => {
    if (screen === 'setup') {
      setFramed(false)
      const id = setTimeout(() => setFramed(true), 1400)
      return () => clearTimeout(id)
    }
  }, [screen])

  // per-step: open the assistant bubble, speak briefly, then auto-collapse so the
  // camera feed stays dominant. Set the timer if the step is timed.
  useEffect(() => {
    if (screen !== 'cook') return
    setRemaining(cur.timer || null)
    setBubbleOpen(true)
    setVoiceOn(!!t.voice)
    const tv = t.voice ? setTimeout(() => setVoiceOn(false), 3400) : null
    const tc = setTimeout(() => setBubbleOpen(false), 6200)
    return () => { if (tv) clearTimeout(tv); clearTimeout(tc) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, screen, t.voice])

  // losing tracking makes the assistant speak up
  useEffect(() => { if (tracking === 'lost') { setBubbleOpen(true); setVoiceOn(true) } }, [tracking])

  // countdown (accelerated for demo: drains in ~40s regardless of label)
  useEffect(() => {
    if (screen !== 'cook' || remaining == null || tracking === 'lost' || safety) return
    if (remaining <= 0) return
    const tot = cur.timer || 1
    const dec = Math.max(1, Math.round(tot / 40))
    const id = setTimeout(() => setRemaining((r) => Math.max(0, r - dec)), 1000)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, screen, tracking, safety, step])

  // tracking-lost auto-recovers
  useEffect(() => {
    if (tracking !== 'lost') return
    const id = setTimeout(() => setTracking('locked'), 4200)
    return () => clearTimeout(id)
  }, [tracking])

  const start = () => { setScreen('cook'); setStep(0); setTracking('locked') }
  const advance = () => {
    if (step + 1 >= RECIPE.length) setScreen('done')
    else { setStep(step + 1); setTracking('locked') }
  }
  const restart = () => { setScreen('setup'); setStep(0); setSafety(false); setTracking('locked') }

  const lost = tracking === 'lost'
  const detectText = lost ? 'lost subject · re-acquiring' : cur.detect

  return (
    <div className="app-root" style={{ '--accent': accent, '--amber': 'oklch(0.80 0.15 75)' }}>
      <div className="scale-wrap" ref={stageRef}>
        <IOSDevice dark>
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#000' }}>

            {/* ───────── CANVAS: live camera feed ───────── */}
            <CameraFeed searing={screen === 'cook' && cur.searing && !lost} dim={screen === 'setup' && !framed} lostJitter={lost} />

            {/* ───────── SETUP ───────── */}
            {screen === 'setup' && <SetupScreen accent={accent} framed={framed} onStart={start} />}

            {/* ───────── COOKING (primary) ───────── */}
            {(screen === 'cook' || screen === 'done') && (
              <Fragment>
                {/* WORLD LAYER — anchored to the food */}
                <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
                  <div style={{
                    position: 'absolute', left: FOOD.boxLeft, top: FOOD.boxTop, width: FOOD.boxW, height: FOOD.boxH,
                    opacity: lost || screen === 'done' ? 0 : 1, transition: 'opacity .55s ease',
                  }}>
                    <TrackingMarker label="steak" state="locked" accent={accent} style={{ inset: 0, width: '100%', height: '100%' }} />
                  </div>

                  {screen === 'cook' && cur.gesture && (
                    <div style={{
                      position: 'absolute', top: CLIP_TOP, left: 0, right: 0, display: 'flex', justifyContent: 'center',
                      opacity: lost ? 0 : 1, transition: 'opacity .5s ease',
                    }}>
                      <GestureClip kind={cur.gesture} styleMode={t.gestureStyle} accent={accent} label={cur.action} />
                    </div>
                  )}
                </div>

                {/* HUD LAYER — screen edges */}
                <div style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none' }}>
                  <div style={{ position: 'absolute', top: 60, left: 16, right: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ pointerEvents: 'auto' }}><StatusPill state={lost ? 'searching' : 'ontrack'} accent={accent} /></div>
                    <div style={{ pointerEvents: 'auto' }}><CloseButton onClick={restart} /></div>
                  </div>

                  <div style={{ position: 'absolute', top: 110, left: 16 }}>
                    <DetectionReadout text={detectText} confident={!lost} />
                  </div>

                  {screen === 'cook' && remaining != null && !lost && (
                    <div style={{ position: 'absolute', top: 108, right: 16 }}>
                      <TimerRing remaining={remaining} total={cur.timer} accent={accent} />
                    </div>
                  )}

                  {lost && (
                    <div className="lost-banner" style={{
                      position: 'absolute', top: 366, left: '50%', marginLeft: -70, width: 140,
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 11,
                    }}>
                      <div style={{
                        width: 74, height: 74, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'rgba(14,11,9,0.62)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
                        border: '1px solid var(--amber)', boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                      }}>
                        <span className="searching-ring" style={{ width: 30, height: 30 }} />
                      </div>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: 1, color: 'var(--amber)', textTransform: 'uppercase', textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>
                        Re-finding pan
                      </span>
                    </div>
                  )}
                </div>

                {/* CAPTION (minimal): assistant speech-bubble + compact control */}
                {screen === 'cook' && (
                  <Fragment>
                    <div style={{ position: 'absolute', left: 16, bottom: 120, zIndex: 26, maxWidth: 324 }}>
                      <AssistantBubble
                        text={lost ? 'I’ve lost sight of the pan — clear the steam or move a little closer.' : cur.bubble}
                        speaking={voiceOn} open={bubbleOpen} onToggle={() => setBubbleOpen((o) => !o)}
                        accent={lost ? 'var(--amber)' : accent} />
                    </div>
                    <MiniControl index={step} total={RECIPE.length} accent={accent} onDone={advance} btnShape={t.btnShape}
                      doneLabel={step + 1 === RECIPE.length ? 'Finish' : 'Step done'} />
                  </Fragment>
                )}

                {/* DONE */}
                {screen === 'done' && <DoneCard accent={accent} onRestart={restart} />}
              </Fragment>
            )}

            {/* ───────── SAFETY OVERRIDE (above everything) ───────── */}
            {safety && <SafetyAlert intensity={t.safetyIntensity} onResolve={() => setSafety(false)} />}
          </div>
        </IOSDevice>

        {/* prototype controls (page chrome, outside the device) */}
        <DemoBar
          screen={screen} lost={lost} safety={safety}
          onSafety={() => setSafety(true)}
          onLost={() => { if (screen === 'cook') setTracking('lost') }}
          onRestart={restart}
          onCook={() => screen !== 'cook' && start()} />
      </div>

      <TweaksPanel>
        <TweakSection label="Status accent" />
        <TweakColor label="Color" value={t.accent}
          options={['oklch(0.72 0.17 150)', 'oklch(0.74 0.15 230)', 'oklch(0.80 0.16 75)', 'oklch(0.78 0.13 200)']}
          onChange={(v) => setTweak('accent', v)} />
        <TweakSection label="World layer" />
        <TweakRadio label="Gesture clips" value={t.gestureStyle} options={['iconic', 'abstract']} onChange={(v) => setTweak('gestureStyle', v)} />
        <TweakSection label="Control" />
        <TweakRadio label="Button" value={t.btnShape} options={['pill', 'rounded']} onChange={(v) => setTweak('btnShape', v)} />
        <TweakSection label="Safety alert" />
        <TweakRadio label="Intensity" value={t.safetyIntensity} options={['urgent', 'calm']} onChange={(v) => setTweak('safetyIntensity', v)} />
        <TweakSection label="Voice" />
        <TweakToggle label="Voice nudges" value={t.voice} onChange={(v) => setTweak('voice', v)} />
      </TweaksPanel>
    </div>
  )
}
