const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const ctx=vm.createContext({});
for(const f of ['data/teams.js','data/menus.js','data/logos.js'])vm.runInContext(read(f),ctx);
const app=read('app.js');new vm.Script(app);vm.runInContext(app.split('const $=')[0],ctx);
const result=vm.runInContext(`({count:teams.length,unique:new Set(teams.map(t=>t.name)).size,valid:teams.every(t=>[4.5,5].includes(t.rating)&&['club','national'].includes(t.type)&&teamRoute(t).every(m=>m&&m.icon)&&(!t.alternateMenu||menus[t.alternateMenu])),draws:[1,5].every(n=>Array.from({length:1000},()=>drawTeams(teams,n)).every(a=>a.length===n&&new Set(a).size===n))})`,ctx);
assert.equal(result.count,result.unique);assert(result.valid);assert(result.draws);
console.log('OK:',result.count,'teams, menu paths, logos, and random draws');
