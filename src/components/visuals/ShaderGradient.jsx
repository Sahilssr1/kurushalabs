import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { usePageVisible, usePrefersReducedMotion } from '../../hooks/useMedia'
import './ShaderGradient.css'

const START_T = 40 // begin mid-flow rather than at a symmetric frame
const FRAME_MS = 1000 / 30 - 2
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`

// Domain-warped value noise. Every colour stays at or above #9452ff in
// luminance so ink text on top keeps at least 4.5:1 contrast.
const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
// #9d5cff (--accent), #9452ff, #c2a6ff (Lavender), #ac84ff
const vec3 C1 = vec3(0.616, 0.361, 1.0);
const vec3 C2 = vec3(0.580, 0.322, 1.0);
const vec3 C3 = vec3(0.761, 0.651, 1.0);
const vec3 C4 = vec3(0.675, 0.518, 1.0);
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
  vec3 col = mix(C1, C2, smoothstep(0.25, 0.85, f));
  col = mix(col, C3, smoothstep(0.45, 1.05, length(q)) * 0.85);
  col = mix(col, C4, smoothstep(0.3, 0.9, r.x) * 0.45);
  gl_FragColor = vec4(col, 1.0);
}`

/**
 * A slow, living violet gradient (raw WebGL, ~1 KB). Rendered at half
 * resolution, paused off-screen and in hidden tabs, and drawn once for
 * reduced-motion users. Falls back to the element's CSS background.
 */
export default function ShaderGradient({ className = '' }) {
  const ref = useRef(null)
  const draw = useRef(null)
  const time = useRef(START_T) // shader time survives pauses, so resuming doesn't jump
  const [ready, setReady] = useState(false)
  const reduced = usePrefersReducedMotion()
  const inView = useInView(ref)
  const pageVisible = usePageVisible()

  // Compile once; dispose GPU resources on unmount.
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
    const dispose = () => {
      draw.current = null
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return dispose
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uTime = gl.getUniformLocation(prog, 'u_time')

    let lastT = time.current
    const render = (t) => {
      lastT = t
      gl.uniform1f(uTime, t)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    // Size the buffer only when the element resizes (reading layout every frame forces reflow).
    const ro = new ResizeObserver(() => {
      const w = Math.max(1, Math.round(canvas.clientWidth * 0.5))
      const h = Math.max(1, Math.round(canvas.clientHeight * 0.5))
      if (canvas.width === w && canvas.height === h) return
      canvas.width = w
      canvas.height = h
      gl.viewport(0, 0, w, h)
      gl.uniform2f(uRes, w, h)
      render(lastT) // resizing clears the canvas
    })
    ro.observe(canvas)
    draw.current = render
    setReady(true)
    return () => {
      ro.disconnect()
      gl.deleteBuffer(buf)
      dispose()
    }
  }, [])

  // Animate (capped at ~30 fps; the motion is slow) while on screen in a visible
  // tab. Reduced motion gets one still frame.
  useEffect(() => {
    if (!ready) return undefined
    if (reduced) {
      draw.current?.(time.current)
      return undefined
    }
    if (!inView || !pageVisible) return undefined
    let raf = 0
    let last = performance.now()
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (now - last < FRAME_MS) return
      time.current += Math.min(now - last, 100) / 1000
      last = now
      draw.current?.(time.current)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [ready, reduced, inView, pageVisible])

  return <canvas ref={ref} className={`shader ${ready ? 'is-ready' : ''} ${className}`} aria-hidden="true" />
}
