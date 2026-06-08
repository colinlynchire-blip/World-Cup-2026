
const SAVE_KEY = "worldCupGloryV2Save";

let state = freshState();

function freshState(){
  return {
    screen:'home', team:null, squad:[], xi:{}, formation:'4-3-3', style:'Balanced', captain:null,
    matchIndex:0, results:[], groupTables:{}, knockout:[], injuries:{}, morale:{}, lastRatings:[],
    eliminated:false, champion:null, news:[]
  };
}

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
function app(html){$('app').innerHTML = `<div class="wrap">${html}<div class="footer">World Cup Glory V2 — retro manager prototype. Upload these files over V1 to update your live GitHub Pages site.</div></div>`}
function save(){localStorage.setItem(SAVE_KEY, JSON.stringify(state))}
function clearSave(){localStorage.removeItem(SAVE_KEY); state=freshState(); home()}
function loadSave(){let s=localStorage.getItem(SAVE_KEY); if(s){state=JSON.parse(s); dashboard()}}

function home(){
 const hasSave = !!localStorage.getItem(SAVE_KEY);
 app(`<section class="hero">
  <h1>WORLD CUP<br>GLORY V2</h1>
  <p>Pick the XI. Set the tone. Watch the match engine decide your fate.</p>
  <div class="status">
    <div class="kpi">🧤 Starting XI</div><div class="kpi">💾 Save Game</div><div class="kpi">🎙️ Live Text</div><div class="kpi">⭐ Ratings</div><div class="kpi">🚑 Injuries</div>
  </div>
  ${hasSave ? '<button class="secondary" onclick="loadSave()">CONTINUE TOURNAMENT</button>' : ''}
  <button onclick="chooseNation()">START NEW TOURNAMENT</button>
  ${hasSave ? '<button class="danger" onclick="clearSave()">DELETE SAVE</button>' : ''}
 </section>`);
}

function findTeam(name){return TEAMS.find(t=>t.name===name) || {name, rating:74, players:genericPlayers(name)}}
function genericPlayers(name){
 return [
  {name:`${name} Keeper`,pos:'GK',atk:18,def:72,pas:68,ldr:70,sta:82,morale:70},
  {name:`${name} Centre Back`,pos:'DEF',atk:40,def:74,pas:70,ldr:72,sta:82,morale:70},
  {name:`${name} Full Back`,pos:'DEF',atk:60,def:72,pas:72,ldr:66,sta:84,morale:70},
  {name:`${name} Midfielder`,pos:'MID',atk:70,def:70,pas:74,ldr:70,sta:84,morale:70},
  {name:`${name} Playmaker`,pos:'MID',atk:74,def:62,pas:78,ldr:70,sta:82,morale:70},
  {name:`${name} Winger`,pos:'FWD',atk:76,def:45,pas:72,ldr:64,sta:84,morale:70},
  {name:`${name} Striker`,pos:'FWD',atk:78,def:42,pas:68,ldr:68,sta:82,morale:70}
 ];
}

function chooseNation(){
 let cards = TEAMS.map(t=>`<div class="card" onclick="selectNation('${t.id}')"><h3>${t.name}</h3><p class="small">Group ${t.group} · Rating ${t.rating}</p><span class="badge">${t.players.length} players</span></div>`).join('');
 app(`<section class="panel"><h2>Choose Your Nation</h2><p class="small">V2 prototype squads are editable in data.js.</p><div class="grid">${cards}</div></section>`);
}

function selectNation(id){
 state=freshState();
 state.team = TEAMS.find(t=>t.id===id);
 state.squad = state.team.players.map(p=>p.name);
 state.team.players.forEach(p=>{state.morale[p.name]=p.morale || 70});
 squadScreen();
}

function playerByName(n){return state.team.players.find(p=>p.name===n)}
function available(pos){return state.team.players.filter(p=>p.pos===pos && !state.injuries[p.name])}

function squadScreen(){
 let rows = state.team.players.map(p=>{
  let inj = state.injuries[p.name] ? ` <span class="badge">injured ${state.injuries[p.name]}</span>` : '';
  return `<tr class="${state.injuries[p.name]?'injured':''}"><td>${p.name}${inj}</td><td>${p.pos}</td><td>${p.atk}</td><td>${p.def}</td><td>${p.pas}</td><td>${p.ldr}</td><td>${p.sta}</td><td>${moraleBar(state.morale[p.name]||70)}</td></tr>`;
 }).join('');
 app(`<section class="panel"><h2>${state.team.name} Squad</h2>
 <p>Review your squad, then pick your starting XI.</p>
 <table class="table"><tr><th>Player</th><th>Pos</th><th>Atk</th><th>Def</th><th>Pas</th><th>Ldr</th><th>Sta</th><th>Morale</th></tr>${rows}</table>
 <button onclick="xiScreen()">PICK STARTING XI</button>
 <button class="ghost" onclick="chooseNation()">BACK</button></section>`);
}

function moraleBar(v){return `<div class="morale"><div style="width:${Math.max(0,Math.min(100,v))}%"></div></div>`}

function formationSlots(f){
 if(f==='4-4-2') return ['GK','DEF','DEF','DEF','DEF','MID','MID','MID','MID','FWD','FWD'];
 if(f==='4-2-3-1') return ['GK','DEF','DEF','DEF','DEF','MID','MID','MID','MID','MID','FWD'];
 if(f==='3-5-2') return ['GK','DEF','DEF','DEF','MID','MID','MID','MID','MID','FWD','FWD'];
 return ['GK','DEF','DEF','DEF','DEF','MID','MID','MID','FWD','FWD','FWD'];
}

function xiScreen(){
 let slots = formationSlots(state.formation);
 let html = slots.map((pos,i)=>{
  let options = state.team.players.filter(p=>p.pos===pos && !state.injuries[p.name]).map(p=>`<option value="${p.name}" ${state.xi[i]===p.name?'selected':''}>${p.name}</option>`).join('');
  return `<div class="slot"><label>${i+1}. ${pos}</label><select onchange="setXI(${i},this.value)"><option value="">Select...</option>${options}</select></div>`;
 }).join('');
 let picked = Object.values(state.xi).filter(Boolean);
 let unique = new Set(picked).size === picked.length;
 app(`<section class="panel"><h2>Starting XI</h2>
 <div class="status">
  <div class="kpi">Formation: <select onchange="changeFormation(this.value)"><option ${state.formation==='4-3-3'?'selected':''}>4-3-3</option><option ${state.formation==='4-2-3-1'?'selected':''}>4-2-3-1</option><option ${state.formation==='4-4-2'?'selected':''}>4-4-2</option><option ${state.formation==='3-5-2'?'selected':''}>3-5-2</option></select></div>
  <div class="kpi">Style: <select onchange="state.style=this.value;save()"><option ${state.style==='Balanced'?'selected':''}>Balanced</option><option ${state.style==='Attacking'?'selected':''}>Attacking</option><option ${state.style==='Defensive'?'selected':''}>Defensive</option><option ${state.style==='Counter Attack'?'selected':''}>Counter Attack</option></select></div>
 </div>
 <div class="xi">${html}</div>
 <p class="small">${!unique ? 'You have selected the same player twice.' : picked.length+'/11 selected.'}</p>
 <button onclick="captainScreen()" ${picked.length<11 || !unique ? 'disabled' : ''}>CONTINUE</button>
 <button class="ghost" onclick="squadScreen()">BACK</button>
 </section>`);
}
function setXI(i,val){state.xi[i]=val; save(); xiScreen()}
function changeFormation(f){state.formation=f; state.xi={}; save(); xiScreen()}

function captainScreen(){
 let picked = Object.values(state.xi);
 let options = picked.map(n=>`<option value="${n}" ${state.captain===n?'selected':''}>${n}</option>`).join('');
 app(`<section class="panel"><h2>Captain & Team Talk</h2>
 <div class="grid">
  <div class="card"><h3>Captain</h3><select id="captain">${options}</select><p class="small">Leadership gives a small morale and match-engine boost.</p></div>
  <div class="card"><h3>Style</h3><strong>${state.style}</strong><p class="small">Attacking creates more chances. Defensive reduces chaos. Counter Attack helps underdogs.</p></div>
 </div>
 <button onclick="beginTournament()">BEGIN WORLD CUP</button>
 <button class="ghost" onclick="xiScreen()">BACK</button>
 </section>`);
}

function beginTournament(){
 state.captain=$('captain').value;
 initTables();
 addNews(`${state.team.name} name ${state.captain} as captain.`);
 save();
 dashboard();
}

function initTables(){
 state.groupTables={};
 for(const [g, arr] of Object.entries(GROUPS)){
  state.groupTables[g] = {};
  arr.forEach(name=>state.groupTables[g][name]={P:0,W:0,D:0,L:0,GF:0,GA:0,GD:0,PTS:0});
 }
}

function addNews(txt){state.news.unshift(txt); state.news=state.news.slice(0,4)}

function dashboard(){
 tickInjuries();
 let group = state.team.group;
 let fixtures = groupFixtures(GROUPS[group]);
 let next = fixtures[state.matchIndex];
 let table = tableHtml(group);
 let xi = Object.values(state.xi).map(n=>`${n}${state.injuries[n]?' (injured)':''}`).join('\n');
 let news = state.news.length ? state.news.map(x=>'• '+x).join('\n') : '• Tournament build-up continues.';
 app(`<section class="panel"><h2>${state.team.name} HQ</h2>
 <div class="status">
  <div class="kpi">Formation: <strong>${state.formation}</strong></div>
  <div class="kpi">Style: <strong>${state.style}</strong></div>
  <div class="kpi">Captain: <strong>${state.captain}</strong></div>
 </div>
 <div class="grid"><div><h3>World Cup Daily</h3><div class="term">${news}</div></div><div><h3>Starting XI</h3><div class="term">${xi}</div><button class="ghost" onclick="xiScreen()">CHANGE XI</button></div></div>
 <h3>Group ${group}</h3>${table}
 <h3>Next Fixture</h3>
 <div class="term">${next ? next[0]+' v '+next[1] : 'Group complete. Time to check qualification.'}</div>
 ${next ? '<button onclick="playNextGroup()">SIMULATE MATCH</button>' : '<button onclick="finishGroup()">FINISH GROUP STAGE</button>'}
 <button class="danger" onclick="clearSave()">QUIT SAVE</button>
 </section>`);
 save();
}

function tickInjuries(){
 for(const n of Object.keys(state.injuries)){
  state.injuries[n]--;
  if(state.injuries[n]<=0){delete state.injuries[n]; addNews(`${n} is back in training.`)}
 }
}

function groupFixtures(arr){return [[arr[0],arr[1]],[arr[2],arr[3]],[arr[0],arr[2]],[arr[3],arr[1]],[arr[3],arr[0]],[arr[1],arr[2]]]}

function selectedPlayers(){
 return Object.values(state.xi).map(playerByName).filter(Boolean).filter(p=>!state.injuries[p.name]);
}

function teamPower(name){
 let t=findTeam(name);
 if(state.team && name===state.team.name){
   let ps = selectedPlayers();
   let atk = avg(ps.map(p=>p.atk)) + (state.style==='Attacking'?4:0) + (state.style==='Defensive'?-2:0);
   let def = avg(ps.map(p=>p.def)) + (state.style==='Defensive'?4:0) + (state.style==='Attacking'?-2:0);
   let pas = avg(ps.map(p=>p.pas));
   let morale = avg(ps.map(p=>state.morale[p.name]||70));
   let cap = playerByName(state.captain);
   let lead = cap ? cap.ldr/20 : 0;
   return {atk:atk+morale/30+lead, def:def+morale/35+lead, pas, rating:(atk+def+pas)/3};
 }
 return {atk:t.rating, def:t.rating, pas:t.rating, rating:t.rating};
}
function avg(arr){return arr.length ? arr.reduce((a,b)=>a+b,0)/arr.length : 70}

function sim(a,b,knockout=false){
 let A=teamPower(a), B=teamPower(b);
 let baseA = 0.9 + (A.atk-B.def)/22 + Math.random()*2.2;
 let baseB = 0.9 + (B.atk-A.def)/22 + Math.random()*2.2;
 let ag=Math.max(0,Math.floor(baseA)), bg=Math.max(0,Math.floor(baseB));
 if(knockout && ag===bg){ Math.random()>.5 ? ag++ : bg++; }
 let events = buildEvents(a,b,ag,bg,A,B);
 return {a,b,ag,bg,events, ratings:ratingsFor(a,b,ag,bg)};
}

function playerPool(team,posList){
 let t=findTeam(team);
 let ps = team===state.team?.name ? selectedPlayers() : t.players;
 let filtered = ps.filter(p=>posList.includes(p.pos));
 return filtered.length ? filtered : ps;
}
function randomFrom(arr){return arr[Math.floor(Math.random()*arr.length)]}

function buildEvents(a,b,ag,bg,A,B){
 let events=[];
 let minute=5;
 let total = 8 + Math.floor(Math.random()*8);
 for(let i=0;i<total;i++){
   minute += Math.floor(4+Math.random()*8);
   if(minute>90) minute=90;
   let attacking = Math.random() < (A.atk/(A.atk+B.atk)) ? a : b;
   let p1=randomFrom(playerPool(attacking,['MID','DEF']));
   let p2=randomFrom(playerPool(attacking,['MID','FWD']));
   let lines=[
    `${p1.name} wins possession.`,
    `${p1.name} looks up and finds ${p2.name}.`,
    `${attacking} are building patiently.`,
    `${p2.name} drives towards the box.`,
    `The crowd senses something.`
   ];
   events.push({min:minute,type:'text',line:randomFrom(lines)});
 }
 let addGoals=(team,goals)=>{
   for(let i=0;i<goals;i++){
     let m=Math.floor(8+Math.random()*82);
     let scorer=randomFrom(playerPool(team,['FWD','MID']));
     events.push({min:m,type:'goal',team,player:scorer.name,line:`GOAL! ${scorer.name} scores for ${team}!`});
   }
 }
 addGoals(a,ag); addGoals(b,bg);
 maybeInjury(events,a); maybeInjury(events,b);
 events.sort((x,y)=>x.min-y.min);
 return events;
}

function maybeInjury(events,team){
 if(team===state.team?.name && Math.random()<0.12){
   let fit=selectedPlayers();
   if(fit.length){
     let p=randomFrom(fit);
     state.injuries[p.name]=1+Math.floor(Math.random()*2);
     addNews(`${p.name} picked up an injury and could miss ${state.injuries[p.name]} match(es).`);
     events.push({min:Math.floor(20+Math.random()*60),type:'injury',line:`🚑 ${p.name} is injured. He cannot continue.`});
   }
 }
}

function ratingsFor(a,b,ag,bg){
 let ps = selectedPlayers();
 return ps.map(p=>{
   let base=6 + Math.random()*1.4;
   if(p.pos==='GK' || p.pos==='DEF') base += ag>bg ? .5 : (bg>ag ? -.3 : .1);
   if(p.pos==='FWD' || p.pos==='MID') base += ag*.18;
   if(p.name===state.captain) base += .15;
   return {name:p.name, pos:p.pos, rating:Math.max(4.8,Math.min(9.8,base)).toFixed(1)};
 }).sort((x,y)=>y.rating-x.rating);
}

function applyGroup(r){
 let A=state.groupTables[state.team.group][r.a], B=state.groupTables[state.team.group][r.b];
 A.P++;B.P++;A.GF+=r.ag;A.GA+=r.bg;B.GF+=r.bg;B.GA+=r.ag;A.GD=A.GF-A.GA;B.GD=B.GF-B.GA;
 if(r.ag>r.bg){A.W++;B.L++;A.PTS+=3}
 else if(r.bg>r.ag){B.W++;A.L++;B.PTS+=3}
 else {A.D++;B.D++;A.PTS++;B.PTS++}
 updateMorale(r);
}

function updateMorale(r){
 if(r.a!==state.team.name && r.b!==state.team.name) return;
 let won = (r.a===state.team.name && r.ag>r.bg) || (r.b===state.team.name && r.bg>r.ag);
 let lost = (r.a===state.team.name && r.ag<r.bg) || (r.b===state.team.name && r.bg<r.ag);
 Object.values(state.xi).forEach(n=>{
  state.morale[n]=Math.max(20,Math.min(100,(state.morale[n]||70)+(won?5:lost?-5:1)));
 });
 if(won) addNews(`${state.team.name} camp buzzing after victory.`);
 if(lost) addNews(`${state.team.name} face questions after defeat.`);
}

function playNextGroup(){
 let f=groupFixtures(GROUPS[state.team.group])[state.matchIndex];
 let r=sim(f[0],f[1],false);
 applyGroup(r); state.results.push(r); state.lastRatings=r.ratings; state.matchIndex++;
 save();
 matchReport(r,()=>dashboard());
}

function matchReport(r){
 let log = `${r.a} ${r.ag}-${r.bg} ${r.b}\n\n`;
 if(!r.events.length) log+='A tense goalless scrap. Proper tournament football.\n';
 r.events.forEach(e=>log+=`${e.min}'  ${e.line}\n`);
 let ratings = r.ratings?.length ? `<h3>Player Ratings</h3><table class="table"><tr><th>Player</th><th>Pos</th><th>Rating</th></tr>${r.ratings.map(x=>`<tr><td>${x.name}</td><td>${x.pos}</td><td><strong>${x.rating}</strong></td></tr>`).join('')}</table>` : '';
 app(`<section class="panel"><h2>Match Report</h2><div class="score">${r.a} ${r.ag}-${r.bg} ${r.b}</div><div class="term">${log}</div>${ratings}<button onclick="dashboard()">CONTINUE</button></section>`);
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
  app(`<section class="panel"><h2>Eliminated</h2><div class="term">Group ${state.team.group} finished.\n\n${state.team.name} finished ${pos}${suffix(pos)}.\n\nThe dream ends early.</div><button onclick="clearSave()">NEW TOURNAMENT</button></section>`);
 }
}
function suffix(n){return n===1?'st':n===2?'nd':n===3?'rd':'th'}
function knockoutIntro(pos){
 state.knockout=['Round of 32','Round of 16','Quarter Final','Semi Final','World Cup Final']; save();
 app(`<section class="panel"><h2>Qualified!</h2><div class="term">${state.team.name} finished ${pos}${suffix(pos)} in Group ${state.team.group}.\n\nWelcome to the knockouts.\nOne bad night and you're out.</div><button onclick="playKnockout()">ROUND OF 32</button></section>`);
}

function randomOpponent(){
 let names = Object.values(GROUPS).flat().filter(n=>n!==state.team.name);
 return randomFrom(names);
}
function playKnockout(){
 if(!state.knockout.length){champions(); return}
 tickInjuries();
 let round=state.knockout.shift();
 let opp=randomOpponent();
 let r=sim(state.team.name,opp,true);
 updateMorale(r); state.lastRatings=r.ratings; save();
 let won = r.ag>r.bg;
 let log = `${round}\n\n${r.a} ${r.ag}-${r.bg} ${r.b}\n\n`;
 r.events.forEach(e=>log+=`${e.min}'  ${e.line}\n`);
 let ratings = `<h3>Player Ratings</h3><table class="table"><tr><th>Player</th><th>Pos</th><th>Rating</th></tr>${r.ratings.map(x=>`<tr><td>${x.name}</td><td>${x.pos}</td><td><strong>${x.rating}</strong></td></tr>`).join('')}</table>`;
 if(won){
  app(`<section class="panel"><h2>${round}</h2><div class="score">${r.a} ${r.ag}-${r.bg} ${r.b}</div><div class="term">${log}\n${state.team.name} march on.</div>${ratings}<button onclick="${state.knockout.length?'dashboardKnockout()':'champions()'}">${state.knockout.length ? 'NEXT ROUND HQ' : 'LIFT THE TROPHY'}</button></section>`);
 } else {
  app(`<section class="panel"><h2>${round}</h2><div class="score">${r.a} ${r.ag}-${r.bg} ${r.b}</div><div class="term">${log}\nHeartbreak. The World Cup dream is over.</div>${ratings}<button onclick="clearSave()">NEW TOURNAMENT</button></section>`);
 }
}

function dashboardKnockout(){
 let next=state.knockout[0] || 'Final whistle';
 app(`<section class="panel"><h2>${state.team.name} Knockout HQ</h2>
 <div class="grid"><div><h3>World Cup Daily</h3><div class="term">${state.news.map(x=>'• '+x).join('\n') || '• Pressure is rising.'}</div></div><div><h3>Next Round</h3><div class="term">${next}</div><button class="ghost" onclick="xiScreen()">CHANGE XI</button></div></div>
 <button onclick="playKnockout()">PLAY ${next.toUpperCase()}</button></section>`);
}

function champions(){
 let share=`🏆 WORLD CUP GLORY V2\n\n${state.team.name} are world champions.\nFormation: ${state.formation}\nCaptain: ${state.captain}\n\nCan you do it?`;
 localStorage.removeItem(SAVE_KEY);
 app(`<section class="panel"><h2>WORLD CUP CHAMPIONS</h2><div class="score">🏆 ${state.team.name}</div><div class="term" id="share">${share}</div><button onclick="copyResult()">COPY RESULT</button><button onclick="home()">PLAY AGAIN</button></section>`);
}
function copyResult(){
 let txt=$('share').textContent;
 if(navigator.clipboard) navigator.clipboard.writeText(txt).then(()=>alert('Copied!')); else alert(txt);
}

home();
