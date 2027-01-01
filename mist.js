// Living mountains: mist drifts between the ridges and light moves over the snow.
// A transparent canvas sits on each scene and uses its depth map, so mist passes behind peaks, hoops and goalposts.
{
const STRENGTH = 2.2;   // 0 turns the effect off, 1 is subtle, 3 is heavy
const SPEED = 5;        // 1 is a slow drift
const VERT = 'attribute vec2 p; varying vec2 uv; void main(){ uv = vec2(p.x, 1. - p.y); gl_Position = vec4(p * 2. - 1., 0., 1.); }';
const FRAG = `
precision highp float;
varying vec2 uv; uniform sampler2D map; uniform float t, horizon, aspect, strength;
float hash(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++){ s += a*noise(p); p = p*2.03 + 17.1; a *= .5; } return s; }
// strength thickens each layer without ever turning it solid
vec4 over(vec4 o, vec3 c, float a){ a = 1. - pow(1. - a, strength); return vec4(c*a, a) + o*(1.-a); }
void main(){
  if (uv.y > horizon) { gl_FragColor = vec4(0.); return; }
  vec3 m = texture2D(map, vec2(uv.x, uv.y / horizon)).rgb;
  float depth = m.r, snow = m.g, open = m.b, up = horizon - uv.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float hill = open * (1. - smoothstep(.86, .97, depth));
  vec4 o = vec4(0.);
  // cloud shadow, then sun, crossing the slopes
  float c = fbm(p * vec2(1.7, 2.6) + vec2(-t*.022, t*.004));
  o = over(o, vec3(.02, .06, .16), smoothstep(.46, .70, c) * hill * .42 * (1. - .85*smoothstep(.26, .52, depth)));
  o = over(o, vec3(1., .95, .90), smoothstep(.50, .28, c) * snow * .42);
  // two banks of mist at different distances, the nearer one faster
  float warp = fbm(p * 3. + vec2(t*.012, -t*.008));
  float far  = fbm(p * vec2(2.3, 7.) + vec2(-t*.016 + warp*.7, t*.006));
  float near = fbm(p * vec2(3.1, 11.) + vec2(-t*.034 + warp*.9, 9. - t*.008));
  float high = smoothstep(.0, .05, up) * (1. - smoothstep(.12, .30, up));
  float low  = 1. - smoothstep(.015, .11, up);
  o = over(o, vec3(.62, .75, .92), smoothstep(.40, .74, far) * high * smoothstep(.16, .34, depth) * (1. - .75*smoothstep(.86, .97, depth)) * open * .62);
  o = over(o, vec3(.50, .64, .84), smoothstep(.34, .72, near) * low * smoothstep(.06, .13, depth) * open * .60);
  gl_FragColor = o;
}`;
const still = matchMedia('(prefers-reduced-motion: reduce)');

function start(canvas) {
  const spec = MIST_MAPS[canvas.dataset.mist];
  canvas.width = innerWidth < 760 ? 640 : 960; canvas.height = Math.round(canvas.width / spec.a);
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
  if (!gl || STRENGTH <= 0) return null;
  const img = new Image(), U = {};
  let ready = false, visible = false, frame = 0, last = 0;
  function init() {
    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;   // the still picture stays as it is
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
   
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of ['t', 'horizon', 'aspect', 'strength']) U[k] = gl.getUniformLocation(prog, k);
    gl.uniform1f(U.horizon, spec.h); gl.uniform1f(U.aspect, spec.a); gl.uniform1f(U.strength, STRENGTH);
    gl.viewport(0, 0, canvas.width, canvas.height);
    ready = true; canvas.classList.add('on'); play();
  }
  const draw = now => { gl.uniform1f(U.t, 40 + now / 1000 * SPEED); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (now - last < 32) return;   // about 30 frames a second is plenty for mist
    last = now; draw(now);
  }
  function play() {
    cancelAnimationFrame(frame);
    if (!ready || !visible) return;
    if (still.matches) draw(0); else frame = requestAnimationFrame(tick);
  }
  img.onload = init; img.src = spec.src;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; cancelAnimationFrame(frame); });
  canvas.addEventListener('webglcontextrestored', init);
  still.addEventListener('change', play);
  return v => { visible = v; play(); };
}

// Scenes only run while they are on screen; closed tabs cost nothing.
const running = new Map();
const watcher = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
  if (isIntersecting && !running.has(target)) running.set(target, start(target));
  running.get(target)?.(isIntersecting);
}));
document.querySelectorAll('canvas[data-mist]').forEach(c => watcher.observe(c));
}
