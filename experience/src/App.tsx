import React, { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, X, Minus, Maximize2, RotateCcw, Power, Github, Mail, Linkedin, Search, LayoutGrid, List, Settings as SettingsIcon } from 'lucide-react';
import { projects, categories, filterProjects, type Project } from './data/projects';
const ThreeScene = lazy(() => import('./scenes/ThreeScene'));

type WindowId = 'about'|'projects'|'ai-lab'|'three'|'skills'|'activity'|'contact'|'terminal'|'settings'|'recycle';
type Theme = 'luna'|'olive'|'silver'|'dark';
type Quality = 'low'|'medium'|'high';
type WindowState = {id:WindowId;x:number;y:number;z:number;minimized:boolean;maximized:boolean};
const names:Record<WindowId,string>={about:'My Computer — About',projects:'My Documents — Projects','ai-lab':'AI Laboratory',three:'3D Explorer',skills:'Control Panel — Developer Tools',activity:'GitHub Activity',contact:'Network Connections',terminal:'Command Prompt',settings:'Display Properties',recycle:'Recycle Bin — Experiments'};
const icons:Record<WindowId,string>={about:'💻',projects:'📁','ai-lab':'🧠',three:'🧊',skills:'⚙️',activity:'📊',contact:'🌐',terminal:'⌨️',settings:'🎨',recycle:'🗑️'};
const allWindows:WindowId[]=['about','projects','ai-lab','three','skills','activity','contact','terminal','settings','recycle'];
const themes:Theme[]=['luna','olive','silver','dark'];
function stored<T>(name:string,fallback:T):T {try{const raw=localStorage.getItem('praveen-os-'+name);return raw?JSON.parse(raw) as T:fallback}catch{return fallback}}
const link=(url:string,text:string)=> <a href={url} target="_blank" rel="noopener noreferrer" className="xp-link">{text} <ExternalLink size={13}/></a>;

function ProjectExplorer({onSelect}:{onSelect:(p:Project)=>void}){
 const [query,setQuery]=useState('');
 const [category,setCategory]=useState<string>('All');
 const [sort,setSort]=useState('Featured');
 const [view,setView]=useState<'grid'|'list'>('grid');
 const items=useMemo(()=>filterProjects(query,category,sort),[query,category,sort]);
 return <div className="xp-project-explorer">
  <div className="xp-toolbar"><label className="xp-search"><Search size={15}/><input aria-label="Search projects" placeholder="Search projects, tools, or categories" value={query} onChange={e=>setQuery(e.target.value)}/></label>
   <select aria-label="Category" value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select>
   <select aria-label="Sort projects" value={sort} onChange={e=>setSort(e.target.value)}>{['Featured','Newest','Name'].map(c=><option key={c}>{c}</option>)}</select>
   <button aria-label="Grid view" aria-pressed={view==='grid'} onClick={()=>setView('grid')}><LayoutGrid size={17}/></button>
   <button aria-label="List view" aria-pressed={view==='list'} onClick={()=>setView('list')}><List size={17}/></button>
  </div>
  <p className="xp-resultcount">{items.length} applications · Select an application to open its project details.</p>
  <div className={view==='grid'?'xp-projectgrid':'xp-projectlist'}>{items.map(p=><button key={p.id} className="xp-projectcard" onClick={()=>onSelect(p)}>
  <span className="xp-projectart">{p.artifact==='nodes'?'🧠':p.artifact==='vision'?'🔎':p.artifact==='atlas'?'🫀':p.artifact==='media'?'📀':p.artifact==='flow'?'📋':p.artifact==='orbit'?'🚀':p.artifact==='browser'?'🌐':'🖥️'}</span>
  <span className="xp-projectcopy"><b>{p.name}</b><small>{p.category} · {p.status}</small><span>{p.summary}</span></span></button>)}</div>
  {items.length===0&&<p role="status">No projects match your search. Try another term or category.</p>}
 </div>;
}
function ProjectDetail({project,sceneProps}:{project:Project;sceneProps:{quality:Quality;paused:boolean;autoRotate:boolean;reducedMotion:boolean}}){
 return <div className="xp-detail"><div className="xp-detailintro"><div><span className="xp-section-label">{project.category} / SELECTED APPLICATION</span><h2>{project.name}</h2><p>{project.summary}</p></div><span className="xp-pill">{project.status}</span></div>
 <Suspense fallback={<div className="scene-unavailable">Loading 3D visualization…</div>}><ThreeScene project={project} {...sceneProps}/></Suspense>
 <h3>Engineering problem</h3><p>{project.challenge}</p><h3>Implementation focus</h3><p>{project.engineering}</p>
 <h3>Technology</h3><div className="xp-tags">{project.technologies.map(t=><span key={t}>{t}</span>)}</div>
 <div className="xp-actions">{link(project.repo,'Explore source code')}{project.demo&&<span className="xp-demo-note">Documented demo (availability not independently verified): {link(project.demo,'Open demo')}</span>}</div>
 </div>;
}
function AILab(){
 const stages=['User input','Preparation','Retrieval','Generation','Evaluation','Response'];
 const [stage,setStage]=useState(0);
 return <div className="xp-lab"><div className="xp-section-label">DEMONSTRATION / NO LIVE MODEL CONNECTED</div><h2>Agentic AI Pipeline</h2><p>Explore a simplified RAG workflow. The diagram is an educational simulation, not a real inference service.</p>
 <div className="xp-lab-track">{stages.map((s,i)=><button key={s} onClick={()=>setStage(i)} className={stage===i?'selected':''} aria-pressed={stage===i}><span>{String(i+1).padStart(2,'0')}</span>{s}</button>)}</div>
 <div className="xp-lab-info"><b>{stages[stage]}</b><p>{[
 'A user submits a question or task to an AI application.',
 'Input validation, safety checks, and context preparation occur.',
 'Relevant documents can be retrieved from indexed knowledge.',
 'The model generates a response using instructions and grounded context.',
 'Automated checks or human review can assess the output.',
 'The system returns a response along with supporting context where appropriate.'
 ][stage]}</p></div>
 <div className="xp-actions"><button onClick={()=>setStage((stage+1)%stages.length)}>Next stage →</button><button onClick={()=>setStage(0)}>Restart simulation</button></div></div>;
}
function Terminal({open,theme,setTheme}:{open:(id:WindowId)=>void;theme:Theme;setTheme:(theme:Theme)=>void}){
 const [lines,setLines]=useState<string[]>(['Praveen OS [Version 2.0]','Type help for available commands.']);
 const [command,setCommand]=useState('');
 const end=useRef<HTMLDivElement>(null);
 useEffect(()=>{end.current?.scrollIntoView({block:'nearest'})},[lines]);
 const run=(value:string)=>{
  const cmd=value.trim();if(!cmd)return;
  if(cmd.toLowerCase()==='clear'){setLines([]);setCommand('');return}
  let result='';
  const lower=cmd.toLowerCase();
  if(lower==='help')result='Commands: help, about, projects, skills, github, contact, theme, theme luna|olive|silver|dark, open projects, open ai-lab, open settings, clear';
  else if(lower==='about')result='S Praveen Kumar · AI Systems Engineer in the Making · Chennai.';
  else if(lower==='projects'){open('projects');result='Opening My Documents…'}
  else if(lower==='skills'){open('skills');result='Opening Developer Tools…'}
  else if(lower==='contact'){open('contact');result='Opening Network Connections…'}
  else if(lower==='github')result='GitHub: https://github.com/praveeneyyy';
  else if(lower==='theme')result='Current theme: '+theme+'. Available: '+themes.join(', ');
  else if(lower.startsWith('theme ')&&themes.includes(lower.slice(6) as Theme)){setTheme(lower.slice(6) as Theme);result='Theme updated to '+lower.slice(6);}
  else if(lower.startsWith('open ')){const target=lower.slice(5);if(target==='ai-lab'||target==='projects'||target==='settings'){open(target as WindowId);result='Opening '+target+'…'}else result='Unknown application. Try open projects.';}
  else result='Unrecognized command. Type help. No system shell commands are executed.';
  setLines(old=>[...old,'C:\\PRAVEEN> '+cmd,result]);setCommand('');
 };
 return <div className="xp-terminal"><div className="xp-terminal-lines" role="log" aria-live="polite">{lines.map((line,i)=><div key={i}>{line}</div>)}<div ref={end}/></div><form onSubmit={e=>{e.preventDefault();run(command)}}><label htmlFor="terminal-command">C:\PRAVEEN&gt;</label><input id="terminal-command" autoComplete="off" spellCheck={false} value={command} onChange={e=>setCommand(e.target.value)} aria-label="Command prompt"/><button type="submit">Run</button></form></div>;
}
export const App:React.FC=()=>{
 const [windows,setWindows]=useState<WindowState[]>([{id:'about',x:124,y:66,z:1,minimized:false,maximized:false}]);
 const [top,setTop]=useState(2);const [menu,setMenu]=useState(false);const [selectedProject,setSelectedProject]=useState<Project|null>(null);
 const [theme,setTheme]=useState<Theme>(()=>stored('theme','luna'));
 const [quality,setQuality]=useState<Quality>(()=>stored('quality','medium'));
 const [paused,setPaused]=useState(()=>stored('paused',false));
 const [autoRotate,setAutoRotate]=useState(()=>stored('rotation',true));
 const [reducedMotion,setReducedMotion]=useState(()=>stored('reduced-motion',typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches));
 const [clock,setClock]=useState(()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}));
 const [intro,setIntro]=useState(false);
 useEffect(()=>{const interval=setInterval(()=>setClock(new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})),30000);return()=>clearInterval(interval)},[]);
 useEffect(()=>{for(const [k,v] of Object.entries({theme,quality,paused,rotation:autoRotate,'reduced-motion':reducedMotion})){try{localStorage.setItem('praveen-os-'+k,JSON.stringify(v))}catch{}}},[theme,quality,paused,autoRotate,reducedMotion]);
 const open=useCallback((id:WindowId)=>{
  setWindows(old=>old.some(w=>w.id===id)?old.map(w=>w.id===id?{...w,z:top,minimized:false}:w):[...old,{id,x:Math.min(116+old.length*31,260),y:Math.min(62+old.length*24,175),z:top,minimized:false,maximized:false}]);
  setTop(t=>t+1);setMenu(false);
 },[top]);
 const focus=(id:WindowId)=>{setWindows(old=>old.map(w=>w.id===id?{...w,z:top}:w));setTop(n=>n+1)};
 const close=(id:WindowId)=>setWindows(old=>old.filter(w=>w.id!==id));
 const minimize=(id:WindowId)=>setWindows(old=>old.map(w=>w.id===id?{...w,minimized:true}:w));
 const toggleTask=(id:WindowId)=>{const w=windows.find(w=>w.id===id);if(!w||w.minimized)open(id);else if(w.z===Math.max(...windows.filter(v=>!v.minimized).map(v=>v.z)))minimize(id);else focus(id)};
 const maximize=(id:WindowId)=>setWindows(old=>old.map(w=>w.id===id?{...w,maximized:!w.maximized}:w));
 const drag=(e:React.PointerEvent<HTMLDivElement>,id:WindowId)=>{if(e.button!==0||(e.target as HTMLElement).closest('button'))return;const w=windows.find(v=>v.id===id);if(!w||w.maximized||innerWidth<760)return;focus(id);
 const sx=e.clientX,sy=e.clientY;const move=(v:PointerEvent)=>setWindows(old=>old.map(item=>item.id===id?{...item,x:Math.min(Math.max(w.x+v.clientX-sx,0),innerWidth-100),y:Math.min(Math.max(w.y+v.clientY-sy,0),innerHeight-110)}:item));
 const end=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',end)};window.addEventListener('pointermove',move);window.addEventListener('pointerup',end)};
 useEffect(()=>{const keyboard=(e:KeyboardEvent)=>{if(e.key==='Escape'){setMenu(false);setSelectedProject(null)}if((e.ctrlKey||e.metaKey)&&e.altKey&&e.key.toLowerCase()==='p'){e.preventDefault();open('projects')}};window.addEventListener('keydown',keyboard);return()=>window.removeEventListener('keydown',keyboard)},[open]);
 const sceneProps={quality,paused,autoRotate,reducedMotion};
 function display(id:WindowId){
 if(id==='about')return <div className="xp-about"><span className="xp-section-label">WELCOME TO PRAVEEN OS 2.0</span><h1>S Praveen Kumar</h1><p className="xp-subtitle">AI Systems Engineer in the Making · Backend Architect · Infrastructure Thinker</p><p>Computer Science & Engineering (2024–2028), Sathyabama Institute of Science and Technology, Chennai.</p><p>I work across intelligent agents, computer vision, backend systems and immersive interfaces. This desktop is a portfolio experiment designed to make engineering projects enjoyable to explore.</p><p><strong>Community:</strong> Cluster Coordinator, Microsoft Club — SIST.</p><div className="xp-actions"><button onClick={()=>open('projects')}>Explore selected projects</button><button onClick={()=>open('three')}>Open 3D Explorer</button></div></div>;
 if(id==='projects')return <ProjectExplorer onSelect={setSelectedProject}/>;
 if(id==='ai-lab')return <AILab/>;
 if(id==='three')return <div className="xp-3d-content"><div className="xp-section-label">REAL-TIME 3D VIEWPORT</div><p>Rotate and inspect a stylized interactive object. Select individual projects in My Documents for unique representations.</p><Suspense fallback={<div className="scene-unavailable">Loading 3D scene…</div>}><ThreeScene {...sceneProps}/></Suspense><button onClick={()=>open('projects')}>Browse project artifacts →</button></div>;
 if(id==='skills')return <div className="xp-settingslist">{[['Programming','Python · Java · C · JavaScript · TypeScript'],['AI & ML','PyTorch · scikit-learn · TensorFlow · LangGraph · RAG'],['Frontend','React · Next.js · Tailwind CSS · Three.js'],['Backend','FastAPI · Flask · Node.js · Express · Spring Boot'],['Data & Infrastructure','MongoDB · PostgreSQL · Docker · Linux · Vercel']].map(([key,value])=><div className="xp-setting" key={key}><span>⚙️</span><div><b>{key}</b><small>{value}</small></div></div>)}</div>;
 if(id==='activity')return <div className="xp-activity"><h2>Public GitHub Activity</h2><p>Explore public code, contribution history and selected projects.</p><img loading="lazy" src="https://raw.githubusercontent.com/praveeneyyy/praveeneyyy/output/github-contribution-grid-snake.svg" alt="GitHub contribution history animation" onError={e=>{e.currentTarget.style.display='none'}}/><div className="xp-actions">{link('https://github.com/praveeneyyy?tab=repositories','Public repositories')}{link('https://github.com/praveeneyyy','GitHub profile')}</div><small>Activity animation is generated externally; unavailable graphics are hidden. No private activity is shown.</small></div>;
 if(id==='contact')return <div className="xp-contact"><h2>Network Connections</h2><p>Interested in collaborating on AI, backend infrastructure or thoughtful software?</p>{[[<Github size={19}/>, 'GitHub','https://github.com/praveeneyyy'],[<Linkedin size={19}/>,'LinkedIn','https://linkedin.com/in/praveenkumar2212'],[<Mail size={19}/>,'Email','mailto:praveensky2006@gmail.com']].map(([symbol,title,url])=><a key={title as string} href={url as string} target="_blank" rel="noopener noreferrer">{symbol}<span>{title}</span><ExternalLink size={14}/></a>)}</div>;
 if(id==='terminal')return <Terminal open={open} theme={theme} setTheme={setTheme}/>;
 if(id==='settings')return <div className="xp-preferences"><h2>Display Properties</h2><label>Desktop theme<select value={theme} onChange={e=>setTheme(e.target.value as Theme)}>{themes.map(t=><option value={t} key={t}>{t==='luna'?'XP Luna Blue':t==='olive'?'XP Olive Green':t==='silver'?'XP Silver':'Accessible Dark'}</option>)}</select></label><label>3D graphics quality<select value={quality} onChange={e=>setQuality(e.target.value as Quality)}>{['low','medium','high'].map(t=><option key={t}>{t}</option>)}</select></label><label className="xp-switch"><input type="checkbox" checked={!paused} onChange={e=>setPaused(!e.target.checked)}/> 3D animation enabled</label><label className="xp-switch"><input type="checkbox" checked={autoRotate} onChange={e=>setAutoRotate(e.target.checked)}/> Auto-rotate objects</label><label className="xp-switch"><input type="checkbox" checked={reducedMotion} onChange={e=>setReducedMotion(e.target.checked)}/> Reduce motion</label><div className="xp-actions"><button onClick={()=>{setTheme('luna');setQuality('medium');setPaused(false);setAutoRotate(true);setReducedMotion(false)}}>Restore defaults</button></div></div>;
 return <div className="xp-recycle"><h2>Recycle Bin — Explorations</h2><p>This is a non-destructive archive concept. No GitHub files or repositories can be deleted here.</p><p>Browse experiments and earlier work through the full repository list.</p>{link('https://github.com/praveeneyyy?tab=repositories','View public project archive')}</div>;
 }
 return <div className={'xp-desktop xp-theme-'+theme+(reducedMotion?' xp-motion-off':'')} onClick={()=>menu&&setMenu(false)}>
 <div className="xp-cloud cloud-a"/><div className="xp-cloud cloud-b"/><div className="xp-hill hill-back"/><div className="xp-hill hill-front"/>
 <div className="xp-shortcuts">{allWindows.map(id=><button key={id} onDoubleClick={()=>open(id)} onClick={()=>open(id)} aria-label={'Open '+names[id]} className="xp-shortcut"><span aria-hidden="true">{icons[id]}</span><small>{id==='about'?'My Computer':id==='projects'?'My Documents':id==='three'?'3D Explorer':id==='skills'?'Control Panel':id==='activity'?'GitHub Activity':id==='ai-lab'?'AI Laboratory':id==='contact'?'Network':id==='terminal'?'Terminal':id==='settings'?'Settings':'Recycle Bin'}</small></button>)}</div>
 {windows.filter(w=>!w.minimized).map(w=><section key={w.id} role="dialog" aria-label={names[w.id]} className={'xp-window'+(w.maximized?' is-maximized':'')} style={w.maximized?{zIndex:w.z}:{left:w.x,top:w.y,zIndex:w.z}} onPointerDown={()=>{if(w.z!==top-1)focus(w.id)}}>
 <div className="xp-titlebar" onPointerDown={e=>drag(e,w.id)} onDoubleClick={()=>maximize(w.id)}><span>{icons[w.id]} {names[w.id]}</span><div className="xp-windowcontrols"><button onClick={()=>minimize(w.id)} aria-label={'Minimize '+names[w.id]}><Minus size={13}/></button><button onClick={()=>maximize(w.id)} aria-label={'Maximize or restore '+names[w.id]}><Maximize2 size={12}/></button><button className="xp-close" onClick={()=>close(w.id)} aria-label={'Close '+names[w.id]}><X size={14}/></button></div></div>
 <div className="xp-menubar">Praveen OS <span className="xp-menubar-right">{w.id==='projects'?'Project Explorer':w.id==='three'?'3D Viewer':'Application'}</span></div>
 <div className="xp-windowbody">{display(w.id)}</div><div className="xp-status">Ready <span>Praveen OS 2.0</span></div></section>)}
 {selectedProject&&<div className="xp-detail-overlay" role="presentation" onClick={()=>setSelectedProject(null)}><section className="xp-detail-window" role="dialog" aria-modal="true" aria-label={selectedProject.name} onClick={e=>e.stopPropagation()}><div className="xp-titlebar"><span>📂 {selectedProject.name}</span><div className="xp-windowcontrols"><button className="xp-close" onClick={()=>setSelectedProject(null)} aria-label="Close project details"><X size={16}/></button></div></div><div className="xp-windowbody"><ProjectDetail project={selectedProject} sceneProps={sceneProps}/></div></section></div>}
 <div className="xp-taskbar"><button className="xp-start" aria-label="Start menu" aria-expanded={menu} onClick={e=>{e.stopPropagation();setMenu(v=>!v)}}><span className="xp-logo">⊞</span> start</button><div className="xp-running">{windows.map(w=><button key={w.id} aria-label={names[w.id]} aria-pressed={!w.minimized&&w.z===Math.max(...windows.filter(t=>!t.minimized).map(t=>t.z))} onClick={()=>toggleTask(w.id)}>{icons[w.id]} {names[w.id].split(' — ')[0]}</button>)}</div><button className="xp-tray" title="Open settings" onClick={()=>open('settings')}><SettingsIcon size={14}/> {clock}</button></div>
 {menu&&<div className="xp-startmenu" onClick={e=>e.stopPropagation()}><div className="xp-starthead"><span className="xp-avatar">P</span><b>S Praveen Kumar</b></div><div className="xp-menuitems">{allWindows.map(id=><button key={id} onClick={()=>open(id)}><span>{icons[id]}</span>{names[id]}</button>)}</div><div className="xp-startfoot"><button onClick={()=>{setWindows([]);setMenu(false)}}><Power size={15}/> Close windows</button><button onClick={()=>{setWindows([{id:'about',x:124,y:66,z:1,minimized:false,maximized:false}]);setMenu(false);setSelectedProject(null)}}><RotateCcw size={15}/> Reset desktop</button></div></div>}
 <span className="xp-desktop-credit">Unofficial Windows XP-inspired portfolio · Click an icon to explore</span>
 </div>;
};
