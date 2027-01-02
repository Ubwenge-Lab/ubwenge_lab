/* One WebGL effect: soft dawn light ribbons behind the Home hero. Desktop, motion allowed only.
   Own shader (no library). Renders at 0.3x resolution, capped at 24 fps, paused while scrolling and once 65% of the hero has scrolled away and when the tab is hidden. */
let stopFx: (() => void) | null = null;

function start() {
  const root = document.documentElement;
  const c = document.getElementById('fx') as HTMLCanvasElement | null;
  if (!c || !root.classList.contains('fx-full') || c.dataset.ready) return;
  const gl = c.getContext('webgl', { antialias: false, alpha: true, powerPreference: 'low-power' });
  if (!gl) return;
  c.dataset.ready = '1';
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = 'precision mediump float;uniform vec2 r;uniform float t;' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}' +
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
    'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*n(p);p*=2.;a*=.5;}return v;}' +
    'void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=vec2(u.x*r.x/r.y,u.y);float w=fbm(q*1.6+vec2(t*.03,t*.02));float b=fbm(q*2.+w*1.4+vec2(-t*.02,t*.03));' +
    'float ray=smoothstep(.35,.85,b)*smoothstep(.15,.75,u.y)*(1.-smoothstep(.75,1.,u.y));' +
    'vec3 col=mix(vec3(.2,.7,.62),vec3(.5,.85,.7),smoothstep(.2,.8,u.y+w*.3));gl_FragColor=vec4(col*ray*.4,ray*.4);}';
  const sh = (t: number, s: string) => { const o = gl.createShader(t)!; gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  const ur = gl.getUniformLocation(pr, 'r'); const ut = gl.getUniformLocation(pr, 't'); const S = 0.3;
  const size = () => { c.width = Math.max(2, Math.round(c.clientWidth * S)); c.height = Math.max(2, Math.round(c.clientHeight * S)); gl.viewport(0, 0, c.width, c.height); gl.uniform2f(ur, c.width, c.height); };
  size(); addEventListener('resize', size);
  let vis = true; let run = false; let sc = -1e9; const onScroll = () => { sc = performance.now(); }; addEventListener('scroll', onScroll, { passive: true }); const t0 = performance.now(); let last = 0;
  const go = () => { if (!run) { run = true; requestAnimationFrame(frame); } };
  function frame(now: number) { run = false; if (!vis || document.hidden) return; if (now - last > 41 && now - sc > 180) { last = now; gl!.uniform1f(ut, (now - t0) / 1000); gl!.drawArrays(gl!.TRIANGLES, 0, 3); } go(); }
  const io = new IntersectionObserver((e) => { vis = (e[0]?.intersectionRatio ?? 0) > 0.35; if (vis) go(); }, { threshold: [0, 0.35, 1] }); io.observe(c);
  document.addEventListener('visibilitychange', go);
  gl.uniform1f(ut, 3); gl.drawArrays(gl.TRIANGLES, 0, 3); c.classList.add('on'); go();
  stopFx = () => { vis = false; io.disconnect(); document.removeEventListener('visibilitychange', go); removeEventListener('resize', size); removeEventListener('scroll', onScroll); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
}

document.addEventListener('astro:before-swap', () => { stopFx?.(); stopFx = null; });
document.addEventListener('astro:page-load', start);
if (document.readyState !== 'loading') start();
export {};
