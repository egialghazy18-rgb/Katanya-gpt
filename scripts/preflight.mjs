import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const fail = (message) => { console.error(`PREFLIGHT FAIL: ${message}`); process.exitCode = 1; };
const ok = (message) => console.log(`PREFLIGHT OK: ${message}`);
const exists = (p) => fs.existsSync(path.join(root, p));
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

const required = [
  'src/engine/VERSION',
  'src/engine/camera/camera.ts',
  'src/engine/chars/rig.tsx',
  'src/engine/chars_full/rig.tsx',
  'src/engine/check/gates.ts',
  'src/engine/check/check_framing.ts',
  'src/engine/check/check_logic.ts',
  'src/engine/render/Video.tsx',
  'src/videos/02_garut_1941/timeline.ts',
  'src/videos/02_garut_1941/stage.ts',
  'src/videos/02_garut_1941/takes.ts',
  'src/videos/02_garut_1941/set.tsx',
  'src/videos/02_garut_1941/look.ts',
  'src/videos/02_garut_1941/solids.ts',
  'src/engine/r3f-jsx.d.ts',
  'public/audio/voice.mp3',
  'public/audio/garut-night-bed.wav',
  'public/images/house-night.jpg',
  'public/images/plate-floating.jpg',
  'public/images/neighbors-slipper.jpg',
  '.github/workflows/render.yml',
  'docs/animated-shorts-kit/SKILL.md',
  'docs/animated-shorts-kit/references/08_PREMIUM_LIGHT.md',
  'docs/animated-shorts-kit/library/characters/characters.json',
];
for (const file of required) {
  if (!exists(file)) fail(`missing required file: ${file}`);
}
if (process.exitCode) process.exit(1);
ok(`required files present (${required.length})`);

const pkg = JSON.parse(read('package.json'));
const deps = {...pkg.dependencies, ...pkg.devDependencies};
const expected = {
  react: '18.3.1',
  'react-dom': '18.3.1',
  '@react-three/fiber': '8.18.0',
  '@types/react': '18.3.33',
  '@types/react-dom': '18.3.7',
  three: '0.187.0',
  remotion: '4.0.545',
  '@remotion/cli': '4.0.545',
  '@remotion/three': '4.0.545',
  typescript: '5.8.3',
};
for (const [name, version] of Object.entries(expected)) {
  if (deps[name] !== version) fail(`${name} must be pinned to ${version}, got ${deps[name] ?? 'missing'}`);
}
if (process.exitCode) process.exit(1);
ok('React 18 / Fiber 8 / Remotion versions are pinned compatibly');

const rootTsx = read('src/Root.tsx');
if (!/fps=\{60\}/.test(rootTsx) || !/width=\{1080\}/.test(rootTsx) || !/height=\{1920\}/.test(rootTsx)) {
  fail('main Composition is not Full HD 60 fps');
} else ok('main Composition is 1080x1920 at 60 fps');

const video = read('src/engine/render/Video.tsx');
if (!video.includes('warp(f / 60) * 30') || !video.includes('rt={f / 60}')) {
  fail('60 fps outer clock is not mapped to the kit 30 fps simulation clock');
} else ok('60 fps frame clock preserves 30 fps story timing and narration speed');

const config = read('remotion.config.ts');
if (!config.includes('chars_full/$1') || !config.includes('NormalModuleReplacementPlugin')) {
  fail('Full character rig replacement is missing');
} else ok('Full character rig is forced by Remotion configuration');

const scripts = read('package.json') + read('render.command') + read('render-full-windows.bat') + config;
if (/REMOTION_LOOK\s*=\s*lite|LOOKS\s*=\s*["']lite|Choose .*Lite/i.test(scripts)) {
  fail('found an interactive Lite render path; this build must be Full-only');
} else ok('render commands contain no Lite selection path');

const workflow = read('.github/workflows/render.yml');
for (const token of ['REMOTION_LOOK: full', 'npm run preflight', 'npm run typecheck', 'npm run gates', 'npm run render:full', 'actions/upload-artifact@v4']) {
  if (!workflow.includes(token)) fail(`workflow missing step/config: ${token}`);
}
if (process.exitCode) process.exit(1);
ok('GitHub Actions runs preflight, typecheck, gates, Full render, and artifact upload');

const solids = read('src/videos/02_garut_1941/solids.ts');
if (!/GATE_WAIVERS\s*:\s*\{[^\n]*\}\[\]\s*=\s*\[\s*\]/.test(solids)) {
  fail('gate waiver list is not empty; hard gates must remain active');
} else ok('hard gates remain enabled with zero waivers');

const stage = read('src/videos/02_garut_1941/stage.ts');
if (!stage.includes("case 'archive':") || !stage.includes('if (lf >= 120) khalifah')) {
  fail('archive insert staging safeguard is missing');
} else ok('newspaper insert has a clear foreground until the camera travels to Khalifah');

const timeline = read('src/videos/02_garut_1941/timeline.ts');
const end = Number(timeline.match(/export const VOICE_END = ([0-9.]+)/)?.[1]);
if (!Number.isFinite(end) || end < 70 || end > 90) fail(`unexpected voice timeline duration: ${end}`);
else ok(`voice timeline duration ${end.toFixed(3)} s`);

if (process.exitCode) process.exit(1);
console.log('\nPREFLIGHT PASS — static project/configuration checks only.');
console.log('TypeScript, 3D framing gates, dependency installation, and MP4 render must still run in npm/CI.');
