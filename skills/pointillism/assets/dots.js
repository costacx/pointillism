// dots.js: a picture made only of dots of pure colour. You draw a flat picture; the painter looks at it and puts a hundred thousand dots, big ones where nothing happens and small ones where something is drawn.
// The picture is 720 x 1280 units: x goes to the right, y goes down.
export const W = 720, H = 1280, { sin, cos, PI, max, min, hypot, floor } = Math;
let sd = 5; const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
/** Chance, the same every time. Use it to build, never to animate */
export const rnd = (a = 0, b = 1) => a + (b - a) * R(), seed = (n) => { sd = 1 + (n * 7919) % 99991; R(); R(); };
await new FontFace('Dots', "url('./titan-one-latin-400-normal.woff2')").load().then((f) => document.fonts.add(f));

// ---- the box of paint: only pure colours. The eye does the mixing ----
export const PALETTE = ['#fffbea', '#fff0a8', '#ffd93b', '#ffb11f', '#ff8420', '#f4551f', '#e02a2a', '#b71f3f', '#f59ab5', '#e85a9b', '#b04aa8', '#7a3f9e', '#4b3594', '#2b3f9f', '#1f5fc0', '#3d8fdc', '#8cc4ee', '#cfe8f5', '#1d8f8a', '#1f7a43', '#58a83a', '#a9cf3f', '#7a3d22', '#1c2050'];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const VS = `#version 300 es
precision highp float; layout(location=0) in vec2 q; layout(location=1) in vec4 a; layout(location=2) in vec4 s; uniform sampler2D P,L; uniform vec3 V; uniform float t,F,mixing; uniform vec3 K[24]; uniform vec4 B[4]; out vec2 u; out vec3 c; out float z; out float e;
void main(){ vec2 h=a.xy/vec2(720.,1280.); vec3 p=textureLod(P,h,.6).rgb; float r=a.z;
  if(a.w>1.5){ vec3 m=textureLod(P,h,4.6).rgb, n=textureLod(P,h,2.6).rgb; float d=max(distance(p,m)*.8,distance(p,n)); r*=smoothstep(.07,.17,d); }
  // the painter does not have that colour: he takes a near one, and the next dot corrects it
  float amp=(a.w>1.5?.2:a.w>.5?.62:.34)*mixing; vec3 w=p+(vec3(s.x,s.y,s.z)-.5)*amp; float best=9.; vec3 k=K[0]; for(int i=0;i<24;i++){ vec3 d=(w-K[i])*vec3(.9,1.2,.8); float l=dot(d,d); if(l<best){best=l;k=K[i];} } c=mix(p,k,a.w>1.5?.62:.8);
  // loose dots leave their place and fly
  float l=textureLod(L,h,0.).r; l=smoothstep(s.w*.55,s.w*.55+.45,l); float g=s.y*6.283+t*(.7+1.6*s.z), D=40.+430.*s.x*s.x; vec2 o=a.xy+l*(vec2(cos(g),sin(g)*.8)*D+vec2(60.*sin(t*2.+s.z*9.),-90.*s.w)); r*=1.+.35*l;
  for(int i=0;i<4;i++){ vec2 d=o-B[i].xy; float m=length(d)+.001, x=(m-B[i].z)/46.; float f=B[i].w*exp(-x*x); o+=d/m*f*34.; r*=1.+.55*f; }
  if(F>.5){ o=a.xy; r=a.z; c=s.rgb; }
  e=a.w>1.5?1.:0.; z=fract(s.x*7.3+s.w*3.1); u=q; vec2 x=(o+q*r*1.12-V.xy)*V.z/vec2(360.,640.); gl_Position=r<.05?vec4(9.):vec4(x.x,-x.y,0.,1.); }`;
const FS = `#version 300 es
precision highp float; in vec2 u; in vec3 c; in float z; in float e; uniform float px; out vec4 o;
void main(){ float a=atan(u.y,u.x), d=length(u)*1.12*(1.+.05*sin(a*3.+z*40.)+.035*sin(a*5.+z*70.)); float w=fwidth(d)*1.1, k=1.-smoothstep(1.-w,1.+w*.3,d); if(k<.01) discard;
  float h=sin(d*9.+a*1.2+z*30.)*.5+.5; vec2 n=u*smoothstep(.45,1.,d)*1.2+vec2(cos(a+1.6),sin(a+1.6))*(h-.5)*.35*d; float l=dot(n,normalize(vec2(-.6,-.8))); vec3 v=c*(1.+.17*l)+max(0.,l-.55)*.22; o=vec4(v*k,k); }`;
const CLOTH = `#version 300 es
precision highp float; in vec2 u; uniform vec3 V; out vec4 o; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
void main(){ vec2 p=V.xy+u*vec2(360.,-640.)/V.z; vec2 q=p/2.6, f=fract(q)-.5; float s=mod(floor(q.x)+floor(q.y),2.); float w=s>.5?.5-abs(f.x):.5-abs(f.y); float n=h(floor(q)); vec3 c=vec3(.93,.875,.76)*(.86+.2*w+.07*n); o=vec4(c,1.); }`, QV = `#version 300 es
layout(location=0) in vec2 q; out vec2 u; void main(){ u=q; gl_Position=vec4(q,0.,1.); }`;

/** The painter. canvas: where he paints. Returns { g, loose, paint } */
export const painter = (canvas) => {
  const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false, alpha: false }), sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, 35713)) throw gl.getShaderInfoLog(o); return o; }, prog = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(35633, v)); gl.attachShader(p, sh(35632, f)); gl.linkProgram(p); return p; }, dot = prog(VS, FS), cloth = prog(QV, CLOTH), U = (p, n) => gl.getUniformLocation(p, n);
  const pic = document.createElement('canvas'), low = document.createElement('canvas'); pic.width = 720; pic.height = 1280; low.width = 180; low.height = 320; const g = pic.getContext('2d', { willReadFrequently: true }), loose = low.getContext('2d', { willReadFrequently: true });
  // where the dots go: two layers of big dots, and one of small dots that only shows where there is something to say
  seed(3); const D = []; for (const [gap, r1, r2, kind] of [[7.4, 5.4, 6.4, 0], [7.4, 3.5, 5.2, 1], [3.7, 2.2, 2.9, 2]]) { const L = []; for (let y = -gap; y < H + gap; y += gap * 0.87) for (let x = -gap; x < W + gap; x += gap) L.push([x + (Math.round(y / gap / 0.87) % 2) * gap / 2 + rnd(-0.32, 0.32) * gap, y + rnd(-0.32, 0.32) * gap, rnd(r1, r2), kind, R(), R(), R(), R()]); for (let i = L.length - 1; i > 0; i--) { const j = floor(R() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } for (const l of L) D.push(...l); }
  const n = D.length / 8, buf = (data) => { const b = gl.createBuffer(); gl.bindBuffer(34962, b); gl.bufferData(34962, data, 35048); return b; }, quad = buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])), all = buf(new Float32Array(D)), free = buf(new Float32Array(8 * 400)), vao = (b) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(34962, quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, 5126, false, 0, 0); if (b) { gl.bindBuffer(34962, b); for (const i of [1, 2]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, 5126, false, 32, (i - 1) * 16); gl.vertexAttribDivisor(i, 1); } } return v; }, v1 = vao(all), v2 = vao(free), v0 = vao();
  const tex = () => { const t = gl.createTexture(); gl.bindTexture(3553, t); gl.texParameteri(3553, 10242, 33071); gl.texParameteri(3553, 10243, 33071); return t; }, T1 = tex(), T2 = tex(); gl.enable(3042); gl.blendFunc(1, 771);
  /** view: [x, y, zoom]. bursts: [[x, y, radius of the wave, strength], …]. free: dots that do not belong to the picture, [[x, y, r, colour], …] */
  const paint = (t, { view = [360, 640, 1], bursts = [], free: F = [], mixing = 1 } = {}) => {
    gl.viewport(0, 0, canvas.width, canvas.height); const V = view; gl.useProgram(cloth); gl.uniform3f(U(cloth, 'V'), ...V); gl.bindVertexArray(v0); gl.drawArrays(5, 0, 4);
    gl.activeTexture(33984); gl.bindTexture(3553, T1); gl.texImage2D(3553, 0, 6408, 6408, 5121, pic); gl.generateMipmap(3553); gl.texParameteri(3553, 10241, 9987); gl.activeTexture(33985); gl.bindTexture(3553, T2); gl.texImage2D(3553, 0, 6408, 6408, 5121, low); gl.texParameteri(3553, 10241, 9729);
    gl.useProgram(dot); gl.uniform1i(U(dot, 'P'), 0); gl.uniform1i(U(dot, 'L'), 1); gl.uniform3f(U(dot, 'V'), ...V); gl.uniform1f(U(dot, 't'), t); gl.uniform1f(U(dot, 'mixing'), mixing); gl.uniform3fv(U(dot, 'K'), PALETTE.flatMap(rgb)); gl.uniform4fv(U(dot, 'B'), Array.from({ length: 4 }, (_, i) => bursts[i] || [0, 0, 0, 0]).flat()); gl.uniform1f(U(dot, 'F'), 0); gl.bindVertexArray(v1); gl.drawArraysInstanced(5, 0, 4, n);
    if (F.length) { gl.bindBuffer(34962, free); gl.bufferSubData(34962, 0, new Float32Array(F.slice(0, 400).flatMap(([x, y, r, c], i) => [x, y, r, 1, ...rgb(c), (i * 0.37) % 1]))); gl.uniform1f(U(dot, 'F'), 1); gl.bindVertexArray(v2); gl.drawArraysInstanced(5, 0, 4, min(400, F.length)); }
  };
  return { g, loose, paint };
};

// ---- to draw the flat picture. Soft changes of colour are good: the dots love them ----
/** A soft change of colour. stops: [[place from 0 to 1, colour], …] */
export const fade = (g, x0, y0, x1, y1, stops) => { const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
/** The same, from a centre */
export const round = (g, x, y, r, stops, fx = x, fy = y) => { const q = g.createRadialGradient(fx, fy, 0, x, y, r); stops.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
export const rect = (g, c, x, y, w, h, r = 0) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
export const oval = (g, c, x, y, a, b = a, turn = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, turn, 0, 7); g.fill(); };
/** A ball with a light side */
export const ball = (g, c, x, y, r, light = '#fff3c4', dark = '#2b3f9f') => { oval(g, c, x, y, r); oval(g, round(g, x, y, r, [[0, light + 'cc'], [0.45, light + '00'], [1, light + '00']], x - r * 0.4, y - r * 0.45), x, y, r); oval(g, round(g, x - r * 0.25, y - r * 0.3, r * 1.35, [[0.6, dark + '00'], [1, dark + 'b0']]), x, y, r); };
/** A shape through points */
export const shape = (g, c, P) => { g.fillStyle = c; g.beginPath(); P.forEach(([x, y, a, b], i) => { if (!i) g.moveTo(x, y); else if (a === undefined) g.lineTo(x, y); else g.quadraticCurveTo(a, b, x, y); }); g.closePath(); g.fill(); };
export const line = (g, c, w, ...P) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke(); };
/** Leaves: many round touches of the same family of colours */
export const leaves = (g, colors, x, y, a, b, n, s, r = 16) => { seed(s); for (let i = 0; i < n; i++) { const t = R() * 7, d = Math.sqrt(R()), u = x + a * d * cos(t), v = y + b * d * sin(t), k = min(0.99, max(0, 0.5 + 0.5 * (v - y) / b * 0.8 + rnd(-0.3, 0.3))); oval(g, colors[floor(k * colors.length)], u, v, rnd(0.5, 1.1) * r, rnd(0.4, 0.9) * r, R() * 3); } };
/** Water: long touches that shine and move. y0: the horizon */
export const ripples = (g, t, colors, x, y0, w, y1, n, s) => { seed(s); for (let i = 0; i < n; i++) { const k = R(), y = y0 + (y1 - y0) * k ** 1.4, l = (14 + 60 * k) * rnd(0.6, 1.4), u = x + rnd(-1, 1) * w * (0.5 + 0.5 * k) + 10 * sin(t * rnd(1, 2.4) + i); g.globalAlpha = 0.55 + 0.4 * sin(t * rnd(1.5, 3) + i * 2); oval(g, colors[floor(R() * colors.length)], u, y, l, 2.5 + 5 * k); } g.globalAlpha = 1; };
/** Words. colors: one or a list, letter by letter. Returns the place of each letter, [[x, width], …] */
export const words = (g, text, x, y, h, colors, { edge, wide = 9999, gap = 0 } = {}) => { g.save(); g.font = `${h / 0.72}px Dots`; g.textBaseline = 'alphabetic'; const L = [...text], w = L.map((c) => g.measureText(c).width + gap), s = w.reduce((a, b) => a + b, 0) - gap, k = min(1, wide / s); let u = x - s * k / 2; const P = []; g.translate(0, y + h * k / 2); L.forEach((c, i) => { g.save(); g.translate(u, 0); g.scale(k, k); if (edge) { g.strokeStyle = edge; g.lineWidth = h * 0.2; g.lineJoin = 'round'; g.strokeText(c, 0, 0); } g.restore(); P.push([u, w[i] * k]); u += w[i] * k; }); L.forEach((c, i) => { g.save(); g.translate(P[i][0], 0); g.scale(k, k); g.fillStyle = Array.isArray(colors) ? colors[i % colors.length] : colors; g.fillText(c, 0, 0); g.restore(); }); g.restore(); return P; };
