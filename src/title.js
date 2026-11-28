
/* ================= title: a game that plays itself, and things to poke =================
   Behind the title two sides play a real game with the real rules. On top of that the screen
   is a toy box: moons chime, the giant storms, the rings can be strummed, comets can be caught. */
let demoNext=0;
function clone(o){return JSON.parse(JSON.stringify(o));}
function startDemo(){fresh(Math.floor(Math.random()*90000)+10000);demo=true;S.sel=null;demoNext=FX.now+3.5;clearFlyers();}
// one turn of the attract game: gold is played by the same routine as the rival
function demoStep(){
  if(S.over){demoNext=FX.now+1e9;through(()=>{startDemo();showTitle();});return;}
  const snap=fxSnap();aiTurn(0);endTurn();const t=turnFx(snap);pending.length=0;S.log.length=0;render();
  demoNext=FX.now+Math.max(2.6,(t+500)/1000)+(S.over?6:0);
}

/* ---------- words ---------- */
const JOKES=[
  'Freighter captains vote Tallow "least interesting sky" for the ninth cycle running',
  'Skimmer crew reports that the Maw looked at them funny. Investigation ongoing',
  'Radiation belt declared "bracing" by the tourism board',
  'Raid called off after both sides realised it was lunchtime',
  'Habitation ring four complains that ring three is too loud',
  'Reactor technician asks everyone to please stop touching the reactor',
  'Dockworkers demand hazard pay for parking next to the Defence module',
  'Coral delegation insists the colour is "salmon", actually',
  'Launch window missed by eleven seconds. Pilot blames the moon',
  'Scientists confirm: the rings are still there',
  'Local extractor finds more rock. Analysts stunned',
  'Volatiles prices remain volatile',
  'Lost: one freighter, pearl white, answers to "Gerald"',
  'Poking things on this screen remains free of charge',
  'Supply lane renamed "the scenic route" after third raid this week',
  'Shielding crew wins award for standing very still in the radiation belt'
];
const MOONLINE={Cinder:'still warm from something',Anvil:'everything here is heavy',Tallow:'smells exactly as you would expect',Brine:'salt, ice and long silences',Quarry:'it was a moon before it was a hole',
  Rime:'frost on the outside, frost on the inside',Gravel:'a million small problems',Hoar:'white, quiet, suspicious',Sable:'darker than the brochure said',Wick:'burns slowly, lasts for ages',
  Flint:'strike it and see',Cairn:'somebody stacked this on purpose',Sleet:'neither rain nor snow nor welcome',Ochre:'stains everything it touches',Tarn:'deep, cold and proud of it',Husk:'the good part is already gone'};
const POPS=['Was that Gerald?','The mail will be late.','The couriers guild has noted your name.','Insurance premiums rise across the system.','It was only carrying paperwork. Mostly.','That one had a family. Of drones.'];
const COMETS=['Comet caught. It was not happy about it.','Make a wish. Too late.','Four billion years of travel, ended by a finger.','Ice everywhere. Somebody will have to mop that up.'];
const STORMS=['The Maw rumbles.','It noticed you.','Please stop poking the gas giant.','Storm season, apparently.'];
const TICK={q:[],i:Math.floor(Math.random()*JOKES.length),next:0,text:''};
function news(t){if(mode==='title'){TICK.q.push(t);if(TICK.q.length>4)TICK.q.shift();TICK.next=Math.min(TICK.next,FX.now+0.6);}}
function nextTick(){const t=TICK.q.length?TICK.q.shift():JOKES[(TICK.i++)%JOKES.length],el=$('ticktext');TICK.next=FX.now+5.5;
  el.classList.remove('in');setTimeout(()=>{el.textContent=t;el.classList.add('in');},260);}
let toastT=0;
function say(t){const el=$('ttoast');el.textContent=t;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),3400);}

/* ---------- curiosities: a small collection for people who poke things ---------- */
const CUR=['moon','giant','ring','courier','comet','logo','yawn'];let curios=new Set();
try{curios=new Set(JSON.parse(localStorage.getItem('maw-curios')||'[]'));}catch(_){}
function curio(k){if(curios.has(k))return;curios.add(k);try{localStorage.setItem('maw-curios',JSON.stringify([...curios]));}catch(_){}
  renderCurios();const el=$('curios');el.animate([{transform:'scale(1)'},{transform:'scale(1.25)',color:'#f1dcae'},{transform:'scale(1)'}],{duration:600});
  if(curios.size===CUR.length)setTimeout(()=>say('Every curiosity found. You may now play the actual game.'),3600);}
function renderCurios(){$('curios').textContent='Curiosities '+curios.size+' / '+CUR.length;}

/* ---------- sound toys ---------- */
const SCALE=[196,220,262,294,330,392,440,523,587,659,784];
function note(f,dur,vol,at,type){if(!AU.unlocked||!AU.ctx||!svol())return;try{if(AU.ctx.state==='suspended')AU.ctx.resume();AU.gain.gain.value=svol();tone(f,f*0.995,dur,type||'sine',vol,at);}catch(_){}}
function slide(f0,f1,dur,vol,type,at){if(!AU.unlocked||!AU.ctx||!svol())return;try{AU.gain.gain.value=svol();tone(f0,f1,dur,type||'sine',vol,at);}catch(_){}}

/* ---------- flyers: comets and couriers ---------- */
const TF=[],tfS={x:0,y:0,vis:false};
function clearFlyers(){while(TF.length){const f=TF.pop();scene.remove(f.o);}}
function spawnComet(){const a=Math.random()*TAU,b=a+Math.PI+(Math.random()-0.5)*1.2,R=950;
  const o=glow(22,0,1);o.material.color.setHex(0xcfeaff);scene.add(o);
  TF.push({kind:'comet',o,A:new THREE.Vector3(R*Math.cos(a),120+Math.random()*260,R*Math.sin(a)),B:new THREE.Vector3(R*Math.cos(b),-60-Math.random()*200,R*Math.sin(b)),t0:FX.now,dur:9+Math.random()*4,p:new THREE.Vector3()});}
function spawnCourier(){const m=new THREE.Mesh(shipGeo,shipMat);m.scale.setScalar(2.4);const g=glow(9,0,0.7);g.material.color.setHex(0xf1dcae);g.scale.setScalar(4);m.add(g);scene.add(m);
  TF.push({kind:'courier',o:m,r:118+Math.random()*60,tilt:(Math.random()-0.5)*1.1,ph:Math.random()*TAU,w:(Math.random()<0.5?-1:1)*(0.5+Math.random()*0.35),t0:FX.now,dur:26,p:new THREE.Vector3(),q:new THREE.Vector3()});}
function courierAt(f,t,out){const a=f.ph+f.w*t;return out.set(f.r*Math.cos(a),f.r*Math.sin(a)*Math.sin(f.tilt),f.r*Math.sin(a)*Math.cos(f.tilt));}
function stepFlyers(time){
  for(let i=TF.length-1;i>=0;i--){const f=TF[i],u=(time-f.t0)/f.dur;
    if(u>=1||mode!=='title'){scene.remove(f.o);TF.splice(i,1);continue;}
    if(f.kind==='comet'){f.p.lerpVectors(f.A,f.B,u);f.o.position.copy(f.p);const s=22*Math.min(1,u*8,(1-u)*8);f.o.scale.setScalar(Math.max(0.01,s));
      for(let k=0;k<3;k++)spark(f.p,(Math.random()-0.5)*5,(Math.random()-0.5)*5,(Math.random()-0.5)*5,1.3+Math.random()*0.9,11,k?0x9fd4ff:0xffffff,0.2);}
    else{courierAt(f,time-f.t0,f.p);courierAt(f,time-f.t0+0.05,f.q);f.o.position.copy(f.p);f.o.lookAt(f.q);f.o.scale.setScalar(2.4*Math.min(1,u*10,(1-u)*10)+0.001);
      spark(f.p,0,0,0,0.7,7,0xf1dcae,0);}}
  if(mode!=='title')return;
  if(!TF.some(f=>f.kind==='comet')&&Math.random()<0.004)spawnComet();
  if(TF.filter(f=>f.kind==='courier').length<3&&Math.random()<0.012)spawnCourier();
}
function popFlyer(f){const p=f.p.clone(),comet=f.kind==='comet';scene.remove(f.o);TF.splice(TF.indexOf(f),1);
  flash(p,0xffffff,comet?90:50,600);wave(p,comet?0x9fd4ff:0xf1dcae,3,comet?80:46,900,false,0.9);burst(p,comet?0xbfe4ff:0xffd9a0,comet?140:70,comet?80:50,1.6,13,1.1);burst(p,0xffffff,30,30,0.9,9);
  slide(comet?900:520,comet?120:70,comet?0.7:0.35,0.35,'triangle');if(comet)for(let k=0;k<5;k++)note(SCALE[10-k*2],0.5,0.12,0.08*k);
  say((comet?COMETS:POPS)[Math.floor(Math.random()*(comet?COMETS:POPS).length)]);curio(f.kind);}

/* ---------- toys ---------- */
let stormN=0,stormT=0;
const TYPEHEX={icy:0x9ad3ea,rocky:0xd8d2c6,volcanic:0xf2a05b};
function moonPing(i,quiet){const m=S.moons[i],p=moonMesh[i].position,f=SCALE[i%SCALE.length],hex=TYPEHEX[m.type];
  note(f,1.3,0.28);note(f*2,0.7,0.09);note(f*3,0.35,0.04);
  wave(p,hex,m.size,m.size*5,1100,false,0.9);wave(p,hex,m.size,m.size*3.2,800,false,0.5,120);burst(p,hex,26,30,1.1,9);
  if(!quiet){const h=habAt(i);say(m.name+': '+MOONLINE[m.name]+(h?'. Held by '+(h.owner?'Coral':'Gold')+'.':'.'));curio('moon');}}
function storm(){
  const now=FX.now;stormN=now-stormT<4?stormN+1:1;stormT=now;
  const dir=camera.position.clone().normalize();
  for(let k=0;k<6+stormN*2;k++)after(k*70+Math.random()*60,()=>{const p=dir.clone().add(new THREE.Vector3(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5).multiplyScalar(1.1)).normalize().multiplyScalar(GIANT*1.02);
    flash(p,Math.random()<0.5?0xcfe0ff:0xfff0c8,24+Math.random()*46,240);});
  wave(ZERO,0xcfe0ff,GIANT*1.02,GIANT*1.9,1200,true,0.6);wave(ZERO,0xf1dcae,GIANT*1.02,GIANT*2.6,1600,true,0.35,150);
  slide(70,28,1.3,0.4,'sawtooth');slide(46,24,1.7,0.5,'triangle',0.05);shake(2+stormN);curio('giant');
  if(stormN>=5){stormN=0;say('The Maw yawns.');curio('yawn');slide(120,22,2.6,0.5,'sawtooth');
    for(let k=0;k<7;k++)wave(ZERO,k%2?0xf1dcae:0xff8f7a,GIANT*1.02,460,2200,true,0.5,k*220);
    S.moons.forEach((m,i)=>after(300+i*140,()=>moonPing(i,true)));shake(9);}
  else say(STORMS[Math.min(STORMS.length-1,stormN-1)]);
}
function strum(r){
  for(let k=0;k<6;k++){const rr=GIANT*(1.2+0.108*k);wave(ZERO,0xf1dcae,rr,rr+3,900,true,0.9,k*70);note(SCALE[k+3],1.1,0.16,k*0.07,'triangle');}
  say('The rings are not a harp. And yet.');curio('ring');
}
function letterHop(el,i){el.animate([{transform:'translateY(0) rotate(0)'},{transform:'translateY(-22px) rotate('+(i-1)*5+'deg)'},{transform:'translateY(0) rotate(0)'}],{duration:480,easing:'cubic-bezier(.3,1.5,.5,1)'});
  [0,4,7].forEach((s,k)=>note([196,247,294][i]*Math.pow(2,s/12),0.8,0.14,k*0.05,'triangle'));say(['M is for Maw.','A is for... also Maw.','W is M, having a lie down.'][i]);curio('logo');}
const tapRay=new THREE.Vector3();
function titleTap(x,y){
  if(gate||mode!=='title')return;
  let best=null,bd=34;
  for(const f of TF){project(f.p,tfS);if(!tfS.vis)continue;const d=Math.hypot(tfS.x-x,tfS.y-y);if(d<bd){bd=d;best=f;}}
  if(best){popFlyer(best);return;}
  let bm=null;bd=16;scr.forEach((s,i)=>{if(!s.vis)return;const d=Math.hypot(s.x-x,s.y-y)-s.r;if(d<bd){bd=d;bm=i;}});
  if(bm!==null){moonPing(bm);return;}
  project(ZERO,tfS);if(Math.hypot(tfS.x-x,tfS.y-y)<pxRadius(ZERO,GIANT)){storm();return;}
  const w=stage.clientWidth,h=stage.clientHeight;tapRay.set(x/w*2-1,-(y/h)*2+1,0.5).unproject(camera).sub(camera.position).normalize();
  if(Math.abs(tapRay.y)>1e-4){const t=-camera.position.y/tapRay.y;if(t>0){const hx=camera.position.x+tapRay.x*t,hz=camera.position.z+tapRay.z*t,r=Math.hypot(hx,hz);if(r>GIANT*1.2&&r<GIANT*1.74){strum(r);return;}}}
  // empty sky: a small twinkle, so no tap goes unanswered
  const p=camera.position.clone().addScaledVector(tapRay,cam.d*0.9);burst(p,0xffffff,10,14,0.8,9);note(SCALE[Math.floor(Math.random()*SCALE.length)]*2,0.3,0.06);
}
function titleTick(time){
  stepFlyers(time);
  if(mode!=='title')return;
  if(demo&&time>demoNext&&!document.hidden&&!$('fade').classList.contains('on'))demoStep();
  if(!gate&&time>TICK.next)nextTick();
}
