// The steak recipe. Each step carries:
//   action  — one-word label shown under the gesture clip
//   gesture — which looping motion glyph to play (flip|sear|season|place|rest)
//   detect  — the vision-model trust readout text
//   bubble  — the (short) assistant speech-bubble copy
//   timer   — optional seconds for a timed step
//   searing — optional, triggers the sizzle/steam on the pan
export const RECIPE = [
  {
    action: 'Season', gesture: 'season', detect: 'raw steak · seasoning',
    bubble: 'Pat the steak dry, then salt both sides — be generous.',
  },
  {
    action: 'Heat pan', gesture: 'rest', detect: 'empty pan · heating',
    bubble: 'Heat the pan until the oil just shimmers. I’ll tell you when it’s ready.',
  },
  {
    action: 'Lay down', gesture: 'place', detect: 'steak · placed in pan',
    bubble: 'Lay it in away from you, then press flat for 3 seconds.',
  },
  {
    action: 'Sear', gesture: 'sear', detect: 'steak · searing',
    bubble: 'Leave it alone — I’m timing the sear. Listen for a steady sizzle.',
    timer: 180, searing: true,
  },
  {
    action: 'Flip', gesture: 'flip', detect: 'steak · one side seared',
    bubble: 'Flip it now — one clean motion. The first side should be deep brown.',
    hero: true,
  },
  {
    action: 'Rest', gesture: 'rest', detect: 'steak · resting',
    bubble: 'Off the heat to rest. Five minutes on a board keeps it juicy.',
    timer: 300,
  },
]

// World-anchor for the food region inside the 402×874 canvas.
export const FOOD = { boxLeft: 92, boxTop: 322, boxW: 218, boxH: 150 }
// Where the hero gesture clip hovers (above the steak + reticle label).
export const CLIP_TOP = 132
