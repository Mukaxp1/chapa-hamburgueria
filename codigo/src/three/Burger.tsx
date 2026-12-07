import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { fx, useStore, type Build } from './store'

/* ---------------- geometry, built once ---------------- */

const TAU = Math.PI * 2
const lathe = (pts: [number, number][], seg = 72) =>
  new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg)

const BUN_TOP_PROFILE: [number, number][] = [
  [0, 0], [1.9, 0], [2.06, 0.08], [2.12, 0.28], [2.05, 0.55], [1.86, 0.88], [1.5, 1.18], [1.0, 1.4], [0.5, 1.5], [0, 1.53],
]

function build() {
  const bunTop = lathe(BUN_TOP_PROFILE)
  const bunBottom = lathe([[0, 0], [1.82, 0], [2.0, 0.1], [2.06, 0.32], [2.02, 0.56], [1.95, 0.7], [0, 0.7]])
  const crumb = new THREE.CircleGeometry(1.94, 64).rotateX(-Math.PI / 2)

  const patty = new THREE.CylinderGeometry(1.98, 1.98, 0.5, 72, 6)
  {
    const p = patty.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
      const a = Math.atan2(z, x)
      const r = Math.hypot(x, z)
      const k = 1 + 0.035 * Math.sin(a * 7 + y * 9) + 0.02 * Math.sin(a * 17 + 1.3)
      const top = Math.abs(y) > 0.24 ? 0.03 * Math.sin(x * 5.1) * Math.cos(z * 4.3) : 0
      p.setXYZ(i, x * (r > 0.01 ? k : 1), y + top, z * (r > 0.01 ? k : 1))
    }
    patty.computeVertexNormals()
    patty.translate(0, 0.25, 0)
  }

  const cheese = new THREE.PlaneGeometry(3.7, 3.7, 36, 36).rotateX(-Math.PI / 2)
  {
    const p = cheese.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i)
      const d = Math.max(0, Math.hypot(x, z) - 1.85)
      p.setY(i, Math.max(-0.3, -1.4 * d * d - 0.2 * d))
    }
    cheese.computeVertexNormals()
    cheese.translate(0, 0.03, 0)
  }

  const lettuce = new THREE.RingGeometry(0.01, 2.4, 180, 10).rotateX(-Math.PI / 2)
  {
    const p = lettuce.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i)
      const a = Math.atan2(z, x), r = Math.hypot(x, z), t = r / 2.4
      const wob = 1 + 0.06 * Math.sin(a * 9) * t
      p.setXYZ(i, x * wob, Math.sin(a * 13 + r * 2.5) * 0.14 * t * t + Math.cos(a * 29) * 0.05 * t * t * t, z * wob)
    }
    lettuce.computeVertexNormals()
    lettuce.translate(0, 0.07, 0)
  }

  const tomato = new THREE.CylinderGeometry(1.3, 1.3, 0.18, 48).translate(0, 0.09, 0)
  const tomatoFace = new THREE.CircleGeometry(1.18, 48).rotateX(-Math.PI / 2).translate(0, 0.182, 0)
  const ring = (r: number) => new THREE.TorusGeometry(r, 0.07, 10, 64).rotateX(Math.PI / 2).translate(0, 0.07, 0)
  const pickle = new THREE.CylinderGeometry(0.45, 0.45, 0.07, 28).translate(0, 0.035, 0)

  const bacon = new THREE.PlaneGeometry(3.9, 0.7, 60, 2).rotateX(-Math.PI / 2)
  {
    const p = bacon.attributes.position
    for (let i = 0; i < p.count; i++) p.setY(i, Math.sin(p.getX(i) * 2.6) * 0.12 + 0.12)
    bacon.computeVertexNormals()
  }

  const eggWhite = new THREE.RingGeometry(0.01, 1.85, 90, 4).rotateX(-Math.PI / 2)
  {
    const p = eggWhite.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), t = Math.hypot(x, z) / 1.85
      const k = 1 + 0.1 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 7)
      p.setXYZ(i, x * k, 0.06 * (1 - t * t), z * k)
    }
    eggWhite.computeVertexNormals()
  }
  const yolk = new THREE.SphereGeometry(0.62, 32, 16, 0, TAU, 0, Math.PI / 2).scale(1, 0.55, 1)
  const seed = new THREE.SphereGeometry(0.07, 8, 6).scale(1.7, 0.55, 0.9)

  return { bunTop, bunBottom, crumb, patty, cheese, lettuce, tomato, tomatoFace, ring, pickle, bacon, eggWhite, yolk, seed }
}

function baconTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64
  const x = c.getContext('2d')!
  const stripes = ['#8e2c1c', '#e8a08a', '#a3392a', '#f2c2b0', '#7e2416', '#d77d66', '#962f20']
  const h = 64 / stripes.length
  stripes.forEach((s, i) => { x.fillStyle = s; x.fillRect(0, i * h, 256, h + 1) })
  for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(60,15,5,.25)'; x.fillRect(Math.random() * 256, Math.random() * 64, 6, 2) }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  return t
}

/* ---------------- layers ---------------- */

type LayerKind = 'bunBottom' | 'patty' | 'cheese' | 'bacon' | 'egg' | 'onion' | 'pickles' | 'tomato' | 'lettuce' | 'bunTop'
const HEIGHT: Record<LayerKind, number> = {
  bunBottom: 0.7, patty: 0.5, cheese: 0.05, bacon: 0.2, egg: 0.24, onion: 0.14, pickles: 0.07, tomato: 0.19, lettuce: 0.16, bunTop: 1.5,
}

function stackFor(b: Build) {
  const list: { key: string; kind: LayerKind; i: number }[] = [{ key: 'bunBottom', kind: 'bunBottom', i: 0 }]
  for (let n = 0; n < b.patty; n++) {
    list.push({ key: 'patty' + n, kind: 'patty', i: n })
    if (b.cheese) list.push({ key: 'cheese' + n, kind: 'cheese', i: n })
  }
  const rest: LayerKind[] = ['bacon', 'egg', 'onion', 'pickles', 'tomato', 'lettuce']
  for (const k of rest) if (b[k as keyof Build]) list.push({ key: k, kind: k, i: 0 })
  list.push({ key: 'bunTop', kind: 'bunTop', i: 0 })
  return list
}

type G = ReturnType<typeof build>
type M = ReturnType<typeof useMats>

function useMats() {
  return useMemo(() => ({
    bun: new THREE.MeshPhysicalMaterial({ color: '#c26a1e', roughness: 0.42, clearcoat: 0.7, clearcoatRoughness: 0.32, sheen: 0.4, sheenColor: new THREE.Color('#ffcf8a') }),
    bunSide: new THREE.MeshStandardMaterial({ color: '#d79a4f', roughness: 0.75 }),
    crumb: new THREE.MeshStandardMaterial({ color: '#efd29b', roughness: 0.95 }),
    patty: new THREE.MeshStandardMaterial({ color: '#7a4526', roughness: 0.85 }),
    cheese: new THREE.MeshPhysicalMaterial({ color: '#f5a216', roughness: 0.32, clearcoat: 0.4, side: THREE.DoubleSide }),
    lettuce: new THREE.MeshStandardMaterial({ color: '#6fb53c', roughness: 0.55, side: THREE.DoubleSide }),
    tomato: new THREE.MeshPhysicalMaterial({ color: '#d0331f', roughness: 0.28, clearcoat: 0.6 }),
    tomatoFace: new THREE.MeshStandardMaterial({ color: '#e85b42', roughness: 0.4 }),
    onion: new THREE.MeshPhysicalMaterial({ color: '#f3e5d0', roughness: 0.3, clearcoat: 0.5, transparent: true, opacity: 0.92 }),
    pickle: new THREE.MeshStandardMaterial({ color: '#7f9d33', roughness: 0.5 }),
    bacon: new THREE.MeshStandardMaterial({ map: baconTexture(), roughness: 0.6, side: THREE.DoubleSide }),
    egg: new THREE.MeshStandardMaterial({ color: '#fbf6ea', roughness: 0.45, side: THREE.DoubleSide }),
    yolk: new THREE.MeshPhysicalMaterial({ color: '#f5a811', roughness: 0.2, clearcoat: 1 }),
    seed: new THREE.MeshStandardMaterial({ color: '#f1deaf', roughness: 0.6 }),
  }), [])
}

function Seeds({ g, m }: { g: G; m: M }) {
  const mats = useMemo(() => {
    const out: THREE.Matrix4[] = []
    const o = new THREE.Object3D()
    let s = 11
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    const prof = BUN_TOP_PROFILE
    for (let n = 0; n < 90; n++) {
      const a = rnd() * TAU
      const t = 0.35 + rnd() * 0.6 // along the profile, away from the rim
      const f = t * (prof.length - 1)
      const i = Math.floor(f), w = f - i
      const [r0, y0] = prof[i], [r1, y1] = prof[Math.min(i + 1, prof.length - 1)]
      const r = r0 + (r1 - r0) * w, y = y0 + (y1 - y0) * w
      o.position.set(Math.cos(a) * r, y + 0.02, Math.sin(a) * r)
      o.rotation.set(0, -a + rnd() * 0.8, -Math.atan2(y1 - y0, r1 - r0) * 0.6)
      o.updateMatrix()
      out.push(o.matrix.clone())
    }
    return out
  }, [])
  return (
    <instancedMesh
      args={[g.seed, m.seed, mats.length]}
      ref={(r) => { if (r) { mats.forEach((mx, i) => r.setMatrixAt(i, mx)); r.instanceMatrix.needsUpdate = true } }}
    />
  )
}

function LayerMesh({ kind, i, g, m }: { kind: LayerKind; i: number; g: G; m: M }) {
  switch (kind) {
    case 'bunBottom': return (<group><mesh geometry={g.bunBottom} material={m.bunSide} /><mesh geometry={g.crumb} material={m.crumb} position-y={0.701} /></group>)
    case 'bunTop': return (<group><mesh geometry={g.bunTop} material={m.bun} /><mesh geometry={g.crumb} material={m.crumb} rotation-x={Math.PI} position-y={0.001} /><Seeds g={g} m={m} /></group>)
    case 'patty': return <mesh geometry={g.patty} material={m.patty} rotation-y={i * 1.7} />
    case 'cheese': return <mesh geometry={g.cheese} material={m.cheese} rotation-y={0.4 + i * 0.7} />
    case 'lettuce': return <mesh geometry={g.lettuce} material={m.lettuce} />
    case 'tomato': return (<group>{[[-0.6, 0, -0.1], [0.65, 0.02, 0.25]].map(([x, y, z], k) => (<group key={k} position={[x, y, z]}><mesh geometry={g.tomato} material={m.tomato} /><mesh geometry={g.tomatoFace} material={m.tomatoFace} /></group>))}</group>)
    case 'onion': return (<group>{[[1.05, 0, 0, 0], [1.35, 0.4, 0.1, 0.03], [0.8, -0.5, -0.4, 0.05]].map(([r, x, z, y], k) => <mesh key={k} geometry={g.ring(r)} material={m.onion} position={[x, y, z]} />)}</group>)
    case 'pickles': return (<group>{[[0.9, 0.6], [-0.8, 0.8], [0.1, -1.1], [-1.1, -0.5], [1.2, -0.6], [-0.1, 0.2]].map(([x, z], k) => <mesh key={k} geometry={g.pickle} material={m.pickle} position={[x, 0, z]} />)}</group>)
    case 'bacon': return (<group><mesh geometry={g.bacon} material={m.bacon} position={[0, 0, -0.45]} rotation-y={0.12} /><mesh geometry={g.bacon} material={m.bacon} position={[0, 0.03, 0.45]} rotation-y={-0.18} /></group>)
    case 'egg': return (<group><mesh geometry={g.eggWhite} material={m.egg} /><mesh geometry={g.yolk} material={m.yolk} position={[0.25, 0.04, -0.1]} /></group>)
  }
}

/** A layer eases to its height; a new one falls into place from above. */
function Layer({ y, children }: { y: number; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  const born = useRef(true)
  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    if (born.current) { born.current = false; g.position.y = y + 5; g.scale.setScalar(0.85) }
    const k = 1 - Math.pow(0.0005, dt)
    g.position.y += (y - g.position.y) * k
    const s = g.scale.x + (1 - g.scale.x) * k
    g.scale.setScalar(s)
  })
  return <group ref={ref}>{children}</group>
}

const shadowMat = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128
  const x = c.getContext('2d')!
  const gr = x.createRadialGradient(64, 64, 10, 64, 64, 64)
  gr.addColorStop(0, 'rgba(70,30,4,.55)'); gr.addColorStop(0.6, 'rgba(70,30,4,.22)'); gr.addColorStop(1, 'rgba(70,30,4,0)')
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128)
  return new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })
})()

export function Burger({ explode }: { explode: { current: number } }) {
  const g = useMemo(build, [])
  const m = useMats()
  const b = useStore((s) => s.build)
  const stack = useMemo(() => stackFor(b), [b])
  const spin = useRef<THREE.Group>(null)
  const ys = useRef<number[]>([])
  const holder = useRef<THREE.Group>(null)

  // heights are recomputed every frame so explode can spread them
  useFrame((_, dt) => {
    if (spin.current && !matchMedia('(prefers-reduced-motion: reduce)').matches) spin.current.rotation.y += dt * 0.35 * fx.spin
    const e = explode.current
    let y = 0
    ys.current = stack.map((l, idx) => { const at = y + idx * e * 0.85; y += HEIGHT[l.kind]; return at })
    holder.current?.children.forEach((c, idx) => { c.userData.y = ys.current[idx] })
    // center the stack on its own middle
    if (holder.current) {
      const total = y
      holder.current.position.y += (-total / 2 - holder.current.position.y) * (1 - Math.pow(0.002, dt))
    }
  })

  let acc = 0
  return (
    <group>
      <group ref={spin}>
        <group ref={holder}>
          {stack.map((l) => {
            const y = acc; acc += HEIGHT[l.kind]
            return (
              <DynamicLayer key={l.key} base={y} index={stack.indexOf(l)} explode={explode}>
                <LayerMesh kind={l.kind} i={l.i} g={g} m={m} />
              </DynamicLayer>
            )
          })}
          <mesh rotation-x={-Math.PI / 2} position-y={-0.03} material={shadowMat}><circleGeometry args={[3.2, 48]} /></mesh>
        </group>
      </group>
    </group>
  )
}

function DynamicLayer({ base, index, explode, children }: { base: number; index: number; explode: { current: number }; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  const born = useRef(true)
  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    const y = base + index * explode.current * 0.85
    if (born.current) { born.current = false; g.position.y = y + 5; g.scale.setScalar(0.85) }
    const k = 1 - Math.pow(0.0004, dt)
    g.position.y += (y - g.position.y) * k
    g.scale.setScalar(g.scale.x + (1 - g.scale.x) * k)
  })
  return <group ref={ref}>{children}</group>
}

export { Layer }
