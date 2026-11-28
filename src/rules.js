/* ================= rules: pure game logic, no DOM except the preview reset in endTurn ================= */
function rng(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

function genSystem(seed){
  const r=rng(seed), n=7+Math.floor(r()*3), names=NAMES.slice();
  for(let i=names.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[names[i],names[j]]=[names[j],names[i]];}
  const types=[];
  for(let i=0;i<n;i++){
    const x=r();
    if(i<2) types.push(x<0.6?'volcanic':'rocky');
    else if(i<n/2) types.push(x<0.5?'rocky':x<0.8?'icy':'volcanic');
    else types.push(x<0.55?'icy':'rocky');
  }
  const count=t=>types.filter(x=>x===t).length;
  if(count('icy')<2){types[n-1]='icy';types[n-3]='icy';}
  if(count('rocky')<2){types[1]='rocky';types[n-2]='rocky';}
  if(count('volcanic')<1){types[0]='volcanic';}
  const moons=types.map((type,i)=>{
    const rad=175+i*(209/(n-1))+((i===0||i===n-1)?0:(r()-0.5)*8);
    return {name:names[i],type,r:rad,a0:r()*TAU,period:Math.round(12*Math.pow(rad/175,1.35)),size:6.5+r()*4.5,belt:rad<BELT};
  });
  const icyOuter=moons.map((m,i)=>i).filter(i=>moons[i].type==='icy'&&i>=n/2);
  const icyAny=moons.map((m,i)=>i).filter(i=>moons[i].type==='icy');
  const pool=icyOuter.length?icyOuter:icyAny;
  const home=pool[Math.floor(r()*pool.length)];
  let best=-1;
  moons.forEach((m,i)=>{if(m.type==='rocky'&&(best<0||Math.abs(m.r-moons[home].r)<Math.abs(moons[best].r-moons[home].r)))best=i;});
  if(best>=0) moons[best].a0=moons[home].a0+(r()-0.5)*0.5;
  return {moons,home};
}
function genStars(seed){const r=rng(seed^0x9e3779b9);stars=[];for(let i=0;i<150;i++)stars.push([r()*SIZE,r()*SIZE,r()*1.2+0.3,r()*0.5+0.15]);}

function newGame(seed){
  const sys=genSystem(seed),M=sys.moons,home=sys.home;
  const icy=M.map((m,i)=>i).filter(i=>M[i].type==='icy'&&i!==home).sort((a,b)=>Math.abs(M[b].r-M[home].r)-Math.abs(M[a].r-M[home].r));
  const foe=icy[0];M[foe].a0=M[home].a0+Math.PI;
  const rocky=M.map((m,i)=>i).filter(i=>M[i].type==='rocky');
  const mine=rocky.slice().sort((a,b)=>Math.abs(M[a].r-M[home].r)-Math.abs(M[b].r-M[home].r))[0];
  const theirs=rocky.filter(i=>i!==mine).sort((a,b)=>Math.abs(M[a].r-M[foe].r)-Math.abs(M[b].r-M[foe].r))[0];
  if(theirs!==undefined)M[theirs].a0=M[foe].a0+0.3;
  const mk=()=>{const g=Array(16).fill(null);g[5]='reactor';g[6]='extractor';g[2]='habitation';return g;};
  S={v:4,seed,t:0,moons:M,habs:[{moon:home,grid:mk(),owner:0,cut:0},{moon:foe,grid:mk(),owner:1,cut:0}],lanes:[],res:{fuel:12,vol:14,met:34,rare:0},ai:{fuel:12,vol:14,met:34,rare:0},orders:ORDERS,sel:home,tool:'extractor',cell:null,preview:0,streak:[0,0],over:null,log:[],range:230,speed:1,flash:''};
  log('You start at '+M[home].name+'. A rival starts at '+M[foe].name+'. Hold more than half the moons to win.','sum');
}
function log(text,kind){S.log.unshift({t:S.t,text,kind:kind||''});if(S.log.length>40)S.log.length=40;}

/* ---------- rules ---------- */
function moonPos(i,t){const m=S.moons[i],a=m.a0+TAU/m.period*S.speed*t;return [C+m.r*Math.cos(a),C+m.r*Math.sin(a)];}
function dist(i,j,t){const p=moonPos(i,t),q=moonPos(j,t);return Math.hypot(p[0]-q[0],p[1]-q[1]);}
function habAt(i){return S.habs.find(h=>h.moon===i);}
function nb(idx){const r=idx>>2,c=idx&3,o=[];if(r>0)o.push(idx-4);if(r<3)o.push(idx+4);if(c>0)o.push(idx-1);if(c<3)o.push(idx+1);return o;}
function cellInfo(h,idx){
  const type=h.grid[idx];if(!type)return null;
  const n=nb(idx),m=S.moons[h.moon];
  const needs=type==='extractor'||type==='skimmer'||type==='dock'||type==='weapons';
  const powered=!needs||n.some(k=>h.grid[k]==='reactor');
  const habs=n.filter(k=>h.grid[k]==='habitation').length;
  const out={};
  if(powered&&type==='extractor'){const y=TYPES[m.type].yields;Object.keys(y).forEach((k,ix)=>{out[k]=y[k]+(ix===0?habs:0);});}
  if(powered&&type==='skimmer'&&m.belt)out.fuel=4+habs;
  return {type,powered,out};
}
function habStats(h){
  const prod={fuel:0,vol:0,met:0,rare:0},use={fuel:0,vol:0};let docks=0,shields=0,unpowered=0,guns=0;
  for(let i=0;i<16;i++){const c=cellInfo(h,i);if(!c)continue;
    if(c.type==='reactor')use.fuel++;
    if(c.type==='habitation')use.vol++;
    if(c.type==='shield')shields++;
    if(c.type==='dock'&&c.powered)docks++;
    if(c.type==='weapons'&&c.powered)guns++;
    if(!c.powered)unpowered++;
    for(const k in c.out)prod[k]+=c.out[k];
  }
  const halved=S.moons[h.moon].belt&&shields<3;
  if(halved)for(const k in prod)prod[k]=Math.floor(prod[k]/2);
  return {prod,use,docks,shields,unpowered,halved,guns};
}
function habRange(h){return S.range*(1+0.2*Math.min(2,habStats(h).docks));}
function laneRange(l){return Math.max(habRange(habAt(l.a)),habRange(habAt(l.b)));}
function laneOn(l,t){return true;}
function laneCostOf(l,t){return Math.max(1,Math.round(dist(l.a,l.b,t)/110))+((S.moons[l.a].belt||S.moons[l.b].belt)?1:0);}
function capOf(o){return S.habs.find(h=>h.owner===o);}
function resOf(o){return o?S.ai:S.res;}
function laneLive(l,t){return !(l.raid>0)&&laneOn(l,t);}
function laneGuarded(l,t){return dist(l.a,l.b,t)<=0.6*laneRange(l)&&(habStats(habAt(l.a)).guns>0||habStats(habAt(l.b)).guns>0);}
function connectedAt(t,o){
  o=o||0;const c=capOf(o);if(!c)return new Set();
  const start=c.moon,seen=new Set([start]),q=[start];
  while(q.length){const x=q.pop();for(const l of S.lanes){if(l.owner!==o||(l.a!==x&&l.b!==x))continue;const y=l.a===x?l.b:l.a;if(seen.has(y)||!laneLive(l,t))continue;seen.add(y);q.push(y);}}
  return seen;
}
function turnCalc(t,o){
  o=o||0;const con=connectedAt(t,o),prod={fuel:0,vol:0,met:0,rare:0},use={fuel:0,vol:0};
  for(const h of S.habs){if(h.owner!==o||!con.has(h.moon))continue;const s=habStats(h);for(const k in prod)prod[k]+=s.prod[k];use.fuel+=s.use.fuel;use.vol+=s.use.vol;}
  let laneCost=0;
  for(const l of S.lanes)if(l.owner===o&&con.has(l.a)&&con.has(l.b)&&laneLive(l,t))laneCost+=laneCostOf(l,t);
  const brown=resOf(o).fuel+prod.fuel<use.fuel||resOf(o).vol+prod.vol<use.vol+laneCost;
  if(brown){prod.vol=Math.floor(prod.vol/2);prod.met=Math.floor(prod.met/2);prod.rare=Math.floor(prod.rare/2);}
  const net={fuel:prod.fuel-use.fuel,vol:prod.vol-use.vol-laneCost,met:prod.met+1,rare:prod.rare};
  return {con,prod,use,laneCost,brown,net};
}
function canPay(c,r){r=r||S.res;for(const k in c)if(r[k]<c[k])return false;return true;}
function pay(c,r){r=r||S.res;for(const k in c)r[k]-=c[k];}
function costStr(c){return Object.keys(c).map(k=>c[k]+' '+RN[k]).join(', ');}
function foundCost(i,o){const m=S.moons[i],n=S.habs.filter(h=>h.owner===(o||0)).length;return {met:10+6*(n-1),vol:Math.round(4+10*Math.max(0,(300-m.r)/125))};}
function launchFrom(i,t,con,o){o=o||0;let best=null;for(const h of S.habs){if(h.owner!==o||(con&&!con.has(h.moon)))continue;const d=dist(h.moon,i,t);if(d<=habRange(h)&&(!best||d<best.d))best={h,d};}return best;}
function windowInfo(i){
  const con=connectedAt(S.t),open=!!launchFrom(i,S.t,con);
  for(let k=1;k<=LOOK;k++){if(!!launchFrom(i,S.t+k,con)!==open)return {open,k};}
  return {open,k:null};
}
function foundCheck(i){
  const cost=foundCost(i);
  if(habAt(i))return {ok:false,why:'This moon is taken.',cost};
  const w=windowInfo(i);
  if(!w.open)return {ok:false,why:w.k?'Out of reach. A launch window opens in '+w.k+(w.k===1?' turn.':' turns.'):'Out of reach for the next '+LOOK+' turns. Build closer first, or add docks.',cost};
  if(S.orders<1)return {ok:false,why:'No orders left this turn.',cost};
  if(!canPay(cost))return {ok:false,why:'Not enough resources: needs '+costStr(cost)+'.',cost};
  return {ok:true,cost,w};
}

/* ---------- actions ---------- */
function found(i){
  const c=foundCheck(i);if(!c.ok){S.flash=c.why;return;}
  const from=launchFrom(i,S.t,connectedAt(S.t)).h;
  pay(c.cost);S.orders--;
  const grid=Array(16).fill(null);grid[5]='reactor';
  S.habs.push({moon:i,grid,owner:0,cut:0});S.lanes.push({a:from.moon,b:i,owner:0,raid:0});
  log('Founded a habitat at '+S.moons[i].name+', linked to '+S.moons[from.moon].name+'.','good');
}
function hasLane(a,b){return S.lanes.some(l=>(l.a===a&&l.b===b)||(l.a===b&&l.b===a));}
function link(a,b){
  if(a===b||!habAt(a)||!habAt(b)||habAt(a).owner!==0||habAt(b).owner!==0||hasLane(a,b))return;
  if(S.orders<1){S.flash='No orders left this turn.';return;}
  S.orders--;S.lanes.push({a,b,owner:0,raid:0});
  const on=laneOn(S.lanes[S.lanes.length-1],S.t);
  log('Lane drawn: '+S.moons[a].name+' to '+S.moons[b].name+(on?'.':'. Out of range for now, it wakes when they come close.'),on?'good':'');
}
function unlink(a,b){S.lanes=S.lanes.filter(l=>!((l.a===a&&l.b===b)||(l.a===b&&l.b===a)));log('Lane dropped: '+S.moons[a].name+' to '+S.moons[b].name+'.');}
function build(h,idx){
  const type=S.tool,m=MODS[type];
  if(h.grid[idx]){S.cell=idx;return;}
  if(type==='skimmer'&&!S.moons[h.moon].belt){S.flash='Skimmers only work from low orbits, inside the radiation belt.';return;}
  if(S.orders<1){S.flash='No orders left this turn.';return;}
  if(!canPay(m.cost)){S.flash='Not enough resources: '+m.name+' needs '+costStr(m.cost)+'.';return;}
  pay(m.cost);S.orders--;h.grid[idx]=type;S.cell=idx;
}
function raidCheck(l,o){
  if(l.raid>0)return 'Already raided.';
  if(!laneOn(l,S.t))return 'That lane is dormant.';
  if(laneGuarded(l,S.t))return 'Guarded by defences while it is this short.';
  const con=connectedAt(S.t,o);
  if(!S.habs.some(h=>h.owner===o&&con.has(h.moon)&&habStats(h).docks>0&&Math.min(dist(h.moon,l.a,S.t),dist(h.moon,l.b,S.t))<=habRange(h)))return 'Needs one of your connected habitats with a dock within reach.';
  if(resOf(o).vol<3)return 'Needs 3 volatiles.';
  return '';
}
function raid(l,o){resOf(o).vol-=3;l.raid=4;const nm=S.moons[l.a].name+' to '+S.moons[l.b].name;
  log(o?'The rival raids your lane '+nm+'. It is cut for 4 turns.':'You raid the rival lane '+nm+'. It is cut for 4 turns.',o?'warn':'good');}
function captureCheck(h,o){
  if(h.cut<HOLD)return 'Cut off for '+h.cut+' of '+HOLD+' turns.';
  if(!launchFrom(h.moon,S.t,connectedAt(S.t,o),o))return 'Out of reach of your connected habitats.';
  if(resOf(o).met<6)return 'Needs 6 metals.';
  return '';
}
function capture(h,o){
  const from=launchFrom(h.moon,S.t,connectedAt(S.t,o),o).h;resOf(o).met-=6;
  S.lanes=S.lanes.filter(l=>l.a!==h.moon&&l.b!==h.moon);h.owner=o;h.cut=0;S.lanes.push({a:from.moon,b:h.moon,owner:o,raid:0});
  log((o?'The rival seizes ':'You seize ')+S.moons[h.moon].name+'.',o?'warn':'good');
}
const PLAN=[[6,'extractor'],[4,'extractor'],[1,'extractor'],[0,'habitation'],[2,'habitation'],[9,'dock'],[10,'reactor'],[14,'extractor'],[11,'weapons']];
const PLANB=[[3,'shield'],[7,'shield'],[15,'shield'],[6,'skimmer'],[4,'extractor'],[1,'extractor'],[0,'habitation'],[9,'dock']];
function aiTurn(o){
  o=o===undefined?1:o;const R=resOf(o),e=1-o,who=o?'The rival':'Gold';let orders=ORDERS;
  for(let guard=0;guard<8&&orders>0;guard++){
    const con=connectedAt(S.t,o);let done=false;
    for(const h of S.habs){if(h.owner===e&&!captureCheck(h,o)){capture(h,o);done=true;break;}}
    if(!done){
      let best=null;
      S.moons.forEach((m,i)=>{if(habAt(i))return;const c=foundCost(i,o);if(!canPay(c,R))return;const f=launchFrom(i,S.t,con,o);if(!f)return;
        const have=S.habs.filter(h=>h.owner===o&&S.moons[h.moon].type===m.type).length,score=(m.type==='rocky'?3:m.type==='volcanic'?2:1)-have*1.5-(m.belt?0.5:0);
        if(!best||score>best.score)best={i,score,c,f};});
      if(best){pay(best.c,R);const g=Array(16).fill(null);g[5]='reactor';S.habs.push({moon:best.i,grid:g,owner:o,cut:0});S.lanes.push({a:best.f.h.moon,b:best.i,owner:o,raid:0});
        log(who+' founds a habitat at '+S.moons[best.i].name+'.',o?'warn':'');done=true;}
    }
    if(!done&&S.t>=10&&R.vol>=9&&!S.lanes.some(x=>x.owner===e&&x.raid>0)){const l=S.lanes.find(x=>x.owner===e&&!raidCheck(x,o));if(l){raid(l,o);done=true;}}
    if(!done){
      const mine=S.habs.filter(h=>h.owner===o&&con.has(h.moon)).sort((a,b)=>a.grid.filter(Boolean).length-b.grid.filter(Boolean).length);
      for(const h of mine){const plan=S.moons[h.moon].belt?PLANB:PLAN,step=plan.find(p=>!h.grid[p[0]]);if(!step)continue;
        const c=MODS[step[1]].cost;if(!canPay(c,R))continue;pay(c,R);h.grid[step[0]]=step[1];done=true;break;}
    }
    if(!done){
      const mine=S.habs.filter(h=>h.owner===o);
      outer:for(const a of mine)for(const b of mine){if(a.moon>=b.moon||hasLane(a.moon,b.moon))continue;
        if(dist(a.moon,b.moon,S.t)<=habRange(a)*0.8){S.lanes.push({a:a.moon,b:b.moon,owner:o,raid:0});done=true;break outer;}}
    }
    if(!done)break;orders--;
  }
}
function moonCount(o,t){const con=connectedAt(t,o);return S.habs.filter(h=>h.owner===o&&con.has(h.moon)).length;}
function target(){return Math.floor(S.moons.length/2)+1;}
function endTurn(){
  if(S.over)return;
  const before=new Map(S.lanes.map(l=>[l,laneOn(l,S.t)])),conB=connectedAt(S.t,0);
  aiTurn();
  S.t++;const c=turnCalc(S.t,0),ca=turnCalc(S.t,1);
  for(const k in S.res){S.res[k]=Math.max(0,S.res[k]+c.net[k]);S.ai[k]=Math.max(0,S.ai[k]+ca.net[k]);}
  for(const l of S.lanes){const nm=S.moons[l.a].name+' to '+S.moons[l.b].name;
    if(l.owner===0&&before.has(l)){const now=laneOn(l,S.t),was=before.get(l);
      if(was&&!now)log('Lane '+nm+' stretched out of range and went dormant.','warn');
      if(!was&&now)log('Lane '+nm+' is back in range.','good');}
    if(l.raid>0){l.raid--;if(l.raid>0&&laneGuarded(l,S.t))l.raid=0;if(!l.raid)log('The raid on lane '+nm+' is over.',l.owner?'':'good');}}
  const con=[connectedAt(S.t,0),connectedAt(S.t,1)];
  for(const h of S.habs){const is=con[h.owner].has(h.moon),nm=S.moons[h.moon].name;h.cut=is?0:h.cut+1;
    if(h.owner===0){const was=conB.has(h.moon);
      if(was&&!is)log(nm+' is cut off from your network and stops producing.','warn');
      if(!was&&is)log(nm+' is reconnected.','good');
      if(h.cut===HOLD)log(nm+' has been cut off for '+HOLD+' turns. The rival can now seize it.','warn');}
    else if(h.cut===HOLD)log('The rival habitat at '+nm+' has been cut off for '+HOLD+' turns. You can seize it.','good');}
  if(c.brown)log('Short of fuel or volatiles: output is halved this turn.','warn');
  const parts=RES.map(r=>c.net[r.k]?(c.net[r.k]>0?'+':'')+c.net[r.k]+' '+r.short:'').filter(Boolean);
  log('Turn '+S.t+': '+(parts.length?parts.join(', '):'no change')+'.','sum');
  for(const o of [0,1])S.streak[o]=moonCount(o,S.t)>=target()?S.streak[o]+1:0;
  const w=S.streak[0]>=HOLD?0:S.streak[1]>=HOLD?1:null;
  if(w!==null){S.over={winner:w,t:S.t};log(w?'The rival holds the system. You lose on turn '+S.t+'.':'You hold the system. You win on turn '+S.t+'.',w?'warn':'good');}
  S.orders=ORDERS;S.preview=0;S.flash='';
  document.getElementById('preview').value=0;
  animate(S.t-1,S.t);
}

