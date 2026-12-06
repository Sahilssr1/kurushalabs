import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { heroStack } from '../../content/company'

/*
 * The "product stack": four glass layers — interface, logic, data and
 * infrastructure — with data pulses travelling between them. It reads as
 * digital product engineering without resorting to a laptop mockup. Each
 * layer carries labels for the technologies used at that level.
 */

/* Scene colours per theme: the two brand colours with their roles swapped. */
const THEMES = {
  light: {
    accent: '#9a62fb', // brand violet, a shade deeper so it reads on ivory
    cool: '#ac7cfc',
    glass: '#fbf6f4',
    glassTop: '#f1e6f3',
    edge: '#0c0820',
    edgeOpacity: 0.16,
    block: '#ffffff',
    points: '#6c2bd9',
    pointsOpacity: 0.4,
    chipBg: 'rgba(255, 255, 255, 0.94)',
    chipEdge: 'rgba(108, 43, 217, 0.35)',
    chipText: '#0c0820',
    chipDot: '#6c2bd9',
  },
  dark: {
    accent: '#ac7cfc',
    cool: '#c4a3ff',
    glass: '#1d1438',
    glassTop: '#271b4c',
    edge: '#f4ece8',
    edgeOpacity: 0.18,
    block: '#e9e2f0',
    points: '#ac7cfc',
    pointsOpacity: 0.5,
    chipBg: 'rgba(25, 17, 50, 0.94)',
    chipEdge: 'rgba(172, 124, 252, 0.5)',
    chipText: '#f4ece8',
    chipDot: '#ac7cfc',
  },
}
const LAYERS = 4
const SLAB = { w: 2.7, h: 0.11, d: 1.9 }

/** Shared geometries/materials, created once per canvas and disposed on unmount. */
function useStackResources(theme) {
  const res = useMemo(() => {
    const ACCENT = new THREE.Color(theme.accent)
    const slab = new RoundedBoxGeometry(SLAB.w, SLAB.h, SLAB.d, 4, 0.08)
    const box = new THREE.BoxGeometry(SLAB.w, SLAB.h, SLAB.d)
    const edges = new THREE.EdgesGeometry(box)
    box.dispose()
    const block = new RoundedBoxGeometry(1, 1, 1, 2, 0.12)
    const pulse = new THREE.SphereGeometry(0.035, 12, 12)

    const glass = new THREE.MeshPhysicalMaterial({
      color: theme.glass,
      metalness: 0.2,
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.15,
      transparent: true,
      opacity: 0.62,
      envMapIntensity: 1.1,
    })
    const glassTop = glass.clone()
    glassTop.color = new THREE.Color(theme.glassTop)

    const edge = new THREE.LineBasicMaterial({ color: theme.edge, transparent: true, opacity: theme.edgeOpacity })
    const edgeAccent = new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.9 })
    const blockMat = new THREE.MeshStandardMaterial({ color: theme.block, roughness: 0.4, metalness: 0.1 })
    const blockAccent = new THREE.MeshStandardMaterial({
      color: ACCENT,
      emissive: ACCENT,
      emissiveIntensity: 0.28,
      roughness: 0.35,
    })
    const blockCool = new THREE.MeshStandardMaterial({ color: theme.cool, roughness: 0.35, metalness: 0.2 })
    const pulseMat = new THREE.MeshBasicMaterial({ color: ACCENT })

    return { slab, edges, block, pulse, glass, glassTop, edge, edgeAccent, blockMat, blockAccent, blockCool, pulseMat }
  }, [theme])

  useEffect(
    () => () => {
      Object.values(res).forEach((r) => r.dispose?.())
    },
    [res],
  )
  return res
}

/* Interface-like blocks laid out on top of each layer. Units are slab-local. */
const LAYER_BLOCKS = [
  // 0 — interface: header bar, cards, a button
  [
    { p: [-0.55, 0, -0.62], s: [1.35, 0.05, 0.22], m: 'blockMat' },
    { p: [-0.75, 0, -0.05], s: [0.85, 0.08, 0.62], m: 'blockMat' },
    { p: [0.45, 0, -0.05], s: [1.2, 0.08, 0.62], m: 'blockCool' },
    { p: [0.85, 0, 0.6], s: [0.55, 0.12, 0.2], m: 'blockAccent' },
  ],
  // 1 — logic: service modules
  [
    { p: [-0.8, 0, -0.35], s: [0.6, 0.18, 0.6], m: 'blockMat' },
    { p: [0, 0, -0.35], s: [0.6, 0.26, 0.6], m: 'blockAccent' },
    { p: [0.8, 0, -0.35], s: [0.6, 0.14, 0.6], m: 'blockMat' },
    { p: [-0.4, 0, 0.45], s: [1.3, 0.1, 0.35], m: 'blockCool' },
  ],
  // 2 — data: columns of varying heights
  [
    { p: [-0.9, 0, 0.3], s: [0.22, 0.18, 0.22], m: 'blockMat' },
    { p: [-0.55, 0, 0.3], s: [0.22, 0.3, 0.22], m: 'blockMat' },
    { p: [-0.2, 0, 0.3], s: [0.22, 0.22, 0.22], m: 'blockCool' },
    { p: [0.15, 0, 0.3], s: [0.22, 0.4, 0.22], m: 'blockAccent' },
    { p: [0.7, 0, -0.35], s: [0.8, 0.08, 0.5], m: 'blockMat' },
  ],
  // 3 — infrastructure: rack units
  [
    { p: [-0.6, 0, 0], s: [0.9, 0.12, 1.2], m: 'blockMat' },
    { p: [0.55, 0, 0], s: [0.9, 0.12, 1.2], m: 'blockCool' },
  ],
]

const _world = new THREE.Vector3()
const _ndc = new THREE.Vector3()

function Layer({ index, res, spreadRef, tags, tagHeight, avoidText }) {
  const ref = useRef(null)
  const tagRefs = useRef([])
  const base = (LAYERS - 1) / 2 - index

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    const spread = spreadRef.current
    ref.current.position.y = base * spread + Math.sin(t * 0.8 + index * 0.9) * 0.035
    ref.current.rotation.y = Math.sin(t * 0.3 + index) * 0.03
    // Labels on the far side of the stack fade back. On desktop the canvas
    // sits behind the headline (left) and the buttons (bottom), so labels
    // drifting into those zones fade out instead of cluttering the text.
    tagRefs.current.forEach((sprite) => {
      if (!sprite) return
      sprite.getWorldPosition(_world)
      let opacity = THREE.MathUtils.clamp(0.6 + _world.z * 0.45, 0.25, 1)
      if (avoidText) {
        _ndc.copy(_world).project(state.camera)
        opacity *= THREE.MathUtils.smoothstep(_ndc.x, -0.5, -0.25) * THREE.MathUtils.smoothstep(_ndc.y, -0.62, -0.46)
      }
      sprite.material.opacity = opacity
    })
  })

  return (
    <group ref={ref}>
      <mesh geometry={res.slab} material={index === 0 ? res.glassTop : res.glass} />
      <lineSegments geometry={res.edges} material={index === 0 ? res.edgeAccent : res.edge} />
      {LAYER_BLOCKS[index].map((b, i) => (
        <mesh
          key={i}
          geometry={res.block}
          material={res[b.m]}
          position={[b.p[0], SLAB.h / 2 + b.s[1] / 2, b.p[2]]}
          scale={b.s}
        />
      ))}
      {tags.map((tag, i) => (
        <sprite
          key={tag.name}
          ref={(el) => (tagRefs.current[i] = el)}
          position={[
            // Across the right two-thirds of the front edge, clear of the headline
            -SLAB.w * 0.22 + (tags.length > 1 ? (i * SLAB.w * 0.62) / (tags.length - 1) : SLAB.w * 0.1),
            SLAB.h / 2 + tagHeight * 0.75,
            SLAB.d / 2 + 0.04,
          ]}
          scale={[tagHeight * tag.aspect, tagHeight, 1]}
          renderOrder={2}
        >
          <spriteMaterial map={tag.texture} transparent depthWrite={false} toneMapped={false} />
        </sprite>
      ))}
    </group>
  )
}

/** Small spheres that travel between layers along fixed columns. */
function Pulses({ res, spreadRef, count }) {
  const refs = useRef([])
  const lanes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: ((i * 0.618) % 1) * 2.2 - 1.1,
        z: ((i * 0.382 + 0.2) % 1) * 1.4 - 0.7,
        speed: 0.18 + ((i * 0.27) % 1) * 0.22,
        offset: (i * 0.37) % 1,
      })),
    [count],
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const top = ((LAYERS - 1) / 2) * spreadRef.current
    lanes.forEach((lane, i) => {
      const m = refs.current[i]
      if (!m) return
      const k = (t * lane.speed + lane.offset) % 1
      m.position.set(lane.x, top - k * top * 2, lane.z)
      const s = Math.sin(k * Math.PI)
      m.scale.setScalar(0.4 + s * 0.9)
    })
  })

  return lanes.map((_, i) => (
    <mesh key={i} ref={(el) => (refs.current[i] = el)} geometry={res.pulse} material={res.pulseMat} />
  ))
}

/** A thin ring of points orbiting the stack. */
function Orbit({ count, theme }) {
  const ref = useRef(null)
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      const r = 2.55 + Math.sin(i * 12.9898) * 0.18
      pos[i * 3] = Math.cos(a) * r
      pos[i * 3 + 1] = Math.sin(i * 78.233) * 0.12
      pos[i * 3 + 2] = Math.sin(a) * r
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [count])
  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: theme.points,
        size: 0.018,
        transparent: true,
        opacity: theme.pointsOpacity,
        sizeAttenuation: true,
      }),
    [theme],
  )
  useEffect(() => () => {
    geometry.dispose()
    material.dispose()
  }, [geometry, material])

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.08
  })

  return (
    <group rotation={[0.32, 0, -0.12]}>
      <points ref={ref} geometry={geometry} material={material} />
    </group>
  )
}

const LABEL_FONT = '500 44px Geist, ui-sans-serif, system-ui, sans-serif'

/** Draws one pill-shaped label to a canvas texture (2x for sharpness). */
function drawLabel(name, theme) {
  const h = 88
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  ctx.font = LABEL_FONT
  const w = Math.ceil(ctx.measureText(name).width) + 104
  canvas.width = w
  canvas.height = h
  ctx.font = LABEL_FONT
  ctx.beginPath()
  ctx.roundRect(2, 2, w - 4, h - 4, (h - 4) / 2)
  ctx.fillStyle = theme.chipBg
  ctx.fill()
  ctx.lineWidth = 3
  ctx.strokeStyle = theme.chipEdge
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(40, h / 2, 8, 0, Math.PI * 2)
  ctx.fillStyle = theme.chipDot
  ctx.fill()
  ctx.fillStyle = theme.chipText
  ctx.textBaseline = 'middle'
  ctx.fillText(name, 64, h / 2 + 2)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return { name, texture, aspect: w / h }
}

/** Builds the label textures once the web font is ready, and disposes them. */
function useLabelTextures(names, theme) {
  const [labels, setLabels] = useState(null)
  useEffect(() => {
    let alive = true
    let made = []
    document.fonts
      .load(LABEL_FONT)
      .catch(() => {})
      .then(() => {
        if (!alive) return
        made = names.map((name) => drawLabel(name, theme))
        setLabels(made)
      })
    return () => {
      alive = false
      made.forEach((l) => l.texture.dispose())
    }
  }, [names, theme])
  return labels
}

function Environment() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const env = pmrem.fromScene(room, 0.04).texture
    // oxlint-disable-next-line react/immutability -- three.js scene graph is mutable by design
    scene.environment = env
    return () => {
      scene.environment = null
      env.dispose()
      pmrem.dispose()
      room.traverse((o) => {
        o.geometry?.dispose()
        o.material?.dispose?.()
      })
    }
  }, [gl, scene])
  return null
}

function Stack({ pointer, compact, theme }) {
  const group = useRef(null)
  const spreadRef = useRef(0.55)
  const res = useStackResources(theme)
  const { size } = useThree()
  const names = useMemo(() => heroStack.flat(), [])
  const labels = useLabelTextures(names, theme)
  // Phones get two labels per layer, drawn larger
  const perLayer = compact ? 2 : 3
  const tagHeight = compact ? 0.24 : 0.17
  const tagsFor = (i) =>
    labels ? heroStack[i].slice(0, perLayer).map((name) => labels.find((l) => l.name === name)) : []

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    // Scroll progress through the hero: 0 at top, 1 one viewport down.
    const progress = Math.min(window.scrollY / Math.max(size.height, 1), 1)
    const intro = Math.min(state.clock.elapsedTime / 2.2, 1)
    const ease = 1 - Math.pow(1 - intro, 3)
    const target = 0.12 + ease * 0.46 + progress * 0.55
    spreadRef.current = THREE.MathUtils.damp(spreadRef.current, target, 4, dt)

    const px = pointer.current.x
    const py = pointer.current.y
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.5 + py * 0.12 + progress * 0.25, 3, dt)
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.7 + px * 0.35 + state.clock.elapsedTime * 0.04, 3, dt)
    g.position.y = THREE.MathUtils.damp(g.position.y, (compact ? 0.1 : 0) - progress * 0.6, 4, dt)
  })

  return (
    <group ref={group} scale={compact ? 0.82 : 1}>
      {Array.from({ length: LAYERS }, (_, i) => (
        <Layer key={i} index={i} res={res} spreadRef={spreadRef} tags={tagsFor(i)} tagHeight={tagHeight} avoidText={!compact} />
      ))}
      <Pulses res={res} spreadRef={spreadRef} count={compact ? 6 : 12} />
      <Orbit count={compact ? 260 : 520} theme={theme} />
    </group>
  )
}

export default function HeroScene({ pointer, frameloop = 'always', compact = false, dark = false, onReady }) {
  const theme = dark ? THEMES.dark : THEMES.light
  return (
    <Canvas
      className="hero-scene__canvas"
      frameloop={frameloop}
      dpr={[1, compact ? 1.5 : 1.75]}
      camera={{ position: [0, 0.4, 7.2], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
        onReady?.()
      }}
      aria-hidden="true"
    >
      <Environment />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={1.4} />
      <pointLight position={[-2.5, -2, 2]} intensity={14} color={theme.accent} distance={9} />
      <pointLight position={[3, 1.5, -2]} intensity={10} color={theme.cool} distance={9} />
      <Stack pointer={pointer} compact={compact} theme={theme} />
    </Canvas>
  )
}
