# KATANYA — Garut 1941 (Full Animated Shorts Kit)

A complete 9:16 Remotion + Three.js story project built from the user's installed Animated Shorts Kit source.

## Output target

- **1080 × 1920** vertical Full HD
- **60 frames per second**
- **Full lighting only**: sun-following face shading, premium colour/light and brush-weight character outlines
- Voice-over: supplied ElevenLabs recording (`public/audio/voice.mp3`, 77.714 s)
- Sound bed: `public/audio/garut-night-bed.wav`
- Main scene simulation: the kit's native 30-tick timeline is sampled at 60 output frames per second, so playback duration and voice speed remain unchanged.

## Start on Windows

1. Install Node.js 22 LTS.
2. Extract this ZIP to a normal folder (do not open files from inside the ZIP preview).
3. Double-click `render-full-windows.bat`.
4. The script installs dependencies, runs static preflight, TypeScript checks, and the kit's logic/framing gates. It stops if any check fails.
5. If all checks pass, it renders `out/KATANYA_Garut_1941_FULLHD_60FPS.mp4`.

Mac/Linux: run `./render.command` from Terminal.

## GitHub Actions

The `.github/workflows/render.yml` workflow runs on push to `main` or manually from the repository's **Actions** tab. It runs preflight → typecheck → hard gates → Full HD 60 fps render, then uploads the MP4 as an artifact named `KATANYA-Garut-1941-FULLHD-1080x1920-60FPS`.

## Project layout

- `src/engine/` — complete kit renderer, camera solver, 20-character rig system, stage kits, premium look, logic/framing checkers and tools.
- `src/engine/chars_full/` — Full-light character rig that is forced by `remotion.config.ts`.
- `src/videos/02_garut_1941/` — KATANYA script timeline, custom staging, camera takes, Garut set and lighting mood.
- `docs/animated-shorts-kit/` — installed kit skill, references, character library and environment guide.
- `public/audio/` and `public/images/` — project audio and visual assets.
- `scripts/preflight.mjs` — dependency, structure, Full-only, fps and asset checks.

## Important honesty note

The project ZIP can be checked for file integrity and static configuration before it is shared. TypeScript, 3D hard gates, dependency installation and final video rendering require Node dependencies and the Remotion browser runtime. Do not treat the ZIP as a rendered MP4. The GitHub workflow or local render script reports the actual result of those runtime checks.

The generated visual material is an illustrative reconstruction of the story, not an archival recording. The newspaper account is presented as a reported historical account, not proof that a supernatural event occurred.
