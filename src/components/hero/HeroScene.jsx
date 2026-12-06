import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/*
 * The "product stack": four glass layers — interface, logic, data and
 * infrastructure — with data pulses travelling between them. It reads as
 * digital product engineering without resorting to a laptop mockup.
 */

const ACCENT = new THREE.Color('#9a62fb') // brand violet, a shade deeper so it reads on ivory
const COOL = new THREE.Color('#ac7cfc')
const LAYERS = 4
const SLAB = { w: 2.7, h: 0.11, d: 1.9 }

/** Shared geometries/materials, created once per canvas and disposed on unmount. */
function useStackResources() {
  const res = useMemo(() => {
    const slab = new RoundedBoxGeometry(SLAB.w, SLAB.h, SLAB.d, 4, 0.08)
    const box = new THREE.BoxGeometry(SLAB.w, SLAB.h, SLAB.d)
    const edges = new THREE.EdgesGeometry(box)
    box.dispose()
    const block = new RoundedBoxGeometry(1, 1, 1, 2, 0.12)
    const pulse = new THREE.SphereGeometry(0.035, 12, 12)

    const glass = new THREE.MeshPhysicalMaterial({
      color: '#fbf6f4',
      metalness: 0.2,
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.15,
      transparent: true,
      opacity: 0.62,
      envMapIntensity: 1.1,
    })
    const glassTop = glass.clone()
    glassTop.color = new THREE.Color('#f1e6f3')

    const edge = new THREE.LineBasicMaterial({ color: '#0c0820', transparent: true, opacity: 0.16 })
    const edgeAccent = new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.9 })
    const blockMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.4, metalness: 0.1 })
    const blockAccent = new THREE.MeshStandardMaterial({
      color: ACCENT,
      emissive: ACCENT,
      emissiveIntensity: 0.28,
      roughness: 0.35,
    })
    const blockCool = new THREE.MeshStandardMaterial({ color: COOL, roughness: 0.35, metalness: 0.2 })
    const pulseMat = new THREE.MeshBasicMaterial({ color: ACCENT })

    return { slab, edges, block, pulse, glass, glassTop, edge, edgeAccent, blockMat, blockAccent, blockCool, pulseMat }
  }, [])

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

function Layer({ index, res, spreadRef }) {
  const ref = useRef(null)
  const base = (LAYERS - 1) / 2 - index

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    const spread = spreadRef.current
    ref.current.position.y = base * spread + Math.sin(t * 0.8 + index * 0.9) * 0.035
    ref.current.rotation.y = Math.sin(t * 0.3 + index) * 0.03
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
function Orbit({ count }) {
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
    () => new THREE.PointsMaterial({ color: '#6c2bd9', size: 0.018, transparent: true, opacity: 0.4, sizeAttenuation: true }),
    [],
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

function Stack({ pointer, compact }) {
  const group = useRef(null)
  const spreadRef = useRef(0.55)
  const res = useStackResources()
  const { size } = useThree()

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
        <Layer key={i} index={i} res={res} spreadRef={spreadRef} />
      ))}
      <Pulses res={res} spreadRef={spreadRef} count={compact ? 6 : 12} />
      <Orbit count={compact ? 260 : 520} />
    </group>
  )
}

export default function HeroScene({ pointer, frameloop = 'always', compact = false, onReady }) {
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
      <pointLight position={[-2.5, -2, 2]} intensity={14} color={ACCENT} distance={9} />
      <pointLight position={[3, 1.5, -2]} intensity={10} color={COOL} distance={9} />
      <Stack pointer={pointer} compact={compact} />
    </Canvas>
  )
}
