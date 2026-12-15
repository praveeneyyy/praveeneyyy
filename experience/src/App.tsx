import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, Stars } from '@react-three/drei';
import { Github, Linkedin, Mail, Folder, Monitor, Cpu, X, Minus, Maximize2, ExternalLink, Power, Menu, RotateCcw } from 'lucide-react';
import { NeuralStructure } from './components/NeuralStructure';

type WindowId = 'about' | 'projects' | 'skills' | '3d' | 'connect';
type WindowState = { id: WindowId; x: number; y: number; minimized: boolean; z: number };
const links = [
  { title: 'VIRELO', category: 'Media engineering', href: 'https://github.com/praveeneyyy/virelo' },
  { title: 'Missing Person AI', category: 'Computer vision', href: 'https://github.com/praveeneyyy/missing-person' },
  { title: 'Clickity Click', category: 'Interactive photobooth', href: 'https://github.com/praveeneyyy/clickity-click' },
  { title: 'JARVIS AI', category: 'Assistant experiments', href: 'https://github.com/praveeneyyy/Jarvis-Ai' },
  { title: 'ORION 1.0', category: 'Hackathon platform', href: 'https://github.com/praveeneyyy/orion-1.0' },
  { title: 'Gesture Mouse', category: 'Hands-free input', href: 'https://github.com/praveeneyyy/gesture-controlled-mouse' }
];
const titles: Record<WindowId,string> = {
  about: 'My Computer — About Praveen',
  projects: 'My Documents — Projects',
  skills: 'Control Panel — Developer Tools',
  '3d': '3D Explorer — Interactive Objects',
  connect: 'Network Connections — Contact'
};
function XPObjects() {
  return <>
    <ambientLight intensity={1.15}/>
    <directionalLight position={[5,7,5]} intensity={2.4} color="#fff6d8"/>
    <pointLight position={[-4,2,2]} color="#6abeff" intensity={2.0}/>
    <Stars radius={50} depth={40} count={110} factor={1.5} fade speed={0.3}/>
    <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.55}>
      <mesh position={[-1.15,0,0]} rotation={[0.3,0.4,0.1]}>
        <boxGeometry args={[1.35,1.35,1.35]}/>
        <meshPhysicalMaterial color="#1688f5" metalness={0.2} roughness={0.16} clearcoat={1}/>
      </mesh>
      <mesh position={[-1.15,0,0]} scale={1.015}>
        <boxGeometry args={[1.35,1.35,1.35]}/>
        <meshBasicMaterial color="#b2f4ff" wireframe transparent opacity={0.35}/>
      </mesh>
    </Float>
    <Float speed={1.5} rotationIntensity={0.7} floatIntensity={0.5}>
      <mesh position={[1.05,0.35,0.2]} rotation={[0.4,0,0.2]}>
        <icosahedronGeometry args={[0.92,0]}/>
        <meshPhysicalMaterial color="#43c45b" roughness={0.18} metalness={0.22} clearcoat={1}/>
      </mesh>
    </Float>
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.6}>
      <mesh position={[0.15,-1.1,0.8]} rotation={[0.4,0.2,0]}>
        <torusGeometry args={[0.58,0.19,24,70]}/>
        <meshStandardMaterial color="#f7a335" metalness={0.55} roughness={0.18}/>
      </mesh>
    </Float>
    <OrbitControls makeDefault enablePan={false} minDistance={3} maxDistance={8} autoRotate autoRotateSpeed={0.55}/>
  </>;
}
function Scene({style}: {style?:React.CSSProperties}) {
  return <div style={style} className="xp-three">
    <Suspense fallback={<span className="scene-fallback">Loading 3D objects…</span>}>
      <Canvas dpr={[1,1.5]} camera={{position:[0,0,5.5],fov:45}} gl={{antialias:true}}>
        <XPObjects/>
      </Canvas>
    </Suspense>
    <span className="scene-hint">Drag to rotate · Scroll to zoom</span>
  </div>;
}
const icon: Record<WindowId,string> = {about:'💻',projects:'📁',skills:'⚙️','3d':'🧊',connect:'🌐'};
export const App:React.FC = () => {
  const [windows,setWindows] = useState<WindowState[]>([{id:'about',x:120,y:66,minimized:false,z:1}]);
  const [menu,setMenu] = useState(false);
  const [nextZ,setNextZ] = useState(2);
  const [clock,setClock] = useState(() => new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}));
  React.useEffect(()=>{const t=window.setInterval(()=>setClock(new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})),30000);return()=>window.clearInterval(t)},[]);
  const open=(id:WindowId)=>{
    setWindows(old=>old.some(w=>w.id===id)?old.map(w=>w.id===id?{...w,minimized:false,z:nextZ}:w):[...old,{id,x:Math.min(70+old.length*34,240),y:Math.min(52+old.length*28,155),minimized:false,z:nextZ}]);
    setNextZ(n=>n+1);setMenu(false);
  };
  const focus=(id:WindowId)=>{setWindows(old=>old.map(w=>w.id===id?{...w,z:nextZ}:w));setNextZ(n=>n+1)};
  const close=(id:WindowId)=>setWindows(old=>old.filter(w=>w.id!==id));
  const minimize=(id:WindowId)=>setWindows(old=>old.map(w=>w.id===id?{...w,minimized:true}:w));
  const toggle=(id:WindowId)=>{const w=windows.find(w=>w.id===id);if(!w||w.minimized)open(id);else focus(id)};
  const startDrag=(e:React.PointerEvent<HTMLDivElement>,id:WindowId)=>{
    if((e.target as HTMLElement).closest('button'))return;
    const w=windows.find(w=>w.id===id);if(!w)return;
    focus(id);
    const sx=e.clientX,sy=e.clientY,ox=w.x,oy=w.y;
    const move=(ev:PointerEvent)=>setWindows(old=>old.map(item=>item.id===id?{...item,x:Math.max(0,Math.min(ox+ev.clientX-sx,window.innerWidth-80)),y:Math.max(0,Math.min(oy+ev.clientY-sy,window.innerHeight-110))}:item));
    const up=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up)};
    window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);
  };
  function renderContent(id:WindowId){
    switch(id){
      case 'about':return <div className="xp-about"><div className="xp-infoheading">Welcome to Praveen OS</div><h1>S Praveen Kumar</h1><p className="xp-subtitle">AI Systems Engineer in the Making · Backend Architect · Infrastructure Thinker</p><p>Computer Science & Engineering student (2024–2028) at Sathyabama Institute of Science and Technology, Chennai.</p><p>I build AI agents, backend systems, computer-vision tools and interactive products, with an emphasis on useful software and thoughtful design.</p><p><strong>Community:</strong> Cluster Coordinator, Microsoft Club — SIST.</p><div className="xp-actions"><button onClick={()=>open('projects')}>📁 View projects</button><button onClick={()=>open('3d')}>🧊 3D Explorer</button></div></div>;
      case 'projects':return <div className="xp-files">{links.map((p,i)=><a key={p.href} className="xp-file" href={p.href} target="_blank" rel="noopener noreferrer"><span className="file-icon">{['📀','🔎','📷','🤖','🚀','🖱️'][i]}</span><span><b>{p.title}</b><small>{p.category}</small></span><ExternalLink size={15}/></a>)}</div>;
      case 'skills':return <div className="xp-settings">{[['Programming','Python, Java, C, JavaScript, TypeScript'],['AI & ML','PyTorch, TensorFlow, OpenCV, LangChain, LangGraph, RAG'],['Frontend','React, Next.js, Tailwind, Three.js'],['Backend','FastAPI, Flask, Node.js, Express'],['Data & Cloud','PostgreSQL, MongoDB, Docker, Vercel']].map(([k,v])=><div className="xp-setting" key={k}><div className="setting-gear">⚙</div><span><b>{k}</b><small>{v}</small></span></div>)}</div>;
      case '3d':return <div className="xp-explorer"><p>Interactive 3D desktop toys built with React Three Fiber. Drag to rotate, scroll to zoom.</p><Scene style={{height:320}}/><div className="xp-actions"><button onClick={()=>open('projects')}>Explore engineering projects</button></div></div>;
      case 'connect':return <div className="xp-connect"><h2>Network Connections</h2><p>Explore my work or start a conversation.</p><a href="https://github.com/praveeneyyy" target="_blank" rel="noopener noreferrer"><Github size={20}/> GitHub ↗</a><a href="https://linkedin.com/in/praveenkumar2212" target="_blank" rel="noopener noreferrer"><Linkedin size={20}/> LinkedIn ↗</a><a href="mailto:praveensky2006@gmail.com"><Mail size={20}/> Email ↗</a></div>;
    }
  }
  return <div className="xp-desktop" onClick={()=>menu&&setMenu(false)}>
    <div className="xp-cloud cloud-a"/><div className="xp-cloud cloud-b"/>
    <div className="xp-hill hill-back"/><div className="xp-hill hill-front"/>
    <div className="xp-shortcuts">
      {(['about','projects','skills','3d','connect'] as WindowId[]).map(id=><button key={id} className="xp-shortcut" onDoubleClick={()=>open(id)} onClick={()=>open(id)}><span>{icon[id]}</span><small>{id==='about'?'My Computer':id==='projects'?'My Documents':id==='skills'?'Control Panel':id==='3d'?'3D Explorer':'Network'}</small></button>)}
    </div>
    <div className="xp-floating-scene" aria-hidden="true"><Scene/></div>
    {windows.filter(w=>!w.minimized).map(w=><section key={w.id} className="xp-window" style={{left:w.x,top:w.y,zIndex:w.z}} onPointerDown={()=>focus(w.id)} aria-label={titles[w.id]}>
      <div className="xp-titlebar" onPointerDown={e=>startDrag(e,w.id)}><span>{icon[w.id]} {titles[w.id]}</span><div className="xp-windowcontrols"><button aria-label="Minimize" onClick={()=>minimize(w.id)}><Minus size={13}/></button><button aria-label="Maximize" onClick={()=>{setWindows(old=>old.map(t=>t.id===w.id?{...t,x:8,y:8}:t))}}><Maximize2 size={12}/></button><button className="xp-close" aria-label="Close" onClick={()=>close(w.id)}><X size={14}/></button></div></div>
      <div className="xp-menubar">File &nbsp;&nbsp; Edit &nbsp;&nbsp; View &nbsp;&nbsp; Favorites &nbsp;&nbsp; Help</div>
      <div className="xp-windowbody">{renderContent(w.id)}</div>
      <div className="xp-status">● Ready &nbsp; | &nbsp; Praveen OS — XP Edition</div>
    </section>)}
    <div className="xp-taskbar">
      <button className="xp-start" aria-expanded={menu} onClick={e=>{e.stopPropagation();setMenu(v=>!v)}}><span className="xp-logo">⊞</span> start</button>
      <div className="xp-running">{windows.map(w=><button key={w.id} onClick={()=>toggle(w.id)}>{icon[w.id]} {titles[w.id].split(' — ')[0]}</button>)}</div>
      <div className="xp-tray">● &nbsp; {clock}</div>
    </div>
    {menu&&<div className="xp-startmenu" onClick={e=>e.stopPropagation()}>
      <div className="xp-starthead"><span className="xp-avatar">P</span><b>Praveen Kumar</b></div>
      <div className="xp-menuitems">{(['about','projects','skills','3d','connect'] as WindowId[]).map(id=><button key={id} onClick={()=>open(id)}><span>{icon[id]}</span>{titles[id]}</button>)}</div>
      <div className="xp-startfoot"><button onClick={()=>{setWindows([]);setMenu(false)}}><Power size={16}/> Close all windows</button><button onClick={()=>{setWindows([{id:'about',x:120,y:66,minimized:false,z:1}]);setMenu(false)}}><RotateCcw size={16}/> Restart layout</button></div>
    </div>}
    <div className="xp-desktop-credit">Praveen OS · An unofficial Windows XP-inspired developer experience</div>
  </div>;
};
