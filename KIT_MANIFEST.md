# Kit manifest — KATANYA Garut 1941 Full Build

This folder begins from the uploaded `Animated shorts kit-v1.zip` source archive, with its code tree copied to the project root and its documentation/library included under `docs/animated-shorts-kit/`.

Included kit systems:
- Three.js + React Three Fiber + Remotion renderer
- 20-character base rig and Full character rig (face shading, wedge eyebrows, brush line weight)
- Downtown and grocery environment kits and shared props/materials
- Subject-driven camera solver and continuous take API
- Core clock/staging engine
- Premium colour, shadows, ink and post-processing
- Logic and framing hard gates
- Contact-sheet/still/timeline helper tools
- Original kit references and character/environment library

Story integration:
- KATANYA Garut 1941 77.714 s voice-over timeline
- 15 story beats, stage definitions, camera takes and custom bamboo-house/yard set
- plate fall/levitation/return and neighbour slipper action
- Full lighting permanently selected by webpack module replacement
- output 1080×1920, 60 fps

No gate waiver is added. `npm run preflight` checks static invariants; `npm run typecheck` and `npm run gates` are runtime checks and must pass before rendering.
