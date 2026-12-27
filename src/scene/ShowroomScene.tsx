import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Box3, Group, MathUtils, Vector3 } from 'three'
import type { ProductId } from '../data'

interface SceneProps { product: ProductId; frameColor: string; glassColor: string; glassOpacity: number; width: number; height: number }
function Assembly({ product, frameColor, glassColor, glassOpacity, width, height }: SceneProps) {
  const group = useRef<Group>(null)
  const w = width / 100, h = height / 100, d = product === 'partition' || product === 'curtain' ? 0.16 : 0.13
  const frameMat = useMemo(() => ({ color: frameColor, metalness: 0.78, roughness: 0.24 }), [frameColor])
  const glassMat = useMemo(() => ({ color: glassColor, transparent: true, opacity: glassOpacity, roughness: 0.11, metalness: 0.12, transmission: 0.25, thickness: 0.035, clearcoat: 1 }), [glassColor, glassOpacity])
  const bar = (x: number, y: number, z: number, sx: number, sy: number, sz = d) => <mesh key={`${x}-${y}-${sx}-${sy}`} position={[x, y, z]} castShadow receiveShadow><boxGeometry args={[sx, sy, sz]} /><meshPhysicalMaterial {...frameMat} /></mesh>
  const pane = (x: number, y: number, sx: number, sy: number, z = 0) => <mesh key={`g-${x}-${y}-${sx}-${sy}`} position={[x,y,z]} castShadow><boxGeometry args={[sx, sy, 0.025]} /><meshPhysicalMaterial {...glassMat} /></mesh>
  const rail = 0.085, insideW = w - rail * 2, insideH = h - rail * 2
  const verticals: number[] = product === 'sliding' ? [0] : product === 'curtain' ? [-insideW / 3, 0, insideW / 3] : product === 'partition' ? [-insideW / 4, 0, insideW / 4] : product === 'shopfront' ? [-insideW / 3, insideW / 3] : []
  const horizontals: number[] = product === 'curtain' ? [-insideH / 3, 0, insideH / 3] : product === 'shopfront' ? [-insideH / 3] : product === 'partition' ? [insideH * 0.24] : []
  return <group ref={group}>
    {bar(0, h/2-rail/2, 0, w, rail)}{bar(0, -h/2+rail/2, 0, w, rail)}{bar(-w/2+rail/2,0,0,rail,h)}{bar(w/2-rail/2,0,0,rail,h)}
    {verticals.map(x => bar(x,0,0,rail,h - rail * 2))}{horizontals.map(y => bar(0,y,0,w - rail * 2,rail))}
    {Array.from({ length: verticals.length + 1 }, (_, xi) => {
      const xBounds = [-insideW / 2, ...verticals, insideW / 2]
      const x = (xBounds[xi] + xBounds[xi + 1]) / 2
      const paneW = xBounds[xi + 1] - xBounds[xi] - rail * 0.68
      return Array.from({ length: horizontals.length + 1 }, (_, yi) => {
        const yBounds = [-insideH / 2, ...horizontals, insideH / 2]
        const y = (yBounds[yi] + yBounds[yi + 1]) / 2
        const paneH = yBounds[yi + 1] - yBounds[yi] - rail * 0.68
        return pane(x, y, Math.max(.05, paneW), Math.max(.08, paneH), product === 'sliding' && xi === 0 ? -0.027 : 0.018)
      })
    })}
    {product === 'door' && <group position={[w*.34, 0, .09]}><mesh><boxGeometry args={[.022,.08,.035]} /><meshStandardMaterial color="#b9a080" metalness={.8} /></mesh><mesh position={[0,-.085,0]}><boxGeometry args={[.03,.12,.018]} /><meshStandardMaterial color="#c5c7c4" metalness={.8} /></mesh></group>}
    {product === 'casement' && <group position={[w*.42,0,.085]}><mesh><boxGeometry args={[.022,.18,.028]} /><meshStandardMaterial color="#d2d0c8" metalness={.75} /></mesh></group>}
  </group>
}
function Product({ ...props }: SceneProps) {
  const group = useRef<Group>(null)
  const { camera } = useThree()
  useEffect(() => {
    if (!group.current) return
    group.current.position.set(0, 0, 0)
    group.current.updateMatrixWorld(true)
    const box = new Box3().setFromObject(group.current), size = box.getSize(new Vector3()), center = box.getCenter(new Vector3())
    group.current.position.set(-center.x, -center.y, -center.z)
    camera.position.set(Math.max(size.x,size.y)*1.45, size.y*.65, Math.max(size.x,size.y)*2.5)
    camera.lookAt(0,0,0)
  }, [props.product, props.width, props.height, camera])
  return <group ref={group}><Assembly {...props} /></group>
}
export default function ShowroomScene(props: SceneProps) {
  return <Canvas dpr={[1, 1.5]} shadows gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }} fallback={<div className="scene-fallback">3D preview is not available on this device.</div>}>
    <color attach="background" args={['#191c1b']} /><PerspectiveCamera makeDefault fov={34} position={[4,2,7]} />
    <ambientLight intensity={1.15} /><directionalLight position={[4,6,5]} intensity={3.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <spotLight position={[-4,3,-2]} intensity={2.2} color="#d8c8ad" angle={.65} penumbra={1} /><pointLight position={[2,-1,3]} intensity={.7} color="#b8d1d1" />
    <Environment preset="city" />
    <Product {...props} />
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.65,0]} receiveShadow><planeGeometry args={[200,200]} /><meshStandardMaterial color="#202321" roughness={.8} /></mesh>
    <ContactShadows position={[0,-1.63,0]} opacity={.38} scale={7} blur={2.7} far={3} />
    <OrbitControls makeDefault enableDamping dampingFactor={.065} minDistance={2.2} maxDistance={12} minPolarAngle={MathUtils.degToRad(12)} maxPolarAngle={MathUtils.degToRad(165)} />
  </Canvas>
}
