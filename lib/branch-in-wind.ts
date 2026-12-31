/**
 * Moves the picture of a branch the way air moves a real one, in evening light. The
 * branch is held at its top right corner; from there the whole of it swings a little,
 * the twigs sway more the farther out they are, and the leaves tremble. Its shade on
 * the paper follows it, a far branch behind stirs in its own time, the low sun comes
 * and goes on the leaves, and a little golden dust drifts through the light.
 *
 * It is one small drawing on the graphics chip, thirty times a second, and only
 * while the branch is on screen. Where that is not possible the plain picture stays.
 */

/** The shade on the paper (left half) and the far, blurred branch (right half). */
const BEHIND = '/images/branch/bough-behind.webp'

const VERTEX = `
attribute vec2 corner;
varying vec2 at;
void main() {
  at = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`

const FRAGMENT = `
precision highp float;
varying vec2 at;
uniform sampler2D branch;
uniform sampler2D behind;
uniform float time;
uniform float wind;

const vec2 SHAPE = vec2(1220.0 / 1500.0, 1.0);
const vec3 SUNLIT = vec3(1.0, 0.965, 0.87);
const vec3 LAMP = vec3(0.965, 0.776, 0.404); // --color-lamp

float speck(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float cloud(vec2 p) {
  vec2 cell = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(speck(cell), speck(cell + vec2(1.0, 0.0)), f.x),
             mix(speck(cell + vec2(0.0, 1.0)), speck(cell + 1.0), f.x), f.y);
}

/** How far the air has carried the point of the branch that is seen at this spot. */
vec2 carried(vec2 spot, float now) {
  vec2 arm = spot - vec2(SHAPE.x, 0.0);
  float reach = length(arm);
  float gust = 0.75 + 0.35 * sin(now * 0.19) * sin(now * 0.083 + 2.0) + abs(wind) * 1.5;
  float turn = reach * (0.012 * sin(now * 0.62) + 0.007 * sin(now * 0.27 + 1.3) - 0.032 * wind);
  float loose = smoothstep(0.10, 0.85, reach) * gust;
  vec2 twigs = loose * vec2(
    0.0055 * sin(now * 1.05 + spot.x * 8.0 + spot.y * 5.7),
    0.0030 * sin(now * 1.35 - spot.x * 6.9 + spot.y * 9.1)
  );
  vec2 leaves = loose * 0.0019 * vec2(
    sin(now * 2.7 + spot.x * 41.0 + 1.3 * sin(spot.y * 47.0 + now * 1.5)),
    0.8 * cos(now * 2.3 + spot.y * 45.0 + 1.3 * sin(spot.x * 38.0 - now * 1.2))
  );
  return turn * vec2(-arm.y, arm.x) + twigs + leaves;
}

/** One half of the picture of what lies behind. */
vec4 half_(vec2 spot, float side) {
  vec2 p = clamp(spot / SHAPE, 0.002, 0.998);
  return texture2D(behind, vec2((p.x + side) * 0.5, p.y));
}

void lay(inout vec4 under, vec4 top) { under = top + under * (1.0 - top.a); }

void main() {
  vec2 spot = at * SHAPE;

  // Low sun falls across the paper in broad, faint bands, from the top right.
  float across = dot(spot, vec2(0.80, 0.60));
  float bands = smoothstep(0.34, 0.78, cloud(vec2(across * 5.2 + time * 0.011, time * 0.021 + 3.0)));
  float room = smoothstep(0.0, 0.34, at.x) * smoothstep(1.0, 0.56, at.y);
  float sun = bands * room;
  // Light only adds to the paper, so it covers nothing.
  vec4 seen = vec4(vec3(0.050, 0.044, 0.026) * sun, 0.0);

  // The shade is cast by the leaves up and to the right of it, a little enlarged.
  vec2 caster = spot + vec2(0.071, -0.094);
  lay(seen, half_(spot + 1.2 * carried(caster, time), 0.0));
  lay(seen, half_(spot + 0.55 * carried(spot, time * 0.83 + 40.0), 1.0));

  vec4 leaf = texture2D(branch, (spot + carried(spot, time)) / SHAPE);
  // The sun finds some leaves and leaves others, and catches a trembling one for a moment.
  float found = cloud(spot * 5.0 + vec2(time * 0.09, -time * 0.06));
  float catches = smoothstep(0.80, 1.0, cloud(spot * 26.0 + vec2(time * 0.55, time * 0.4)));
  float bright = dot(leaf.rgb, vec3(0.3, 0.59, 0.11));
  leaf.rgb *= 0.97 + 0.19 * found + 0.38 * catches * bright;
  leaf.rgb = min(leaf.rgb, leaf.a);
  lay(seen, leaf);

  for (float i = 0.0; i < 14.0; i++) {
    float own = speck(vec2(i, 3.0)), pace = 0.006 + 0.007 * speck(vec2(i, 9.0));
    vec2 mote = vec2(
      fract(speck(vec2(i, 1.0)) - time * pace * 0.6 - 0.02 * wind),
      fract(own + time * pace * (own < 0.4 ? -0.5 : 0.8))
    );
    vec2 drift = 0.016 * vec2(sin(time * 0.31 + i * 2.1), cos(time * 0.23 + i * 1.7));
    float size = 0.0015 + 0.0019 * speck(vec2(i, 5.0));
    float away = length((mote - at) * SHAPE + drift);
    if (away > size * 5.0) continue;
    vec2 ends = smoothstep(0.0, 0.14, mote) * smoothstep(1.0, 0.80, mote);
    float glow = smoothstep(size, size * 0.4, away) + 0.22 * smoothstep(size * 5.0, 0.0, away);
    glow *= ends.x * ends.y * (0.35 + 0.65 * smoothstep(-0.5, 0.9, sin(time * 0.5 + i * 4.0)));
    lay(seen, vec4(mix(LAMP, SUNLIT, 0.12), 1.0) * min(glow, 1.0) * 0.85);
  }

  // A grain too fine to see, or the softest light would fall in steps.
  vec2 grain = gl_FragCoord.xy + fract(time) * 7.0;
  vec3 dust = vec3(speck(grain), speck(grain + 17.0), speck(grain + 43.0)) - 0.5;
  seen.rgb += dust / 255.0 * step(0.0004, seen.r);
  gl_FragColor = seen;
}`

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

export function moveInWind(
  picture: HTMLImageElement,
  canvas: HTMLCanvasElement,
  { wind, moving }: { wind: () => number; moving: () => boolean }
) {
  const still = [...(canvas.parentElement?.children ?? [])].filter(
    (part): part is HTMLElement => part instanceof HTMLElement && part !== canvas
  )
  const behind = new window.Image()
  let frame = 0
  let stopped = false
  let shown = false
  /** Pictures the graphics chip does not have yet. Until it has both, the still ones stay. */
  const waiting = new Map<number, HTMLImageElement>()

  /** One of the two is seen: the moving branch, or the picture of it. */
  function show(isMoving: boolean) {
    if (shown === isMoving) return
    shown = isMoving
    canvas.style.opacity = isMoving ? '1' : '0'
    for (const part of still) part.style.opacity = isMoving ? '0' : ''
  }

  async function start() {
    if (stopped) return
    waiting.set(0, picture)
    if (frame) return
    try {
      behind.src ||= BEHIND
      await Promise.all([behind.decode(), picture.decode()])
    } catch {
      return
    }
    if (stopped || frame) return
    waiting.set(1, behind)
    const gl = canvas.getContext('webgl', { antialias: false, depth: false, powerPreference: 'low-power' })
    const program = gl && compile(gl)
    if (!gl || !program) return

    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
    const corner = gl.getAttribLocation(program, 'corner')
    gl.enableVertexAttribArray(corner)
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)

    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    for (const [unit, name] of ['branch', 'behind'].entries()) {
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.uniform1i(gl.getUniformLocation(program, name), unit)
    }
    const given = new Set<number>()

    /** Safari can refuse a picture it has not unpacked, and would then draw a black box. */
    function handOver(gl: WebGLRenderingContext) {
      while (gl.getError() !== gl.NO_ERROR && !gl.isContextLost());
      for (const [unit, source] of waiting) {
        gl.activeTexture(gl.TEXTURE0 + unit)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source)
        if (gl.getError() !== gl.NO_ERROR) continue
        waiting.delete(unit)
        given.add(unit)
      }
      return given.size === 2
    }

    const time = gl.getUniformLocation(program, 'time')
    const windNow = gl.getUniformLocation(program, 'wind')

    let last = 0
    let clock = 0
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      if (!moving() || now - last < 30) return
      clock += Math.min(now - last, 100) / 1000
      last = now

      const sharpness = Math.min(window.devicePixelRatio, 2)
      const width = Math.round(canvas.clientWidth * sharpness)
      const height = Math.round(canvas.clientHeight * sharpness)
      if (!width || gl.isContextLost()) return show(false)
      if (waiting.size && !handOver(gl)) return show(false)
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
      gl.uniform1f(time, clock)
      gl.uniform1f(windNow, wind())
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      show(true)
    }
    frame = requestAnimationFrame(draw)
  }

  if (picture.complete && picture.naturalWidth) start()
  // Also when the window grows and the browser fetches a sharper copy.
  picture.addEventListener('load', start)

  return () => {
    stopped = true
    cancelAnimationFrame(frame)
    picture.removeEventListener('load', start)
    show(false)
  }
}
