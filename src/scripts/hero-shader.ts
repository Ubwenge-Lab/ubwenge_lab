// Optional hero backdrop: one soft animated green/gold field (OGL, fragment shader only).
// Loaded by motion.ts, i.e. only on desktop + fine pointer + motion allowed. Skipped when
// Save-Data is on or WebGL is unavailable (the static CSS gradient stays). Paused when the
// hero is off-screen or the tab is hidden; rendered at quarter resolution and capped at 30 fps.
import { Renderer, Program, Mesh, Triangle } from 'ogl';

const vertex = /* glsl */ `
attribute vec2 position;
varying vec2 vUv;
void main(){ vUv = position * 0.5 + 0.5; gl_Position = vec4(position, 0.0, 1.0); }`;

const fragment = /* glsl */ `
precision mediump float;
uniform float uTime; uniform vec2 uRes; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i=0;i<4;i++){ v += a*n(p); p = p*2.0+vec2(7.3,1.7); a *= 0.5; } return v; }
void main(){
  vec2 p = vUv * vec2(uRes.x / uRes.y, 1.0) * 1.5;
  float t = uTime * 0.045;
  float f = fbm(p + vec2(t, -t * 0.7) + fbm(p * 1.3 - t));
  vec3 cream = vec3(0.984, 0.973, 0.953);   // --cream
  vec3 wash  = vec3(0.918, 0.949, 0.933);   // --green-wash
  vec3 gold  = vec3(0.914, 0.863, 0.753);   // --gold-soft
  vec3 c = mix(cream, wash, smoothstep(0.25, 0.75, f));
  c = mix(c, gold, smoothstep(0.6, 0.9, f) * 0.4 * smoothstep(0.15, 1.0, vUv.x));
  gl_FragColor = vec4(c, 1.0);
}`;

let stopFn: (() => void) | null = null;

export function startHeroShader(host: HTMLElement): boolean {
  if (stopFn) return true;
  const conn = (navigator as any).connection;
  if (conn?.saveData) return false;

  const canvas = document.createElement('canvas');
  canvas.className = 'hero-shader';
  canvas.setAttribute('aria-hidden', 'true');
  let renderer: Renderer;
  try {
    renderer = new Renderer({ canvas, dpr: 1, alpha: false, antialias: false, powerPreference: 'low-power' });
  } catch { return false; }
  const gl = renderer.gl;
  if (!gl) return false;

  const SCALE = 0.25;
  const program = new Program(gl, { vertex, fragment, uniforms: { uTime: { value: 0 }, uRes: { value: [1, 1] } } });
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
  const resize = () => {
    const w = Math.max(2, Math.round(host.clientWidth * SCALE)), h = Math.max(2, Math.round(host.clientHeight * SCALE));
    renderer.setSize(w, h);
    canvas.style.width = '100%'; canvas.style.height = '100%';
    program.uniforms.uRes.value = [w, h];
  };
  resize();
  host.prepend(canvas);

  let raf = 0, visible = true, last = 0, t0 = performance.now(), first = true;
  const frame = (now: number) => {
    raf = 0;
    if (!visible || document.hidden) return;
    raf = requestAnimationFrame(frame);
    if (now - last < 33) return; // ~30 fps
    last = now;
    program.uniforms.uTime.value = (now - t0) / 1000;
    renderer.render({ scene: mesh });
    if (first) { first = false; canvas.classList.add('is-on'); }
  };
  const kick = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };

  const io = new IntersectionObserver((e) => { visible = e[0]?.isIntersecting ?? true; kick(); });
  io.observe(host);
  const ro = new ResizeObserver(resize); ro.observe(host);
  document.addEventListener('visibilitychange', kick);
  kick();

  stopFn = () => {
    cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
    document.removeEventListener('visibilitychange', kick);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    canvas.remove(); stopFn = null;
  };
  return true;
}

export function stopHeroShader() { stopFn?.(); }
