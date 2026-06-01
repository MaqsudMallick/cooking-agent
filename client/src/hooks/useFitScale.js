import { useEffect } from 'react'

// Scales the fixed-size phone (+ demo bar) to fit any viewport, letterboxing on
// the black page background. Mirrors the inline scaler from the HTML prototype.
export function useFitScale(ref) {
  useEffect(() => {
    function fit() {
      const w = ref.current
      if (!w) return
      w.style.transform = 'translate(-50%,-50%) scale(1)'
      const rect = w.getBoundingClientRect()
      const sx = (window.innerWidth - 40) / rect.width
      const sy = (window.innerHeight - 32) / rect.height
      const s = Math.min(1, sx, sy)
      w.style.transform = `translate(-50%,-50%) scale(${s})`
    }
    fit()
    window.addEventListener('resize', fit)
    // re-fit briefly while fonts/layout settle on first paint
    const id = setInterval(fit, 400)
    const stop = setTimeout(() => clearInterval(id), 4000)
    return () => {
      window.removeEventListener('resize', fit)
      clearInterval(id)
      clearTimeout(stop)
    }
  }, [ref])
}
