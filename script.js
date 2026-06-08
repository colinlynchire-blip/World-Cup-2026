
let state = {
  screen:'home', team:null, squad:[], formation:'4-3-3', style:'Balanced', captain:null,
  matchIndex:0, results:[], groupTables:{}, knockout:[], log:[], eliminated:false, champion:null
};

const GROUPS = {
 A:['Mexico','South Africa','Korea Republic','Czechia'],
 B:['Canada','USA','Qatar','Switzerland'],
 C:['Brazil','Scotland','Morocco','Haiti'],
 D:['England','Croatia','Ghana','Panama'],
 E:['Germany','Ecuador','Iran','New Zealand'],
 F:['Netherlands','Saudi Arabia','Senegal','Norway'],
 G:['Belgium','Egypt','Australia','Jamaica'],
 H:['Spain','Uruguay','Costa Rica','Tunisia'],
 I:['France','Colombia','Japan','Poland'],
 J:['Argentina','Algeria','Austria','Jordan'],
 K:['Portugal','Paraguay','Cameroon','Uzbekistan'],
 L:['Italy','Nigeria','Chile','Japan']
};

function $(id){return document.getElementById(id)}
function app(html){$('app').innerHTML = `<div class="wrap">${html}<div class="footer">World Cup Glory — retro manager prototype. Squad data is editable in data.js.</div></div>`}
function findTeam(name){return TEAMS.find(t=>t.name===name) || {name, rating:74, players:genericPlayers(name)}}
function genericPlayers(name){
 return [
  [`${name} Keeper`,'GK',72], [`${name} Centre Back`,'DEF',73], [`${name} Full Back`,'DEF',72],
  [`${name} Midfielder`,'MID',74], [`${name} Playmaker`,'MID',75], [`${name} Winger`,'FWD',74], [`${name} Striker`,'FWD',75]
 ];
}
function home(){
 app(`<section class="hero">
  <h1>WORLD CUP<br>GLORY</h1>
  <p>Pick your squad. Survive the groups. Conquer the world.</p>
  <div class="status">
    <div class="kpi">🏆 48-team style</div><div class="kpi">📋 Squad builder</div><div class="kpi">💻 CM 97/98 vibe</div><div class="kpi">⚽ Text match engine</div>
  </div>
  <button onclick="chooseNation()">START NEW TOURNAMENT</button>
 </section>`);
}
function chooseNation(){
 let cards = TEAMS.map(t=>`<div class="card" onclick="selectNation('${t.id}')"><h3>${t.name}</h3><p class="small">Group ${t.group} · Rating ${t.rating}</p><span class="badge">${t.players.length} starter players</span></div>`).join('');
 app(`<section class="panel"><h2>Choose Your Nation</h2><p class="small">Starter database for kick-off. We can expand every squad in data.js.</p><div class="grid">${cards}</div></section>`);
}
function selectNation(id){state.team = TEAMS.find(t=>t.id===id); state.squad=[]; state.captain=null; squadScreen();}
function squadScreen(){
 let groups = ['GK','DEF','MID','FWD'].map(pos=>{
  let rows = state.team.players.filter(p=>p[1]===pos).map(p=>{
   let checked = state.squad.includes(p[0])?'checked':'';
   return `<div class="card player"><label><input type="checkbox" ${checked} onchange="togglePlayer('${p[0]}')"> ${p[0]} <span class="badge">${p[1]}</span></label><strong>${p[2]}</strong></div>`;
  }).join('');
  return `<h3>${pos}</h3>${rows}`;
 }).join('');
 app(`<section class="panel"><h2>${state.team.name}: Select Your Squad</h2>
  <p>Pick up to 11 for the prototype. For Version 2 this becomes 23/26-man squad + starting XI.</p>
  <div class="status"><div class="kpi">Selected: <strong>${state.squad.length}/11</strong></div></div>
  ${groups}
  <button onclick="tacticsScreen()" ${state.squad.length<7?'disabled':''}>CONTINUE TO TACTICS</button>
  <button class="ghost" onclick="chooseNation()">BACK</button></section>`);
}
function togglePlayer(name){
 if(state.squad.includes(name)) state.squad = state.squad.filter(x=>x!==name);
 else if(state.squad.length<11) state.squad.push(name);
 squadScreen();
}
function tacticsScreen(){
 let players = state.squad.map(n=>`<option value="${n}">${n}</option>`).join('');
 app(`<section class="panel"><h2>Tactics Room</h2>
 <div class="grid">
  <div class="card"><h3>Formation</h3><select id="formation"><option>4-3-3</option><option>4-2-3-1</option><option>4-4-2</option><option>3-5-2</option></select></div>
  <div class="card"><h3>Style</h3><select id="style"><option>Balanced</option><option>Defensive</option><option>Attacking</option><option>Counter Attack</option></select></div>
  <div class="card"><h3>Captain</h3><select id="captain">${players}</select></div>
 </div>
 <h3>Selected Squad</h3>
 <div class="term">${state.squad.join('\n')}</div>
 <button onclick="beginTournament()">BEGIN WORLD CUP</button>
 <button class="ghost" onclick="squadScreen()">BACK</button>
 </section>`);
}
function beginTournament(){
 state.formation=$('formation').value; state.style=$('style').value; state.captain=$('captain').value;
 state.matchIndex=0; state.results=[]; state.eliminated=false; state.champion=null;
 initTables(); dashboard();
}
function initTables(){
 state.groupTables={};
 for(const [g, arr] of Object.entries(GROUPS)){
  state.groupTables[g] = {};
  arr.forEach(name=>state.groupTables[g][name]={P:0,W:0,D:0,L:0,GF:0,GA:0,GD:0,PTS:0});
 }
}
function dashboard(){
 let group = state.team.group;
 let fixtures = groupFixtures(GROUPS[group]);
 let next = fixtures[state.matchIndex];
 let table = tableHtml(group);
 app(`<section class="panel"><h2>${state.team.name} HQ</h2>
 <div class="status">
  <div class="kpi">Formation: <strong>${state.formation}</strong></div>
  <div class="kpi">Style: <strong>${state.style}</strong></div>
  <div class="kpi">Captain: <strong>${state.captain}</strong></div>
 </div>
 <h3>Group ${group}</h3>${table}
 <h3>Next Fixture</h3>
 <div class="term">${next ? next[0]+' v '+next[1] : 'Group complete. Time to check qualification.'}</div>
 ${next ? '<button onclick="playNextGroup()">SIMULATE MATCH</button>' : '<button onclick="finishGroup()">FINISH GROUP STAGE</button>'}
 </section>`);
}
function groupFixtures(arr){
 return [[arr[0],arr[1]],[arr[2],arr[3]],[arr[0],arr[2]],[arr[3],arr[1]],[arr[3],arr[0]],[arr[1],arr[2]]];
}
function strength(name){
 let t=findTeam(name); let base=t.rating||74;
 if(state.team && name===state.team.name){
  let selected = state.team.players.filter(p=>state.squad.includes(p[0]));
  let avg = selected.reduce((a,p)=>a+p[2],0)/(selected.length||1);
  base = (base+avg)/2;
  if(state.style==='Attacking') base += 1;
  if(state.style==='Defensive') base += .5;
  if(state.captain) base += 1;
 }
 return base;
}
function sim(a,b, knockout=false){
 let sa=strength(a), sb=strength(b);
 let ag=Math.max(0, Math.floor((Math.random()*2.2)+(sa-sb)/18+1));
 let bg=Math.max(0, Math.floor((Math.random()*2.2)+(sb-sa)/18+1));
 if(knockout && ag===bg){ Math.random()>.5 ? ag++ : bg++; }
 let events=[];
 let scorersA=scorers(a), scorersB=scorers(b);
 for(let i=0;i<ag;i++) events.push([Math.floor(8+Math.random()*82),a,scorersA[Math.floor(Math.random()*scorersA.length)]]);
 for(let i=0;i<bg;i++) events.push([Math.floor(8+Math.random()*82),b,scorersB[Math.floor(Math.random()*scorersB.length)]]);
 events.sort((x,y)=>x[0]-y[0]);
 return {a,b,ag,bg,events};
}
function scorers(team){
 let t=findTeam(team);
 let pool=t.players.filter(p=>p[1]==='FWD'||p[1]==='MID').map(p=>p[0]);
 return pool.length?pool:[team+' striker'];
}
function applyGroup(r){
 let A=state.groupTables[state.team.group][r.a], B=state.groupTables[state.team.group][r.b];
 A.P++;B.P++;A.GF+=r.ag;A.GA+=r.bg;B.GF+=r.bg;B.GA+=r.ag;A.GD=A.GF-A.GA;B.GD=B.GF-B.GA;
 if(r.ag>r.bg){A.W++;B.L++;A.PTS+=3}
 else if(r.bg>r.ag){B.W++;A.L++;B.PTS+=3}
 else {A.D++;B.D++;A.PTS++;B.PTS++}
}
function playNextGroup(){
 let f=groupFixtures(GROUPS[state.team.group])[state.matchIndex];
 let r=sim(f[0],f[1],false); applyGroup(r); state.results.push(r); state.matchIndex++;
 matchReport(r,()=>dashboard());
}
function matchReport(r,nextFn){
 let log = `${r.a} ${r.ag}-${r.bg} ${r.b}\n\n`;
 if(!r.events.length) log+='A tense goalless scrap. Proper tournament football.\n';
 r.events.forEach(e=>log+=`${e[0]}'  GOAL! ${e[2]} (${e[1]})\n`);
 app(`<section class="panel"><h2>Match Report</h2><div class="score">${r.a} ${r.ag}-${r.bg} ${r.b}</div><div class="term">${log}</div><button onclick="dashboard()">CONTINUE</button></section>`);
}
function tableHtml(g){
 let rows = Object.entries(state.groupTables[g]).sort((a,b)=>b[1].PTS-a[1].PTS || b[1].GD-a[1].GD || b[1].GF-a[1].GF);
 return `<table class="table"><tr><th>Team</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>PTS</th></tr>`+
 rows.map(([n,t])=>`<tr><td>${n}</td><td>${t.P}</td><td>${t.W}</td><td>${t.D}</td><td>${t.L}</td><td>${t.GD}</td><td><strong>${t.PTS}</strong></td></tr>`).join('')+
 `</table>`;
}
function finishGroup(){
 let rows = Object.entries(state.groupTables[state.team.group]).sort((a,b)=>b[1].PTS-a[1].PTS || b[1].GD-a[1].GD || b[1].GF-a[1].GF);
 let pos = rows.findIndex(x=>x[0]===state.team.name)+1;
 if(pos<=2){knockoutIntro(pos)} else {
  app(`<section class="panel"><h2>Eliminated</h2><div class="term">Group ${state.team.group} finished.\n\n${state.team.name} finished ${pos}${suffix(pos)}.\n\nThe dream ends early.</div><button onclick="home()">NEW TOURNAMENT</button></section>`);
 }
}
function suffix(n){return n===1?'st':n===2?'nd':n===3?'rd':'th'}
function knockoutIntro(pos){
 state.knockout=['Round of 32','Round of 16','Quarter Final','Semi Final','World Cup Final'];
 app(`<section class="panel"><h2>Qualified!</h2><div class="term">${state.team.name} finished ${pos}${suffix(pos)} in Group ${state.team.group}.\n\nWelcome to the knockouts.\nOne bad night and you're out.</div><button onclick="playKnockout()">ROUND OF 32</button></section>`);
}
function playKnockout(){
 if(!state.knockout.length){champions(); return}
 let round=state.knockout.shift();
 let opp=randomOpponent();
 let r=sim(state.team.name,opp,true);
 let won = r.ag>r.bg;
 let log = `${round}\n\n${r.a} ${r.ag}-${r.bg} ${r.b}\n\n`;
 r.events.forEach(e=>log+=`${e[0]}'  GOAL! ${e[2]} (${e[1]})\n`);
 if(won){
  app(`<section class="panel"><h2>${round}</h2><div class="score">${r.a} ${r.ag}-${r.bg} ${r.b}</div><div class="term">${log}\n${state.team.name} march on.</div><button onclick="playKnockout()">${state.knockout.length ? 'NEXT ROUND' : 'LIFT THE TROPHY'}</button></section>`);
 } else {
  app(`<section class="panel"><h2>${round}</h2><div class="score">${r.a} ${r.ag}-${r.bg} ${r.b}</div><div class="term">${log}\nHeartbreak. The World Cup dream is over.</div><button onclick="home()">NEW TOURNAMENT</button></section>`);
 }
}
function randomOpponent(){
 let names = Object.values(GROUPS).flat().filter(n=>n!==state.team.name);
 return names[Math.floor(Math.random()*names.length)];
}
function champions(){
 let share=`🏆 WORLD CUP GLORY\n\n${state.team.name} are world champions.\nManager mode complete.\nFormation: ${state.formation}\nCaptain: ${state.captain}\n\nCan you do it?`;
 app(`<section class="panel"><h2>WORLD CUP CHAMPIONS</h2><div class="score">🏆 ${state.team.name}</div><div class="term" id="share">${share}</div><button onclick="copyResult()">COPY RESULT</button><button onclick="home()">PLAY AGAIN</button></section>`);
}
function copyResult(){
 let txt=$('share').textContent;
 if(navigator.clipboard) navigator.clipboard.writeText(txt).then(()=>alert('Copied!'));
 else alert(txt);
}
home();
