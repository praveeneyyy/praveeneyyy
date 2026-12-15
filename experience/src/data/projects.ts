export type Project = {
  id: string;
  name: string;
  category: 'AI & ML' | 'Full Stack' | 'Immersive' | 'Creative Tools';
  summary: string;
  challenge: string;
  engineering: string;
  technologies: string[];
  repo: string;
  demo?: string;
  featured?: boolean;
  updated: string;
  artifact: 'nodes' | 'vision' | 'atlas' | 'media' | 'flow' | 'orbit' | 'browser' | 'code';
  status: 'Source available' | 'Prototype';
};

const github = 'https://github.com/praveeneyyy/';
export const projects: Project[] = [
  {id:'studysphere',name:'StudySphere AI',category:'AI & ML',summary:'Collaborative study platform exploring RAG, agent workflows and study tools.',challenge:'Turn complex study resources into structured, searchable learning experiences.',engineering:'Document ingestion, retrieval-grounded tutoring, spaced-repetition workflows and agent orchestration are documented in the repository.',technologies:['Python','Next.js','FastAPI','RAG','LangGraph'],repo:github+'studysphere',demo:'https://studysphere-pied.vercel.app',featured:true,updated:'2026-06-18',artifact:'nodes',status:'Source available'},
  {id:'missing-person',name:'Missing Person AI',category:'AI & ML',summary:'Offline-first computer-vision matching research workbench.',challenge:'Support investigators in reviewing potential matches without treating similarity as definitive identity.',engineering:'Documents face detection, embeddings, ranking and human-in-the-loop review. Descriptions are project claims, not external certification.',technologies:['Python','OpenCV','FastAPI','Computer Vision'],repo:github+'missing-person',featured:true,updated:'2026-11-02',artifact:'vision',status:'Source available'},
  {id:'arvr',name:'Project Atlas / Medical AR-VR',category:'Immersive',summary:'Anatomical visualization and VR medical simulation exploration.',challenge:'Make complex anatomy easier to explore spatially.',engineering:'Unity/C# project documenting 3D anatomy, XR interaction and realistic training concepts; do not imply clinical validation.',technologies:['Unity','C#','OpenXR','3D'],repo:github+'arvr',featured:true,updated:'2026-11-02',artifact:'atlas',status:'Source available'},
  {id:'virelo',name:'VIRELO',category:'Full Stack',summary:'Media downloading, extraction and transcoding workstation.',challenge:'Coordinate media workflows across a web interface and server-side processing.',engineering:'FastAPI and FFmpeg pipeline with a React-based frontend as described in its repository.',technologies:['FastAPI','React','FFmpeg','yt-dlp'],repo:github+'virelo',featured:true,updated:'2026-11-11',artifact:'media',status:'Source available'},
  {id:'feature-request-management',name:'FeatureFlow',category:'Full Stack',summary:'Feature request tracking and review platform with user and admin roles.',challenge:'Collect and govern feedback with a clear stateful workflow.',engineering:'Documents Express, MongoDB, normalized duplicate detection, role-based authorization and request history.',technologies:['React','Express','MongoDB','RBAC'],repo:github+'feature-request-management',featured:true,updated:'2026-12-14',artifact:'flow',status:'Source available'},
  {id:'orion-1.0',name:'ORION 1.0',category:'Full Stack',summary:'National hackathon event and registration platform.',challenge:'Communicate competition details and support an event registration workflow.',engineering:'The repository documents Next.js, Supabase, payments and organizer tooling; operational status is not independently established.',technologies:['Next.js','TypeScript','Supabase'],repo:github+'orion-1.0',featured:true,updated:'2026-08-29',artifact:'orbit',status:'Source available'},
  {id:'studyplanner',name:'AI Study Planner',category:'AI & ML',summary:'Student productivity environment with scheduling and AI assistance.',challenge:'Unify academic planning, practice and contextual study support.',engineering:'Project specification includes spaced repetition, IDE tools and AI assistance.',technologies:['TypeScript','AI','Three.js'],repo:github+'studyplanner',updated:'2026-11-02',artifact:'nodes',status:'Prototype'},
  {id:'course_management_system',name:'Course Management System',category:'Full Stack',summary:'Course enrolment interface backed by a separate Spring Boot API.',challenge:'Manage instructor courses and student enrolment workflows.',engineering:'React frontend and Java backend repository with role-specific endpoints and deployment documentation.',technologies:['Java','Spring Boot','React'],repo:github+'course_management_system',demo:'https://coursemanagementsystem-opal.vercel.app',updated:'2026-12-15',artifact:'browser',status:'Source available'},
  {id:'clickity-click',name:'Clickity Click',category:'Creative Tools',summary:'An interactive camera-based photobooth application.',challenge:'Create a playful browser-based photo experience.',engineering:'React/Vite interface with browser capture and canvas-oriented interactions.',technologies:['React','Vite','Canvas'],repo:github+'clickity-click',updated:'2025-12-30',artifact:'media',status:'Source available'},
  {id:'Jarvis-Ai',name:'JARVIS AI',category:'AI & ML',summary:'Experimental personal assistant interface.',challenge:'Explore conversational desktop interaction.',engineering:'Assistant prototype; inspect repository before making claims about voice automation and model coverage.',technologies:['Python','AI'],repo:github+'Jarvis-Ai',updated:'2025-11-21',artifact:'nodes',status:'Prototype'},
  {id:'medtech-chatbot',name:'Medtech Chatbot',category:'AI & ML',summary:'Medical information chatbot exploration.',challenge:'Make information discoverable while avoiding clinical claims.',engineering:'Explores retrieval and generative interfaces; not a medical device.',technologies:['AI','RAG'],repo:github+'medtech-chatbot',updated:'2026-05-14',artifact:'vision',status:'Prototype'},
  {id:'DiabeTrack',name:'DiabeTrack',category:'AI & ML',summary:'Applied machine learning for diabetes risk exploration.',challenge:'Apply data-science workflows to a health-related dataset.',engineering:'Notebook-based classification experiments; predictions are not medical guidance.',technologies:['Python','Machine Learning'],repo:github+'DiabeTrack',updated:'2026-05-07',artifact:'nodes',status:'Prototype'},
  {id:'gesture-controlled-mouse',name:'Gesture-Controlled Mouse',category:'Creative Tools',summary:'Touchless mouse control using hand tracking.',challenge:'Translate camera landmarks into computer input.',engineering:'Python computer-vision tracking and gesture-to-cursor controls.',technologies:['Python','MediaPipe','OpenCV'],repo:github+'gesture-controlled-mouse',updated:'2025-11-10',artifact:'vision',status:'Source available'},
  {id:'pdf-studio',name:'PDF Studio',category:'Creative Tools',summary:'Browser-based document utility workspace.',challenge:'Simplify common PDF manipulation tasks.',engineering:'Document operations and approachable UI.',technologies:['Web','PDF'],repo:github+'pdf-studio',updated:'2026-07-05',artifact:'browser',status:'Source available'},
  {id:'Customer-Churn-Prediction-using-ML',name:'Customer Churn Predictor',category:'AI & ML',summary:'Classification experiment for customer attrition.',challenge:'Explore customer retention signals with machine learning.',engineering:'ML classification and inference interface.',technologies:['Python','scikit-learn'],repo:github+'Customer-Churn-Prediction-using-ML',updated:'2026-02-06',artifact:'flow',status:'Source available'}
];
export const categories = ['All', 'AI & ML', 'Full Stack', 'Immersive', 'Creative Tools'] as const;
export function filterProjects(query: string, category: string, sort: string) {
  const q=query.trim().toLowerCase();
  const items=projects.filter(p=>(category==='All'||p.category===category)&&[p.name,p.summary,p.category,p.technologies.join(' ')].join(' ').toLowerCase().includes(q));
  if(sort==='Newest')return [...items].sort((a,b)=>b.updated.localeCompare(a.updated));
  if(sort==='Name')return [...items].sort((a,b)=>a.name.localeCompare(b.name));
  return [...items].sort((a,b)=>Number(!!b.featured)-Number(!!a.featured));
}
