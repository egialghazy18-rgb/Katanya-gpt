# Build and render — Full lighting only

This project uses the complete Animated Shorts Kit mini-studio: Three.js, React Three Fiber, Remotion, native character rigs, the Full character rig, camera takes, premium lighting, and logic/framing gates.

## Windows

- Install Node.js 22 LTS.
- Run `render-full-windows.bat`.
- It executes, in order: `npm install`, `npm run preflight`, `npm run typecheck`, `npm run gates`, and `npm run render:full`.

## Mac / Linux

Run `./render.command` from Terminal. It performs the same checks and renders Full lighting only.

## Manual commands

```bash
npm install --no-audit --no-fund
npm run preflight
npm run typecheck
npm run gates
npm run render:full
```

The final MP4 is written to `out/KATANYA_Garut_1941_FULLHD_60FPS.mp4`.

## 60 fps timing model

The kit's staging and camera tools use their original 30 fps simulation clock. Remotion renders at 60 fps. `src/engine/render/Video.tsx` maps each output frame to `realTime = frame / 60` and `simulationFrame = warp(realTime) * 30`; `src/Root.tsx` doubles `TOTAL` frames. This keeps the 77.714-second narration at normal speed while producing 60 unique output frames per second.

## Full-light enforcement

The webpack replacement in `remotion.config.ts` always maps `engine/chars/{rig,charparts,faceLight}` to `engine/chars_full/{rig,charparts,faceLight}`. The npm scripts, Windows script, shell script and GitHub workflow all set `REMOTION_LOOK=full`. No Lite selection is offered by this project.

## Gates

`npm run gates` retains the kit's hard logic and framing checks. The waiver list in `src/videos/02_garut_1941/solids.ts` is empty. The newspaper insert keeps the foreground clear until the camera moves to Khalifah. A render is blocked when a hard gate fails.
