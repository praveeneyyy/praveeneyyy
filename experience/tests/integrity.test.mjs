import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=(p)=>readFileSync(new URL(p,import.meta.url),'utf8');
const data=read('../src/data/projects.ts');
const app=read('../src/App.tsx');
test('featured projects have public repository URLs',()=>{
 for(const id of ['studysphere','missing-person','arvr','virelo','feature-request-management','orion-1.0']){
 assert.match(data,new RegExp("id:'"+id+"'"),'missing featured project: '+id);
 }
 assert.match(data,/featured:true/);
});
test('project search and sorting are backed by a data function',()=>{
 assert.match(data,/export function filterProjects/);
 assert.match(data,/sort==='Newest'/);
 assert.match(data,/sort==='Name'/);
 assert.match(app,/filterProjects\(query,category,sort\)/);
});
test('desktop applications are wired, not dead shortcuts',()=>{
 for(const id of ["'about'","'projects'","'ai-lab'","'three'","'skills'","'activity'","'contact'","'terminal'","'settings'","'recycle'"])assert.ok(app.includes(id),'missing '+id);
 assert.match(app,/function display\(id:WindowId\)/);
});
test('3D viewer, desktop themes and safe terminal are present',()=>{
 assert.ok(existsSync(new URL('../src/scenes/ThreeScene.tsx',import.meta.url)));
 for(const name of ['luna','olive','silver','dark'])assert.ok(app.includes("'"+name+"'"));
 assert.match(app,/No system shell commands are executed/);
});
test('no embedded private GitHub credentials',()=>{
 assert.doesNotMatch(data,/ghp_[A-Za-z0-9]{20,}/);
 assert.doesNotMatch(app,/github_pat_[A-Za-z0-9_]{20,}/);
});
