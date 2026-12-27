// stage.js: the clock and the capture hook.
import { painter } from './dots.js';
// The picture is 720 x 1280 units; the output can be any 9:16 size
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };
export const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;
/** 0, going up and down for ever: birds, heads, breath. every: seconds of each swing */
export const sway = (t, every = 2, late = 0) => Math.sin((t / every + late) * Math.PI * 2);

/** draw(t, g, studio) draws the flat picture with g, a canvas of 720 x 1280. studio.view = [x, y, zoom] · studio.bursts · studio.free · studio.loose: a small picture of 720 x 1280 units where white means that the dots fly */
export async function run({ draw: sheet, dur = 8, poses = 12, sounds = [] }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || (Q.has('capture') ? '1080x1920' : '540x960')).split('x').map(Number), cv = document.createElement('canvas'); cv.width = w; cv.height = h; document.body.appendChild(cv); const p = painter(cv);
  let t = 0, pose = -1, drawn = -2; const step = () => { const i = Math.floor(t * poses + 1e-4); if (i === pose) return 0; pose = i; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; const n = pose / poses, studio = { view: [360, 640, 1], bursts: [], free: [], mixing: 1, loose: p.loose }; p.loose.setTransform(1, 0, 0, 1, 0, 0); p.loose.fillStyle = '#000'; p.loose.fillRect(0, 0, 180, 320); p.loose.setTransform(0.25, 0, 0, 0.25, 0, 0); p.g.setTransform(1, 0, 0, 1, 0, 0); p.g.globalAlpha = 1; sheet(n, p.g, studio); p.paint(n, studio); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw(); window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
