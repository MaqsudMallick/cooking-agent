Here's the updated high-level design, now grounded in the model choice (Qwen3-VL-30B-A3B, ~30B total, native video) and the layered architecture we settled on.Here's how the pieces work together, with the model decisions baked in:

**Input** — the app streams the video feed plus the user's goal. Sample at ~1–2 fps, bursting higher during critical moments (searing, frying). Since Qwen3-VL handles video natively, you can also send short clips when action/transition detection matters.

**Perception layer (Qwen3-VL-30B-A3B)** — the only model that runs constantly. It converts frames/clips into a structured `scene_state` object (ingredients present, current action, doneness cues, tools, pan temperature signals). The A3B design (~3B active params) keeps this cheap enough to run at frequency despite the 30B total. Because it fits your hard <32B constraint, you can run the whole pipeline on one model if you want to keep deployment simple.

**State tracker** — pure logic, no model. Holds the structured recipe plan and the expected current step, then diffs `scene_state` against it. Detects deviations (skipped step, wrong heat, burning starting) and decides whether to advance, correct, or stay quiet.

**Reasoning layer** — fires only on meaningful events (state change, timer, user question), not every frame. This is where you'd optionally route to a stronger reasoner if Qwen3-VL's judgment isn't enough — but given your constraint, reusing Qwen3-VL here (text-mode) is the clean default. Outputs the actual instruction.

**Output** — concise instruction back to the app (text + optional TTS), then the loop repeats on the next event. Event-driven, so the assistant isn't chattering every frame.

**Safety monitor** — deliberately drawn spanning the bottom because it's *independent* of the LLM path. A tiny dedicated classifier (ideally on-device) watches for fire/smoke/burn and can interrupt with an immediate warning regardless of what the reasoning layer is doing. Never gate safety alerts behind a 30B model's latency.

Two things worth deciding next, since they change the wiring:

1. **One model or two instances?** Single Qwen3-VL handling both perception and reasoning is simplest and fits the constraint. Two instances (or perception on Qwen3-VL + reasoning on a small text LLM) lets you tune each independently.
2. **Where does the recipe plan come from?** Generated up front from the goal, or pulled from a curated recipe DB? This determines how much the reasoning layer has to improvise.

Want me to draft the `scene_state` JSON schema plus the perception and reasoning prompts next? That turns this HLD into something you can actually start building against.
