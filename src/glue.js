
/* ================= interface and world ================= */
const P={
  fuel:'<circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9.5" ry="4"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)"/>',
  vol:'<path d="M12 2.8c3.6 4.6 6.2 7.9 6.2 11.4a6.2 6.2 0 0 1-12.4 0c0-3.5 2.6-6.8 6.2-11.4z"/><path d="M9 14.6a3.1 3.1 0 0 0 2.6 3"/>',
  met:'<path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>',
  rare:'<path d="M12 2.5l6.5 7-6.5 12-6.5-12z"/><path d="M5.5 9.5h13M12 2.5l-2.6 7 2.6 12 2.6-12z"/>',
  reactor:'<circle cx="12" cy="12" r="3.4"/><path d="M12 2.5v3.2M12 18.3v3.2M2.5 12h3.2M18.3 12h3.2M5.3 5.3l2.3 2.3M16.4 16.4l2.3 2.3M5.3 18.7l2.3-2.3M16.4 7.6l2.3-2.3"/>',
  extractor:'<path d="M7.5 3.5h9M12 3.5v8.5M8 12h8l-4 9z"/><path d="M4 21h4M16 21h4"/>',
  habitation:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="9.3" r="2.2"/><path d="M7.6 16.6c.5-2.3 2.2-3.6 4.4-3.6s3.9 1.3 4.4 3.6"/>',
  skimmer:'<path d="M2.5 15.5c4.5 4 14.5 4 19 0"/><path d="M12 3v9M8.3 8.6L12 12.3l3.7-3.7"/>',
  dock:'<circle cx="12" cy="4.6" r="1.8"/><path d="M12 6.4V21M7.5 10h9M4.5 14.5c.4 3.8 3.4 6.5 7.5 6.5s7.1-2.700 7.5-6.5"/>',
  weapons:'<path d="M12 2.8l7.5 3v5.6c0 4.600-3 8.200-7.500 9.800-4.500-1.600-7.500-5.200-7.500-9.800V5.800z"/><path d="M8.800 12l2.300 2.300 4.200-4.300"/>',
  shield:'<path d="M3.500 16a8.500 8.500 0 0 1 17 0"/><path d="M7 16a5 5 0 0 1 10 0"/><path d="M10.400 16a1.600 1.600 0 0 1 3.200 0M2.500 20h19"/>',
  link:'<path d="M9.500 14.500l5-5M8.500 10.500L6 13a3.500 3.500 0 0 0 5 5l2.500-2.500M15.500 13.500L18 11a3.500 3.500 0 0 0-5-5l-2.500 2.500"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  raid:'<circle cx="12" cy="12" r="6.500"/><path d="M12 2.500v5M12 16.500v5M2.500 12h5M16.500 12h5"/>',
  seize:'<path d="M6 21.500V3.500M6 4.500h12l-2.800 4 2.800 4H6"/>',
  rocket:'<path d="M12 2.800c3.200 2.700 4.200 6.700 3.600 12.200H8.400C7.800 9.500 8.800 5.500 12 2.800z"/><circle cx="12" cy="9.300" r="1.500"/><path d="M8.400 15l-2.400 3.200M15.600 15l2.400 3.200M12 17.500v4"/>',
  log:'<path d="M5 7h14M5 12h14M5 17h9"/>',
  lap:'<path d="M20 12a8 8 0 1 1-2.600-5.900"/><path d="M18 2.500v4h-4"/>',
  trash:'<path d="M5 7h14M9.500 7V4.500h5V7M7 7l.8 12.500h8.400L17 7"/>',
  bolt:'<path d="M13 3L6 13h5l-1 8 7-10h-5z"/>',
  star:'<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.800L12 16.800l-5.200 2.800 1-5.800-4.300-4.100 5.900-.8z"/>',
  hab:'<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="2"/><path d="M12 3.500v6.500M12 14v6.500M3.500 12H10M14 12h6.500"/>',
  belt:'<circle cx="12" cy="12" r="2"/><path d="M12 2.500v4M12 17.500v4M3.800 7.200l3.400 2M16.800 14.800l3.400 2M3.800 16.800l3.400-2M16.800 9.200l3.400-2"/>',
  go:'<circle cx="12" cy="12" r="9.500" stroke-dasharray="1 3.200"/><path d="M9.500 7.500l6.500 4.500-6.500 4.500z" fill="currentColor"/>',
  tilt:'<ellipse cx="12" cy="12" rx="9.500" ry="4.200"/><circle cx="12" cy="12" r="2.400"/>',
  plan:'<circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="5.600"/><circle cx="12" cy="12" r="2"/>',
  clock:'<circle cx="12" cy="12" r="8.500" stroke-dasharray="2.500 3"/><path d="M12 7v5l3.200 2"/>',
  cut:'<path d="M4 12h5M15 12h5M10.500 8l3 8"/>',
  sound:'<path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>',
  mute:'<path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>',
  menu:'<circle cx="12" cy="12" r="9.500"/><path d="M8 9.500h8M8 12h8M8 14.500h8"/>',
  order:'<path d="M12 4l8 8-8 8-8-8z"/>'
};
const I=(d,c)=>'<svg viewBox="0 0 24 24" fill="none" stroke="'+(c||'currentColor')+'" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="color:'+(c||'inherit')+'">'+d+'</svg>';
const RCOL={fuel:'var(--fuel)',vol:'var(--vol)',met:'var(--met)',rare:'var(--rare)'};
const OHEX=[0xf1dcae,0xff8f7a], OVAR=['var(--you)','var(--foe)'];
function resLine(o,sign){return RES.filter(r=>o[r.k]).map(r=>'<span class="c" style="color:'+RCOL[r.k]+'">'+I(P[r.k])+(sign&&o[r.k]>0?'+':'')+o[r.k]+'</span>').join('');}
function modColor(type,m){return type==='reactor'||type==='skimmer'?'var(--fuel)':type==='extractor'?RCOL[Object.keys(TYPES[m.type].yields)[0]]:type==='habitation'?'var(--good)':type==='dock'?'var(--met)':type==='weapons'?'var(--bad)':'var(--rare)';}

// lights and stations
scene.add(new THREE.AmbientLight(0x2a3550,0.5));
const dl=new THREE.DirectionalLight(0xfff6e6,1.35);dl.position.copy(SUN).multiplyScalar(1000);scene.add(dl);
const pearl=new THREE.MeshStandardMaterial({color:0xbdb9b0,metalness:0.35,roughness:0.42});
const bandMat=OHEX.map(c=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:1.1,metalness:0.4,roughness:0.3}));
const world=new THREE.Group();scene.add(world);
const labels=$('labels');
let moonMesh=[],arc=[],lbl=[],ghost=[],scr=[],selRing=null,marks=[];
const stn=new Map(),laneObj=[];
const reach=circle(1,0xf1dcae,0.42,scene);reach.visible=false;
const MAXP=600,pipGeo=new THREE.BufferGeometry();
pipGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(MAXP*3),3));pipGeo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(MAXP*3),3));
const pips=new THREE.Points(pipGeo,new THREE.PointsMaterial({map:GLOW,size:9,sizeAttenuation:false,transparent:true,opacity:0.95,depthWrite:false,blending:THREE.AdditiveBlending,vertexColors:true}));pips.frustumCulled=false;scene.add(pips);
// freighters: one instanced mesh for all lane traffic
const MAXF=260,frGeo=new THREE.CylinderGeometry(0.14,0.5,2.9,8);frGeo.rotateX(Math.PI/2);
const freight=new THREE.InstancedMesh(frGeo,new THREE.MeshStandardMaterial({color:0xf3f1ec,metalness:0.3,roughness:0.32,emissive:0x6b6250,emissiveIntensity:0.45}),MAXF);freight.frustumCulled=false;freight.count=0;scene.add(freight);
const fM=new THREE.Matrix4(),fQ=new THREE.Quaternion(),fS=new THREE.Vector3(),fD=new THREE.Vector3(),fR=new THREE.Vector3(),fP=new THREE.Vector3(),ZAX=new THREE.Vector3(0,0,1),YAX=new THREE.Vector3(0,1,0);
const tubeGeo=new THREE.CylinderGeometry(1,1,1,8,1,true);
function buildWorld(){
  while(world.children.length)world.remove(world.children[0]);
  fxReset();for(const v of stn.values())dropStation(v);stn.clear();
  while(laneObj.length){const l=laneObj.pop();scene.remove(l);scene.remove(l.userData.tube);}
  labels.innerHTML='';marks=[];
  moonMesh=S.moons.map((m,i)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(m.size,48,32),moonMat({type:m.type,seed:(S.seed%17)+i*3.7}));world.add(s);return s;});
  S.moons.forEach(m=>circle(m.r,0xcfd8ea,0.2,world));
  arc=S.moons.map(()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(33*3),3));
    const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xf1dcae,transparent:true,opacity:0.7,depthWrite:false}));l.visible=false;l.frustumCulled=false;world.add(l);return l;});
  lbl=S.moons.map(m=>{const d=document.createElement('div');d.className='lbl';d.innerHTML='<span>'+m.name+'</span><em>+</em>';labels.appendChild(d);return d;});
  ghost=S.moons.map(()=>{const d=document.createElement('div');d.className='ring ghost';d.hidden=true;labels.appendChild(d);return d;});
  selRing=document.createElement('div');selRing.className='ring';labels.appendChild(selRing);
  tutRing=document.createElement('div');tutRing.className='ring tut';tutRing.hidden=true;labels.appendChild(tutRing);
  scr=S.moons.map(()=>({x:0,y:0,r:0,vis:true}));
}
function syncWorld(){
  for(const [k,v] of stn){const h=habAt(k);if(!h){dropStation(v);stn.delete(k);}}
  for(const h of S.habs){const old=stn.get(h.moon);
    if(old&&(old.key===stationKey(h)||FX.defer.has(h.moon)))continue;
    const sv=station(h);scene.add(sv.g);stn.set(h.moon,sv);
    if(old){dropStation(old);sv.g.position.copy(old.g.position);sv.born=old.born;if(sv.mods>old.mods&&sv.owner===old.owner&&!FX.hide.has(h.moon))builtFx(sv,OHEX[h.owner]);}}
  while(laneObj.length<S.lanes.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));
    const l=new THREE.Line(g,new THREE.LineDashedMaterial({color:0xf1dcae,transparent:true,opacity:0.85,dashSize:1e6,gapSize:1,depthWrite:false}));l.frustumCulled=false;scene.add(l);
    const t=new THREE.Mesh(tubeGeo,new THREE.MeshBasicMaterial({color:0xf1dcae,transparent:true,opacity:0.2,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));t.frustumCulled=false;scene.add(t);l.userData.tube=t;laneObj.push(l);}
  while(laneObj.length>S.lanes.length){const l=laneObj.pop();scene.remove(l);scene.remove(l.userData.tube);}
  while(marks.length<S.lanes.length){const d=document.createElement('div');d.className='mk';d.hidden=true;labels.appendChild(d);marks.push({d,key:''});}
  while(marks.length>S.lanes.length)marks.pop().d.remove();
  for(const l of S.lanes)if(!laneBorn.has(l))laneBorn.set(l,FX.boot?-10:FX.now);
  FX.boot=false;
}
function ang(i,t){const m=S.moons[i];return m.a0+TAU/m.period*S.speed*t;}
function mpos(i,t,v){const a=ang(i,t),r=S.moons[i].r;return (v||new THREE.Vector3()).set(r*Math.cos(a),0,r*Math.sin(a));}

/* ---------- camera ---------- */
const cam={th:-1.15,ph:1.02,d:1100,mode:'tilt',to:null};
let tView=0,anim=null,armNew=false,demoClock=0;
function fitD(){return 430/(Math.tan(camera.fov*Math.PI/360)*Math.min(1,camera.aspect));}
function tiltK(){return camera.aspect<1?1.02:0.78;}
function setView(mode){cam.mode=mode;cam.to=mode==='plan'?{ph:0.02,d:fitD(),th:-Math.PI/2}:{ph:1.02,d:fitD()*tiltK(),th:cam.th};$('view').innerHTML=I(mode==='plan'?P.tilt:P.plan);}
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
window.addEventListener('resize',resize);
const selFocus={p:new THREE.Vector3(),zoom:0.5};
function animate(a,b){anim={a,b,t0:performance.now(),dur:window.matchMedia('(prefers-reduced-motion: reduce)').matches?1:1100};}

/* ---------- panels ---------- */
let resPrev=null;
function renderRes(){const c=turnCalc(S.t+1,0),prev=resPrev;resPrev=Object.assign({},S.res);
  $('res').innerHTML=RES.map(r=>'<div class="r'+(prev&&prev[r.k]!==S.res[r.k]?(S.res[r.k]>prev[r.k]?' up':' down'):'')+'" data-tip="'+r.name+': '+r.job+'. The small number is the change next turn.">'+I(P[r.k],RCOL[r.k])+'<b>'+S.res[r.k]+'</b><i class="'+(c.net[r.k]<0?'neg':'')+'">'+(c.net[r.k]>0?'+':'')+c.net[r.k]+'</i></div>').join('');}
function renderCtrl(){
  const con=[connectedAt(S.t,0),connectedAt(S.t,1)],n=[moonCount(0,S.t),moonCount(1,S.t)],T=target();
  const pp=S.moons.map((m,i)=>{const h=habAt(i),ok=h&&con[h.owner].has(i);return '<span class="pp" style="'+(h?'border-color:'+OC[h.owner]+';':'')+(ok?'background:'+OC[h.owner]+';box-shadow:0 0 8px '+OC[h.owner]:'')+'"></span>';}).join('');
  const goal=o=>'<span class="goal" style="color:'+OC[o]+'">'+[0,1,2].map(k=>'<em class="'+(S.streak[o]>k?'on':'')+'"></em>').join('')+'</span>';
  const el=$('ctrl');el.dataset.tip='Control of the system. Hold '+T+' connected moons for '+HOLD+' turns to win. Gold is you, coral is the rival, and the small dots count the turns held.';
  el.innerHTML='<b style="color:var(--you)">'+n[0]+'</b>'+goal(0)+'<div class="pips">'+pp+'</div>'+goal(1)+'<b style="color:var(--foe)">'+n[1]+'</b>';
}
function renderTurn(){$('turn').textContent=S.t;$('pout').textContent=S.preview?'+'+S.preview:'0';
  let s='';for(let i=0;i<ORDERS;i++)s+='<span class="'+(i<S.orders?'on':'')+'"></span>';$('orders').innerHTML=s;
  $('mutebtn').innerHTML=I(svol()+mvol()>0?P.sound:P.mute);renderVol();}
function renderUpcoming(){
  const items=[];
  for(const l of S.lanes){const nm=S.moons[l.a].name+' to '+S.moons[l.b].name,g=laneGuarded(l,S.t);
    if(!(habStats(habAt(l.a)).guns||habStats(habAt(l.b)).guns))continue;
    for(let k=1;k<=LOOK;k++){if(laneGuarded(l,S.t+k)!==g){const bad=l.owner?!g:g;items.push({k,v:l.a,icon:P.weapons,cls:bad?'bad':'ok',name:S.moons[l.a].name,text:(l.owner?'Rival lane ':'Your lane ')+nm+(g?' loses its guard':' is guarded again')+' in '+k+(k===1?' turn.':' turns.')});break;}}}
  S.moons.forEach((m,i)=>{if(habAt(i))return;const w=windowInfo(i);
    if(w.open)items.push({k:0,v:i,icon:P.rocket,cls:'ok',name:m.name,text:'A launch window to '+m.name+' is open'+(w.k?' for '+w.k+' more '+(w.k===1?'turn.':'turns.'):'.')});
    else if(w.k)items.push({k:w.k,v:i,icon:P.rocket,cls:'',name:m.name,text:'A launch window to '+m.name+' opens in '+w.k+(w.k===1?' turn.':' turns.')});});
  for(const h of S.habs)if(h.cut>0)items.push({k:0,v:h.moon,icon:P.cut,cls:h.owner?'ok':'bad',name:S.moons[h.moon].name,text:(h.owner?'The rival habitat at ':'Your habitat at ')+S.moons[h.moon].name+' has been cut off for '+h.cut+' of '+HOLD+' turns.'});
  items.sort((a,b)=>(a.cls==='bad'?-1:0)-(b.cls==='bad'?-1:0)||a.k-b.k);
  $('upcoming').innerHTML=items.slice(0,5).map(it=>'<button class="fc glass pill '+it.cls+'" data-act="sel" data-v="'+it.v+'" data-tip="'+it.text+'"><span class="k">'+(it.k?'+'+it.k:'now')+'</span>'+I(it.icon)+'<span>'+it.name+'</span></button>').join('');
}
function renderDrawer(){
  const el=$('drawer'),i=S.sel;
  if(i===null){el.classList.remove('open');return;}
  el.classList.add('open');
  const m=S.moons[i],ty=TYPES[m.type],h=habAt(i);
  let s='<button class="x" data-act="close" aria-label="Close">'+I(P.x)+'</button>'+
    '<div class="dh"><div class="orb '+m.type+'"></div><div><h2>'+m.name+'</h2><div class="sub">'+
    '<span data-tip="'+ty.label+': an extractor here yields this each turn">'+resLine(ty.yields,true)+'</span>'+
    '<span class="c" style="color:var(--dim)" data-tip="One lap around Maw takes '+Math.round(m.period/S.speed)+' turns">'+I(P.lap)+Math.round(m.period/S.speed)+'</span>'+
    (m.belt?'<span class="c" style="color:#e59ac4" data-tip="Inside the radiation belt: a habitat needs 3 shielding modules, skimmers work here, and launches cost more">'+I(P.belt)+'</span>':'')+'</div></div></div>';
  if(!h){
    const c=foundCheck(i);
    s+='<div class="rowx"><button class="primary" data-act="found" '+(c.ok?'':'disabled')+'>'+I(P.rocket)+'<span>Found</span>'+resLine(c.cost)+'</button></div>'+
      '<p class="why">'+(c.ok?'The launch window is open'+(c.w.k?' for '+c.w.k+' more '+(c.w.k===1?'turn':'turns'):'')+'. A new habitat is linked to your network right away.':c.why)+'</p>';
    el.innerHTML=s;return;
  }
  if(h.owner===1){
    const on1=connectedAt(S.t,1).has(i),cc=captureCheck(h,0),ls=S.lanes.filter(l=>l.owner===1&&(l.a===i||l.b===i));
    s+='<div class="rowx"><span class="tag" style="color:var(--foe)">'+I(P.hab)+'Rival</span><span class="c" style="color:var(--dim)" data-tip="Modules built here">'+I(P.met)+h.grid.filter(Boolean).length+'</span></div>';
    if(!on1)s+='<div class="rowx"><button class="primary" data-act="capture" '+(cc||S.orders<1?'disabled':'')+'>'+I(P.seize)+'<span>Seize</span>'+resLine({met:6})+'</button></div><p class="why">'+(cc||'It has been cut off long enough. Seize it now.')+'</p>';
    s+='<h3>Its lanes</h3><ul>'+(ls.map(l=>{const o=l.a===i?l.b:l.a,why=raidCheck(l,0),g=laneGuarded(l,S.t);
      return '<li class="ln" data-tip="'+(l.raid>0?'Raided for '+l.raid+' more turns.':why||'Open to a raid. It costs 3 volatiles and 1 order, and cuts this lane for 4 turns.')+'"><span class="nm">'+S.moons[o].name+'</span><span class="st">'+(l.raid>0?'<span class="c" style="color:var(--bad)">'+I(P.x)+l.raid+'</span>':g?I(P.weapons,'var(--foe)'):'')+'</span><button class="ib" data-act="raid" data-v="'+o+'" '+(why||S.orders<1?'disabled':'')+' aria-label="Raid this lane">'+I(P.raid)+'</button></li>';}).join('')||'<li class="why">No lanes.</li>')+'</ul>';
    el.innerHTML=s;return;
  }
  const st=habStats(h),on=connectedAt(S.t,0).has(i),net={};
  RES.forEach(r=>{const n=st.prod[r.k]-(st.use[r.k]||0);if(n)net[r.k]=n;});
  s+='<div class="rowx"><span class="tag" style="color:'+(on?'var(--you)':'var(--bad)')+'" data-tip="'+(on?(h===capOf(0)?'Your capital. Everything must connect back to it.':'Connected to your capital.'):'Cut off from your capital: it produces nothing, and after '+HOLD+' turns the rival can seize it.')+'">'+I(on?(h===capOf(0)?P.star:P.link):P.cut)+(on?(h===capOf(0)?'Capital':'Linked'):'Cut off '+h.cut+'/'+HOLD)+'</span><span data-tip="What this habitat adds each turn">'+(resLine(net,true)||'<span class="why">no output yet</span>')+'</span></div>'+
    (st.halved?'<p class="why" style="color:var(--bad)">Radiation: '+st.shields+' of 3 shielding modules. Output is halved.</p>':'');
  let g='';
  for(let k=0;k<16;k++){const c=cellInfo(h,k);
    if(!c){const pow=nb(k).some(x=>h.grid[x]==='reactor');g+='<button class="tile empty'+(pow?' pow':'')+'" data-act="cell" data-v="'+k+'" aria-label="Empty slot'+(pow?', powered':'')+'"></button>';continue;}
    let out='';
    if(!c.powered)out='<span style="color:var(--bad)" >'+I(P.bolt)+'</span>';
    else if(c.type==='reactor')out='<span><i style="background:var(--fuel)"></i>−1</span>';
    else if(c.type==='habitation')out='<span><i style="background:var(--vol)"></i>−1</span>';
    else out=RES.filter(r=>c.out[r.k]).map(r=>'<span><i style="background:'+RCOL[r.k]+'"></i>+'+c.out[r.k]+'</span>').join('');
    g+='<button class="tile'+(c.powered?'':' off')+(S.cell===k?' sel':'')+'" data-act="cell" data-v="'+k+'" style="color:'+modColor(c.type,m)+'" aria-label="'+MODS[c.type].name+'">'+I(P[c.type])+'<span class="out">'+out+'</span></button>';}
  s+='<div class="grid">'+g+'</div>';
  s+='<div class="pal">'+Object.keys(MODS).map(k=>'<button data-act="tool" data-v="'+k+'" class="'+(S.tool===k&&S.cell===null?'on':'')+'" style="color:'+modColor(k,m)+'" '+(k==='skimmer'&&!m.belt?'disabled':'')+' aria-label="'+MODS[k].name+'">'+I(P[k])+'</button>').join('')+'</div>';
  if(S.cell!==null&&h.grid[S.cell]){const t=h.grid[S.cell];
    s+='<div class="rowx"><p class="desc" style="flex:1;min-width:0"><b>'+MODS[t].name+'</b> '+MODS[t].desc+'</p><button class="ib" data-act="remove" aria-label="Remove module" data-tip="Remove this module">'+I(P.trash)+'</button></div>';}
  else s+='<p class="desc"><b>'+MODS[S.tool].name+'</b>'+resLine(MODS[S.tool].cost)+'<br>'+MODS[S.tool].desc+' Tap an empty slot to build.</p>';
  const others=S.habs.filter(o=>o!==h&&o.owner===0);
  if(others.length)s+='<h3>Supply lanes</h3><ul>'+others.map(o=>{const rl=S.lanes.find(x=>(x.a===i&&x.b===o.moon)||(x.a===o.moon&&x.b===i)),fake=rl||{a:i,b:o.moon},cost=laneCostOf(fake,S.t);
    const tip=rl?(rl.raid>0?'Raided: cut for '+rl.raid+' more turns.':laneGuarded(rl,S.t)?'Guarded against raids while it stays this short.':'Open to raids. A Defence module guards a lane only while it is short.')+' Costs '+cost+' volatiles a turn.':'Not linked. A lane here would cost '+cost+' volatiles a turn.';
    return '<li class="ln" data-tip="'+tip+'"><span class="nm" style="'+(rl?'':'color:var(--dim)')+'">'+S.moons[o.moon].name+'</span><span class="st">'+(rl?(rl.raid>0?'<span class="c" style="color:var(--bad)">'+I(P.x)+rl.raid+'</span>':laneGuarded(rl,S.t)?I(P.weapons,'var(--you)'):''):'')+'<span class="c" style="color:var(--vol)">'+I(P.vol)+cost+'</span></span><button class="ib" data-act="'+(rl?'unlink':'link')+'" data-v="'+o.moon+'" aria-label="'+(rl?'Drop this lane':'Draw a lane')+'">'+I(rl?P.x:P.link)+'</button></li>';}).join('')+'</ul>';
  el.innerHTML=s;
}
const pending=[];const _log=log;log=function(t,k){_log(t,k);if(k!=='sum')pending.push({t,k});};
function toast(t,k){const d=document.createElement('div');d.className='toast glass '+(k||'');d.innerHTML=I(k==='warn'?P.raid:k==='good'?P.star:P.log)+'<span>'+t+'</span>';
  const box=$('toasts');box.appendChild(d);while(box.children.length>4)box.firstChild.remove();
  setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),450);},6500);}
function renderOver(){
  const el=$('over');
  if(S.over&&mode==='play'&&!FX.overHold){const w=!S.over.winner;el.hidden=false;
    el.innerHTML='<div class="card glass"><span class="eyebrow">Turn '+S.over.t+'</span><h1 style="color:'+(w?'var(--you)':'var(--foe)')+'">'+(w?'System held':'System lost')+'</h1><p>'+(w?'You held more than half the moons for '+HOLD+' turns. Maw is yours.':'The rival held more than half the moons for '+HOLD+' turns.')+'</p>'+
      '<div class="score"><b style="color:var(--you)">'+moonCount(0,S.t)+'</b><span>moons</span><b style="color:var(--foe)">'+moonCount(1,S.t)+'</b></div>'+
      '<div class="rowx" style="justify-content:center"><button class="primary" data-act="newgo">'+I(P.plan)+'<span>New system</span></button><button class="ghostb" data-act="menu">Title</button></div></div>';}
  else el.hidden=true;
}
function renderLog(){const el=$('logsheet');if(el.hidden)return;el.innerHTML='<h3>Event log</h3><ul>'+S.log.map(e=>'<li class="'+e.kind+'">'+e.text+'</li>').join('')+'</ul>';}
function save(){if(mode!=='play')return;try{localStorage.setItem('maw-game-v1',JSON.stringify(S));}catch(_){}}
function render(){
  tutAdvance();syncWorld();renderRes();renderCtrl();renderTurn();renderUpcoming();renderDrawer();renderOver();renderLog();renderTitle();coachPaint();
  lbl.forEach((d,i)=>{const h=habAt(i);d.className='lbl'+(h?' o'+h.owner:'')+(!h&&foundCheck(i).ok?' can':'');});
  while(pending.length){const p=pending.shift();toast(p.t,p.k);}
  save();
}
function fresh(seed,tut){if(tut)setupTutorial();else newGame(seed);S.ms={best:[1,1],streak:[0,0]};buildWorld();tView=S.t;anim=null;$('preview').value=0;$('toasts').innerHTML='';pending.length=0;resize();}

const tip=$('tip');let tipTimer=0;
function showTip(el){const r=el.getBoundingClientRect(),s=stage.getBoundingClientRect();tip.textContent=el.dataset.tip;tip.classList.add('on');
  const tw=tip.offsetWidth,th=tip.offsetHeight;let x=r.left-s.left+r.width/2-tw/2,y=r.bottom-s.top+8;
  if(y+th>s.height-8)y=r.top-s.top-th-8;x=Math.max(8,Math.min(s.width-tw-8,x));tip.style.transform='translate('+x+'px,'+y+'px)';}
stage.addEventListener('pointerover',e=>{const el=e.target.closest('[data-tip]');if(el&&e.pointerType==='mouse')showTip(el);});
stage.addEventListener('pointerout',e=>{if(e.pointerType==='mouse'&&e.target.closest('[data-tip]'))tip.classList.remove('on');});
stage.addEventListener('click',e=>{
  const t=e.target.closest('[data-tip]');
  if(t){showTip(t);clearTimeout(tipTimer);tipTimer=setTimeout(()=>tip.classList.remove('on'),2800);}
  const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
  act(b.dataset.act,b.dataset.v);
});
function act(a,v){
  const h=S.sel!==null?habAt(S.sel):null,n0=S.habs.filter(x=>x.owner===0).length,l0=S.lanes.length,g0=h?h.grid.filter(Boolean).length:0;let snd='click';
  if(a==='end'){if(S.over)return;const snap=fxSnap();endTurn();turnFx(snap);snd='turn';if(pending.some(p=>p.k==='warn'))setTimeout(()=>sfx('alert'),1000);if(S.over)music(S.over.winner?'defeat':'victory');}
  else if(a==='view')setView(cam.mode==='plan'?'tilt':'plan');
  else if(a==='log'){$('logsheet').hidden=!$('logsheet').hidden;volOpen=false;}
  else if(a==='close'){S.sel=null;S.cell=null;}
  else if(a==='sel'){S.sel=+v;S.cell=null;snd='select';}
  else if(a==='found'){found(S.sel);if(S.habs.filter(x=>x.owner===0).length>n0){snd='found';foundFx(S.sel,0,0);after(1700,milestones);}}
  else if(a==='tool'){S.tool=v;S.cell=null;snd='tick';}
  else if(a==='cell'&&h&&h.owner===0){if(S.cell===+v)S.cell=null;else{build(h,+v);if(h.grid.filter(Boolean).length>g0){snd='build';popCell=+v;}}}
  else if(a==='remove'&&h&&h.owner===0&&S.cell!==null){h.grid[S.cell]=null;S.cell=null;snd='unlink';}
  else if(a==='link'){link(S.sel,+v);if(S.lanes.length>l0)snd='link';}
  else if(a==='unlink'){unlink(S.sel,+v);snd='unlink';}
  else if(a==='raid'){const l=S.lanes.find(x=>x.owner===1&&((x.a===S.sel&&x.b===+v)||(x.b===S.sel&&x.a===+v)));if(l&&S.orders>0&&!raidCheck(l,0)){raid(l,0);S.orders--;snd='tick';raidFx(l,0,0);}}
  else if(a==='capture'&&h&&h.owner===1&&S.orders>0&&!captureCheck(h,0)){capture(h,0);S.orders--;snd='';seizeFx(h.moon,0,partnerOf(h.moon,0),0);after(1900,milestones);}
  else if(a==='begin'){gate=false;unlock();snd='start';const m=$('tmenu');m.classList.add('in');setTimeout(()=>m.classList.remove('in'),1600);}
  else if(a==='continue'&&saved){snd='';through(()=>{S=clone(saved);S.preview=0;S.flash='';buildWorld();tView=S.t;anim=null;resize();enterGame();});}
  else if(a==='letter'){if(gate){act('begin');return;}letterHop(stage.querySelectorAll('.logo span')[+v],+v);snd='';}
  else if(a==='ticker'){nextTick();snd='tick';}
  else if(a==='newgame'||a==='newgo'||a==='tutorial'){snd='';through(()=>{fresh(Math.floor(Math.random()*90000)+10000,a==='tutorial');enterGame();});}
  else if(a==='menu'){saved=clone(S);through(()=>{startDemo();showTitle();});}
  else if(a==='sound')soundOpen=!soundOpen;
  else if(a==='mute'){AU.set.mute=!AU.set.mute;saveAudio();applyAudio();}
  else if(a==='vol'){volOpen=!volOpen;$('logsheet').hidden=true;}
  else if(a==='tnext'&&S.tut)tutGo();
  else if(a==='tskip')S.tut=null;
  if(S.flash){toast(S.flash,'');S.flash='';snd='error';}
  if(snd)sfx(snd);
  render();
  if(popCell!==null){const t=stage.querySelector('.tile[data-v="'+popCell+'"]');if(t)t.classList.add('pop');popCell=null;}
}
let popCell=null;
stage.addEventListener('input',e=>{const id=e.target.id;if(id==='vmusic'||id==='vsfx'){AU.set[id==='vmusic'?'music':'sfx']=+e.target.value;AU.set.mute=false;saveAudio();applyAudio();}});
stage.addEventListener('change',e=>{if(e.target.id==='vsfx')sfx('select');});
window.addEventListener('keydown',e=>{if(gate&&(e.key==='Enter'||e.key===' ')){e.preventDefault();act('begin');}});
$('preview').addEventListener('input',e=>{S.preview=+e.target.value;$('pout').textContent=S.preview?'+'+S.preview:'0';if(S.tut)render();});

/* ---------- pointer: orbit, pinch, tap ---------- */
const ptrs=new Map();let moved=0,pinch0=0,d0=0;
canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);moved=0;cam.to=null;
  if(ptrs.size===2){const p=[...ptrs.values()];pinch0=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);d0=cam.d;}});
canvas.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];ptrs.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
  if(ptrs.size===1){cam.th+=dx*0.005;cam.ph=Math.max(0.02,Math.min(1.36,cam.ph-dy*0.005));}
  else if(ptrs.size===2){const q=[...ptrs.values()],d=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]);if(pinch0>0)cam.d=Math.max(380,Math.min(2600,d0*pinch0/d));}});
function up(e){if(!ptrs.has(e.pointerId))return;const was=ptrs.size;ptrs.delete(e.pointerId);
  if(mode==='title'&&was===1&&moved<8){const r=canvas.getBoundingClientRect();titleTap(e.clientX-r.left,e.clientY-r.top);return;}
  if(mode==='play'&&was===1&&moved<8){const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let best=null,bd=34;
    scr.forEach((s,i)=>{const d=Math.hypot(s.x-x,s.y-y)-s.r;if(d<bd){bd=d;best=i;}});if(best!==null&&best!==S.sel)sfx('select');S.sel=best;S.cell=null;$('logsheet').hidden=true;volOpen=false;render();}}
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
canvas.addEventListener('wheel',e=>{e.preventDefault();cam.to=null;cam.d=Math.max(380,Math.min(2600,cam.d*Math.exp(e.deltaY*0.0012)));},{passive:false});

/* ---------- frame ---------- */
const v=new THREE.Vector3(),v2=new THREE.Vector3(),clock0=performance.now(),colT=new THREE.Color();
function project(p,out){v.copy(p).project(camera);const w=stage.clientWidth,h=stage.clientHeight;out.x=(v.x*.5+.5)*w;out.y=(-v.y*.5+.5)*h;out.vis=v.z<1;return out;}
function pxRadius(p,rad){return rad*stage.clientHeight/(2*Math.tan(camera.fov*Math.PI/360)*camera.position.distanceTo(p));}
const mid={};
function frame(now){
  const time=(now-clock0)/1000;fxTick(time);titleTick(time);
  if(anim){const u=Math.min(1,(now-anim.t0)/anim.dur),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;tView=anim.a+(anim.b-anim.a)*e;if(u>=1){anim=null;tView=S.t;}}
  // behind the title the moons glide at a steady pace instead of stepping turn by turn
  if(demo){anim=null;const dt=Math.min(0.1,Math.max(0,time-demoClock));tView=Math.min(tView,S.t+0.5)+dt*Math.max(0.06,Math.min(0.7,(S.t-tView+0.5)*0.4));}
  demoClock=time;
  const target=anim?tView:S.t+S.preview;if(!anim&&!demo)tView+=(target-tView)*0.18;
  if(cam.to){const ck=cam.to.slow?0.016:0.07;cam.ph+=(cam.to.ph-cam.ph)*ck;cam.d+=(cam.to.d-cam.d)*ck;let dth=cam.to.th-cam.th;dth=Math.atan2(Math.sin(dth),Math.cos(dth));cam.th+=dth*ck;
    if(Math.abs(cam.to.ph-cam.ph)<0.002&&Math.abs(cam.to.d-cam.d)<1)cam.to=null;}
  camera.position.set(cam.d*Math.sin(cam.ph)*Math.cos(cam.th),cam.d*Math.cos(cam.ph),cam.d*Math.sin(cam.ph)*Math.sin(cam.th));{let f=FX.focus&&time<FX.focus.until&&mode==='play'?FX.focus:null;if(!f)FX.focus=null;
    // a selected habitat draws the camera in, so what you build there can be seen
    if(!f&&mode==='play'&&cam.mode!=='plan'&&S.sel!==null&&stn.has(S.sel)&&!anim){selFocus.p.copy(moonMesh[S.sel].position).multiplyScalar(0.8);f=selFocus;}
    FX.aim.lerp(f?f.p:ZERO,f?0.05:0.035);FX.zoom+=((f?f.zoom:1)-FX.zoom)*(f?0.05:0.035);
    camera.position.multiplyScalar(FX.zoom).add(FX.aim);
    if(FX.shake>0.05){camera.position.x+=(Math.random()-0.5)*FX.shake;camera.position.y+=(Math.random()-0.5)*FX.shake;camera.position.z+=(Math.random()-0.5)*FX.shake;FX.shake*=0.88;}else FX.shake=0;}
  camera.lookAt(FX.aim);camera.updateMatrixWorld(true);
  const tl=mode==='title',land=camera.aspect>1;look.x+=((tl&&land?-0.26:0)-look.x)*0.035;look.y+=((tl&&!land?0.2:0)-look.y)*0.035;
  if(tl&&!ptrs.size)cam.th+=0.0008;
  if(Math.abs(look.x)+Math.abs(look.y)>0.0004){vr.setFromMatrixColumn(camera.matrixWorld,0);vu.setFromMatrixColumn(camera.matrixWorld,1);vl.copy(vr).multiplyScalar(look.x*cam.d).addScaledVector(vu,look.y*cam.d).add(FX.aim);camera.lookAt(vl);camera.updateMatrixWorld(true);}
  giantMat.uniforms.time.value=time;giant.rotation.y=time*0.02;
  const previewing=!anim&&S.preview>0;
  S.moons.forEach((m,i)=>{mpos(i,tView,moonMesh[i].position);moonMesh[i].rotation.y=time*0.04+i;
    const s=project(moonMesh[i].position,scr[i]);s.r=pxRadius(moonMesh[i].position,m.size);
    lbl[i].style.transform='translate('+s.x+'px,'+(s.y+s.r+(habAt(i)?20:10))+'px) translateX(-50%)';lbl[i].hidden=!s.vis;
    const a=arc[i],sweep=!!anim&&anim.b>anim.a;a.visible=previewing||sweep;
    if(sweep){const pos=a.geometry.attributes.position,u=(tView-anim.a)/(anim.b-anim.a),a1=ang(i,tView),a0=ang(i,tView-0.85*Math.sin(Math.PI*Math.min(1,Math.max(0,u))));for(let k=0;k<=32;k++){const q=a0+(a1-a0)*k/32;pos.setXYZ(k,m.r*Math.cos(q),0,m.r*Math.sin(q));}pos.needsUpdate=true;ghost[i].hidden=true;}
    else if(previewing){const pos=a.geometry.attributes.position,a0=ang(i,S.t),a1=ang(i,tView);for(let k=0;k<=32;k++){const q=a0+(a1-a0)*k/32;pos.setXYZ(k,m.r*Math.cos(q),0,m.r*Math.sin(q));}pos.needsUpdate=true;
      const g=project(mpos(i,S.t,v2),mid),gr=Math.max(5,pxRadius(v2,m.size));ghost[i].hidden=false;ghost[i].style.width=ghost[i].style.height=gr*2+'px';ghost[i].style.transform='translate('+(g.x-gr)+'px,'+(g.y-gr)+'px)';}
    else ghost[i].hidden=true;});
  for(const [mi,sv] of stn){const h=habAt(mi);if(h)stepStation(sv,h,mi,time);}
  const pp=pipGeo.attributes.position,pc=pipGeo.attributes.color;let np=0;
  let nf=0;
  S.lanes.forEach((l,ix)=>{const A=stn.get(l.a),B=stn.get(l.b),obj=laneObj[ix],mk=marks[ix];if(!A||!B||!obj)return;
    const tube=obj.userData.tube,grow=Math.min(1,Math.max(0,(time-(laneBorn.get(l)||0))/0.8));
    if(grow<=0||FX.hide.has(l.a)){obj.visible=tube.visible=false;mk.d.hidden=true;return;}
    const a=A.g.position,b=fP.copy(a).lerp(B.g.position,grow),pos=obj.geometry.attributes.position;pos.setXYZ(0,a.x,a.y,a.z);pos.setXYZ(1,b.x,b.y,b.z);pos.needsUpdate=true;obj.visible=true;
    const raided=l.raid>0&&!laneHold.has(l),g=!raided&&laneGuarded(l,tView),far=dist(l.a,l.b,tView)>0.6*laneRange(l),mat=obj.material,len=a.distanceTo(b);
    mat.color.setHex(raided?0xf08a8a:OHEX[l.owner]);mat.dashSize=raided?5:1e6;mat.gapSize=raided?7:1;mat.opacity=raided?0.75:g?1:far?0.4:0.8;obj.computeLineDistances();
    fD.copy(b).sub(a);if(len>0.01)fD.multiplyScalar(1/len);
    tube.visible=!raided&&len>1;
    if(tube.visible){tube.position.copy(a).lerp(b,0.5);tube.quaternion.setFromUnitVectors(YAX,fD);const w=g?1.5:0.95;tube.scale.set(w,len,w);tube.material.color.setHex(OHEX[l.owner]);tube.material.opacity=(g?0.2:far?0.07:0.13)*(0.85+0.15*Math.sin(time*2+ix));}
    if(raided){if(Math.random()<0.25){v.copy(a).lerp(b,0.5);burst(v,Math.random()<0.5?0xff9a7a:0xffffff,1,16,0.6,5);}}
    else if(grow>=1&&len>20){colT.setHex(OHEX[l.owner]);fR.set(-fD.z,0,fD.x).normalize();fQ.setFromUnitVectors(ZAX,fD);
      const n=Math.max(1,Math.min(4,Math.round(len/85))),sp=far?9:15;
      for(let dir=0;dir<2;dir++){if(dir)fQ.setFromUnitVectors(ZAX,v2.copy(fD).negate());
        for(let k=0;k<n&&nf<MAXF&&np<MAXP-2;k++){const u=((time*sp/len+k/n+ix*0.37+dir*0.5/n)%1),uu=dir?1-u:u,edge=Math.min(1,Math.min(u,1-u)/0.07),s=1.25*edge;
          v.copy(a).lerp(b,uu).addScaledVector(fR,dir?1.5:-1.5);fS.setScalar(Math.max(0.001,s));fM.compose(v,fQ,fS);freight.setMatrixAt(nf++,fM);
          const sg=dir?1:-1;v.addScaledVector(fD,sg*2.2*edge);pp.setXYZ(np,v.x,v.y,v.z);pc.setXYZ(np,colT.r*edge,colT.g*edge,colT.b*edge);np++;
          v.addScaledVector(fD,sg*1.6);pp.setXYZ(np,v.x,v.y,v.z);pc.setXYZ(np,colT.r*0.35*edge,colT.g*0.35*edge,colT.b*0.35*edge);np++;}}}
    const key=raided?'r'+l.raid:g?'g'+l.owner:'';
    if(mk.key!==key){mk.key=key;mk.d.innerHTML=raided?I(P.x,'var(--bad)'):g?I(P.weapons,OVAR[l.owner]):'';}
    if(key&&grow>=1){const m2=project(v.copy(a).lerp(b,0.5),mid);mk.d.hidden=!m2.vis;mk.d.style.transform='translate('+m2.x+'px,'+m2.y+'px)';}else mk.d.hidden=true;});
  freight.count=nf;freight.instanceMatrix.needsUpdate=true;
  for(let k=np;k<MAXP;k++)pp.setXYZ(k,0,-99999,0);pp.needsUpdate=true;pc.needsUpdate=true;
  const sh=S.sel!==null?habAt(S.sel):null;
  if(S.sel!==null&&scr[S.sel]){const s=scr[S.sel],r=s.r+(sh?pxRadius(moonMesh[S.sel].position,24):7);selRing.hidden=false;selRing.style.width=selRing.style.height=r*2+'px';selRing.style.transform='translate('+(s.x-r)+'px,'+(s.y-r)+'px)';}
  else if(selRing)selRing.hidden=true;
  if(tutRing){const s=tutMoon!==null?scr[tutMoon]:null;if(s&&s.vis){const r=s.r+16;tutRing.hidden=false;tutRing.style.width=tutRing.style.height=r*2+'px';tutRing.style.transform='translate('+(s.x-r)+'px,'+(s.y-r)+'px)';}else tutRing.hidden=true;}
  if(sh&&sh.owner===0){reach.visible=true;reach.position.copy(moonMesh[S.sel].position);reach.scale.setScalar(habRange(sh));}else reach.visible=false;
  renderer.render(scene,camera);requestAnimationFrame(frame);
}
function start(data){
  let loaded=null;
  if(data&&data.S&&data.S.v===4)loaded=data.S;
  if(!loaded){try{const raw=localStorage.getItem('maw-game-v1');if(raw){const p=JSON.parse(raw);if(p&&p.v===4&&p.moons&&p.habs&&p.streak)loaded=p;}}catch(_){}}
  $('logbtn').innerHTML=I(P.log);$('menubtn').innerHTML=I(P.menu);$('end').innerHTML=I(P.go);$('scrubicon').innerHTML=I(P.clock);
  resize();
  if(loaded)saved=loaded;
  startDemo();renderCurios();
  cam.d=fitD()*1.5;cam.ph=1.3;showTitle();
  render();requestAnimationFrame(frame);
}
