import { Canvas } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'

function Installation() {
  const width = 5.8, height = 3.65, rail = .105, depth = .12
  const dark = <meshPhysicalMaterial color="#323536" metalness={.84} roughness={.22} clearcoat={.75} />
  return <group position={[1.45, -.2, 0]} rotation={[0, -.18, 0]}>
    <mesh position={[0, 0, -.11]}><boxGeometry args={[width + .2, height + .2, .035]} /><meshStandardMaterial color="#263033" roughness={.12} metalness={.15} transparent opacity={.55} /></mesh>
    {[-width/2, width/2].map(x => <mesh key={`edge${x}`} position={[x,0,0]} castShadow><boxGeometry args={[rail,height,depth]} />{dark}</mesh>)}
    {[-height/2, height/2].map(y => <mesh key={`cap${y}`} position={[0,y,0]} castShadow><boxGeometry args={[width,rail,depth]} />{dark}</mesh>)}
    {[-width/3, 0, width/3].map((x, i) => <mesh key={`mullion${i}`} position={[x,0,.005]} castShadow><boxGeometry args={[rail,height-rail*2,depth]} />{dark}</mesh>)}
    {[-height/3, height/3].map((y, i) => <mesh key={`transom${i}`} position={[0,y,.005]} castShadow><boxGeometry args={[width-rail*2,rail,depth]} />{dark}</mesh>)}
    {Array.from({length:4},(_,col)=>Array.from({length:3},(_,row)=><mesh key={`pane-${col}-${row}`} position={[-width/2+(width/4)*(col+.5),-height/2+(height/3)*(row+.5),-.018]}><boxGeometry args={[width/4-.12,height/3-.12,.022]} /><meshPhysicalMaterial color={row===1?'#b5caca':'#82999d'} transparent opacity={.34} roughness={.13} metalness={.15} transmission={.32} thickness={.04} clearcoat={1} /></mesh>))}
    <mesh position={[0,-height/2-.68,-.03]} rotation={[-Math.PI/2,0,0]} receiveShadow><boxGeometry args={[width+1.7,.8,.15]} /><meshStandardMaterial color="#292c29" roughness={.48} /></mesh>
    <mesh position={[0,-height/2-.26,.02]}><boxGeometry args={[width+.85,.04,.55]} /><meshStandardMaterial color="#a68a65" metalness={.8} roughness={.28} /></mesh>
  </group>
}
export default function HeroInstallation() {
  return <Canvas className="hero-canvas" dpr={[1,1.25]} frameloop="demand" gl={{alpha:true,antialias:true,powerPreference:'low-power'}} camera={{position:[7.4,2.4,9.2],fov:38}} fallback={<div className="hero-3d-fallback"/>}>
    <ambientLight intensity={1.35}/><directionalLight position={[3,5,5]} intensity={3.4}/><directionalLight position={[-5,2,-4]} intensity={2.1} color="#d6c09b"/><pointLight position={[2,1,3]} intensity={1.1} color="#bdd0cf"/>
    <Installation/><ContactShadows position={[1.45,-2.4,0]} opacity={.38} scale={9} blur={2.8} far={5}/>
  </Canvas>
}
