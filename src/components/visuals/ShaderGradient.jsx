import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/useMedia'

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`

// Domain-warped value noise. Every colour stays at or above #8b5cff in
// luminance so ink text on top keeps at least 4.5:1 contrast.
const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_c1, u_c2, u_c3, u_c4;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = uv * vec2(u_res.x / u_res.y, 1.0) * 1.7;
  float t = u_time * 0.055;
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 2.2 * q + vec2(1.7, 9.2) + t * 1.4), fbm(p + 2.2 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p + 2.6 * r);
  vec3 col = mix(u_c1, u_c2, smoothstep(0.25, 0.85, f));
  col = mix(col, u_c3, smoothstep(0.45, 1.05, length(q)) * 0.85);
  col = mix(col, u_c4, smoothstep(0.3, 0.9, r.x) * 0.45);
  gl_FragColor = vec4(col, 1.0);
}`

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)

/**
 * A slow, living violet gradient (raw WebGL, ~1 KB). Rendered at half
 * resolution, paused off-screen and in hidden tabs, and drawn once for
 * reduced-motion users. Falls back to the element's CSS background.
 */
export default function ShaderGradient({
  colors = ['#9566ff', '#8b5cff', '#c2a6ff', '#a47cff'],
  className = '',
}) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return undefined

    const compile = (type, src) => {
      const s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()
    const vs = compile(gl.VERTEX_SHADER, VERT)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG)
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uTime = gl.getUniformLocation(prog, 'u_time')
    ;['u_c1', 'u_c2', 'u_c3', 'u_c4'].forEach((u, i) => gl.uniform3fv(gl.getUniformLocation(prog, u), hex(colors[i])))

    const resize = () => {
      const scale = 0.5
      const w = Math.max(1, Math.round(canvas.clientWidth * scale))
      const h = Math.max(1, Math.round(canvas.clientHeight * scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
        gl.uniform2f(uRes, w, h)
      }
    }
    const draw = (t) => {
      resize()
      gl.uniform1f(uTime, t)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    let raf = 0
    let visible = false
    const start = performance.now() - 40000 // begin mid-flow rather than at a symmetric frame
    const loop = (now) => {
      draw((now - start) / 1000)
      raf = requestAnimationFrame(loop)
    }
    const run = () => {
      cancelAnimationFrame(raf)
      if (reduced) {
        draw(40)
        return
      }
      if (visible && !document.hidden) raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      run()
    })
    io.observe(canvas)
    const ro = new ResizeObserver(() => reduced && draw(40))
    ro.observe(canvas)
    document.addEventListener('visibilitychange', run)
    canvas.classList.add('is-ready')

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', run)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
    // colors is a constant default; re-running on identity changes is unnecessary
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  return <canvas ref={ref} className={`shader ${className}`} aria-hidden="true" />
}
