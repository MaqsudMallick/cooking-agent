import { useState, useCallback } from 'react'

// Single source of truth for tweak values, persisted to localStorage.
// setTweak accepts setTweak('key', value) or setTweak({ key: value, ... }).
export function useTweaks(defaults, storageKey = 'ar-cook-tweaks') {
  const [values, setValues] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '{}')
      return { ...defaults, ...saved }
    } catch {
      return defaults
    }
  })

  const setTweak = useCallback((keyOrEdits, val) => {
    setValues((prev) => {
      const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null
        ? keyOrEdits : { [keyOrEdits]: val }
      const next = { ...prev, ...edits }
      try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* ignore */ }
      return next
    })
  }, [storageKey])

  return [values, setTweak]
}
