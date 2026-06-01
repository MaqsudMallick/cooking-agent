# AR Cooking Assistant

A real-time AR cooking-assistant UX, built as a React prototype. A vision model
watches a live camera feed and guides the user step-by-step toward a goal (e.g.
"cook a steak"). The camera feed **is** the canvas; everything floats on top in
three depth layers — World (anchored to the food), HUD (screen edges), and a
minimal Caption layer (assistant speech bubble + one big action).

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

To build a static production bundle:

```bash
npm run build      # outputs to dist/
npm run preview    # serve the built bundle locally
```

## Driving the demo

The bar under the phone (the **PROTOTYPE** strip) lets you jump straight to any
state:

- **Cooking view** — the primary AR guidance screen
- **Lose tracking** — fades the anchored overlays and shows the "re-finding" state
- **⚠ Safety alert** — the independent fire/smoke override
- **Restart** — back to goal + camera-framing setup

The floating **Tweaks** button (bottom-right) forks the open design questions:
accent color, gesture-clip style, button shape, safety intensity, and voice nudges.
Choices persist to `localStorage`.

## Project structure

```
src/
  main.jsx                 entry
  App.jsx                  state machine + 3-layer composition
  styles.css               tokens, keyframes, tweak-panel styles
  data/recipe.js           the steak recipe (steps, gestures, bubble copy)
  hooks/
    useTweaks.js           localStorage-backed tweak state
    useFitScale.js         scales the phone to fit the viewport
  components/
    IOSFrame.jsx           iPhone device bezel + status bar
    CameraFeed.jsx         CSS-simulated stovetop "live feed"
    world.jsx              TrackingMarker + animated GestureClip (World layer)
    hud.jsx                StatusPill, TimerRing, DetectionReadout… (HUD layer)
    caption.jsx            AssistantBubble + MiniControl (Caption layer)
    screens.jsx            SetupScreen, SafetyAlert, DoneCard
    DemoBar.jsx            prototype navigation strip
    Tweaks.jsx             self-contained tweak panel + controls
```

## Notes

- The camera background is an honest CSS stand-in for a real feed — drop in a
  `<video>` element behind the overlay layers in `App.jsx` and everything sits on
  top unchanged.
- The countdown timers are accelerated (~40s) so the demo is quick to walk through;
  see `App.jsx` for the real durations in `data/recipe.js`.
