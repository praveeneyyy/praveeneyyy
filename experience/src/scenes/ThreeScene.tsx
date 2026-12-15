import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { Project } from '../data/projects';

export type SceneProps = { project?: Project; quality?: 'low'|'medium'|'high'; paused?: boolean; autoRotate?: boolean; reducedMotion?: boolean };
function Artifact({project,paused=false,reducedMotion=false}:Pick<SceneProps,'project'|'paused'|'reducedMotion'>) {
  const model=useRef<THREE.Group>(null);
  const [hover,setHover]=useState(false);
  useFrame((state,delta)=>{ if(model.current&&!paused&&!reducedMotion)model.current.rotation.y+=delta*.18; });
  const type=project?.artifact||'orbit';
  const accent=type==='nodes'?'#3184fd':type==='vision'?'#7d4ce4':type==='atlas'?'#f26a70':type==='flow'?'#43bc6d':type==='media'?'#f8ad40':'#3a8bdb';
  return <group ref={model} scale={hover?1.07:1} onPointerOver={e=>{e.stopPropagation();setHover(true)}} onPointerOut={()=>setHover(false)}>
    {type==='nodes' ? <>
      {[[-1.15,.6,0],[0,1.1,.3],[1.1,.5,0],[-.9,-.75,.4],[.8,-.8,.4],[0,0,-.6]].map((p,i)=><mesh key={i} position={p as [number,number,number]}><sphereGeometry args={[.21,24,16]}/><meshPhysicalMaterial color={i%2? '#77d853':accent} metalness={.25} roughness={.16} clearcoat={1}/></mesh>)}
      {[[0,1],[0,3],[1,2],[1,5],[2,4],[3,4],[4,5]].map(([a,b],i)=>{ const nodes=[[-1.15,.6,0],[0,1.1,.3],[1.1,.5,0],[-.9,-.75,.4],[.8,-.8,.4],[0,0,-.6]];const start=new THREE.Vector3(nodes[a][0],nodes[a][1],nodes[a][2]);const end=new THREE.Vector3(nodes[b][0],nodes[b][1],nodes[b][2]);const mid=start.clone().add(end).multiplyScalar(.5);const v=end.clone().sub(start);return <mesh key={i} position={[mid.x,mid.y,mid.z]} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v.clone().normalize())}><cylinderGeometry args={[.035,.035,v.length(),8]}/><meshStandardMaterial color="#d2e9fd" metalness={.5}/></mesh>})}
    </>: type==='vision'?<>
      <mesh><icosahedronGeometry args={[1.3,2]}/><meshPhysicalMaterial color={accent} wireframe transparent opacity={.65}/></mesh>
      <mesh><sphereGeometry args={[.75,32,24]}/><meshPhysicalMaterial color="#9dd3fc" metalness={.3} roughness={.22} transparent opacity={.5}/></mesh>
      {[[-.28,.2,.63],[.28,.2,.63],[0,-.22,.73]].map((p,i)=><mesh key={i} position={p as [number,number,number]}><sphereGeometry args={[.08,12,12]}/><meshBasicMaterial color="#1747aa"/></mesh>)}
    </>: type==='atlas'?<>
      <mesh rotation={[.25,0,.22]}><sphereGeometry args={[.92,40,30]}/><meshPhysicalMaterial color="#f3b7ac" metalness={.05} roughness={.5}/></mesh>
      <mesh rotation={[.25,0,.22]}><torusGeometry args={[1.16,.03,8,64]}/><meshStandardMaterial color={accent} metalness={.6}/></mesh>
      <mesh position={[0,-1.25,0]}><cylinderGeometry args={[.78,.9,.13,48]}/><meshStandardMaterial color="#bfd4f3" metalness={.4}/></mesh>
    </>: type==='media'?<>
      {[-.7,0,.7].map((x,i)=><mesh key={i} position={[x,0,i*.22]} rotation={[0,-.2,.16]}><boxGeometry args={[.48,1.4,.16]}/><meshPhysicalMaterial color={['#65c9fb','#57b961','#f1ab40'][i]} metalness={.3} roughness={.15} clearcoat={1}/></mesh>)}
      <mesh rotation={[.5,.1,0]}><torusGeometry args={[1.25,.06,10,80]}/><meshStandardMaterial color="#e4f1ff" metalness={.6}/></mesh>
    </>:type==='flow'?<>
      {[-1,0,1].map((x,i)=><group key={i} position={[x,0,0]}><mesh><boxGeometry args={[.8,1.7,.15]}/><meshPhysicalMaterial color={['#348de9','#77b948','#f2ab4d'][i]} metalness={.1} roughness={.2} clearcoat={1}/></mesh>{[-.43,0,.43].map((y,k)=><mesh key={k} position={[0,y,.1]}><boxGeometry args={[.61,.27,.05]}/><meshStandardMaterial color="#f3f7ff"/></mesh>)}</group>)}
    </>:<>
      <mesh rotation={[.4,.25,.1]}><boxGeometry args={[1.7,1.7,1.7]}/><meshPhysicalMaterial color={accent} roughness={.15} metalness={.3} clearcoat={1}/></mesh>
      <mesh rotation={[.4,.25,.1]} scale={1.02}><boxGeometry args={[1.7,1.7,1.7]}/><meshBasicMaterial color="#d9f7ff" wireframe transparent opacity={.35}/></mesh>
      <mesh rotation={[.3,0,0]}><torusGeometry args={[1.54,.04,10,70]}/><meshStandardMaterial color="#77c34e" metalness={.5}/></mesh>
    </>}
  </group>;
}
function CameraReset({reset}: {reset:number}) { const {camera}=useThree(); React.useEffect(()=>{camera.position.set(0,0,5.6);camera.lookAt(0,0,0)},[reset,camera]);return null; }
export default function ThreeScene({project,quality='medium',paused=false,autoRotate=true,reducedMotion=false}:SceneProps) {
 const [reset,setReset]=useState(0);
 const [supported]=useState(()=>{try{const canvas=document.createElement('canvas');return !!(canvas.getContext('webgl2')||canvas.getContext('webgl'))}catch{return false}});
 if(!supported)return <div className="scene-unavailable" role="status">3D preview is unavailable in this browser. Use the project links to explore the source.</div>;
 return <div className="praveen-3d">
 <div className="scene-controls"><span>{project?.name||'Praveen OS · 3D'} <small>Real-time model</small></span><button onClick={()=>setReset(r=>r+1)} aria-label="Reset 3D camera">Reset camera</button></div>
 <Suspense fallback={<div className="scene-unavailable">Loading interactive model…</div>}>
 <Canvas dpr={quality==='low'?[1,1]:quality==='high'?[1,2]:[1,1.5]} camera={{position:[0,0,5.6],fov:43}} gl={{antialias:quality!=='low',powerPreference:'high-performance'}} frameloop={paused?'demand':'always'}>
 <color attach="background" args={['#e1edff']}/>
 <ambientLight intensity={1.2}/><directionalLight position={[4,6,5]} intensity={2}/><pointLight position={[-4,-2,2]} color="#99ceff" intensity={1.4}/>
 <Float speed={paused||reducedMotion?0:1.1} rotationIntensity={paused||reducedMotion?0:.2} floatIntensity={paused||reducedMotion?0:.3}>
 <Artifact project={project} paused={paused} reducedMotion={reducedMotion}/>
 </Float><OrbitControls enablePan={false} minDistance={3} maxDistance={9} autoRotate={autoRotate&&!paused&&!reducedMotion} autoRotateSpeed={.45} enableDamping/><CameraReset reset={reset}/>
 </Canvas>
 </Suspense>
 <span className="scene-help">Drag to orbit · Scroll to zoom · Models are stylized interpretations</span>
 </div>
}
