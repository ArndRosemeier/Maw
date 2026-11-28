
/* ================= fx: everything that rewards an action on screen =================
   Particles, shockwaves, ships in flight, camera moves, banners. Pure decoration: nothing here
   changes the game state, and nothing here moves a moon or a habitat between turns. */
const FX={now:0,dt:0,tw:[],tmp:[],shake:0,aim:new THREE.Vector3(),focus:null,zoom:1,hide:new Set(),defer:new Set(),boot:true,overHold:false,banners:[],bannerBusy:false};
const laneBorn=new WeakMap(),laneHold=new WeakSet();
function after(ms,fn){FX.tw.push({t0:FX.now+ms/1000,dur:0,fn:null,done:fn});}
function tween(ms,fn,done,delay){FX.tw.push({t0:FX.now+(delay||0)/1000,dur:ms/1000,fn,done});}
function fxReset(){FX.tw.length=0;while(FX.tmp.length)scene.remove(FX.tmp.pop());FX.hide.clear();FX.defer.clear();FX.focus=null;FX.boot=true;FX.overHold=false;FX.banners.length=0;FX.bannerBusy=false;$('banner').classList.remove('on');}

/* ---------- particles ---------- */
const PN=1400,pGeo=new THREE.BufferGeometry(),pPos=new Float32Array(PN*3),pCol=new Float32Array(PN*3),pSz=new Float32Array(PN),pAl=new Float32Array(PN);
const pVel=new Float32Array(PN*3),pLife=new Float32Array(PN),pMax=new Float32Array(PN),pS0=new Float32Array(PN),pDrag=new Float32Array(PN);let pNext=0;
pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));pGeo.setAttribute('aColor',new THREE.BufferAttribute(pCol,3));
pGeo.setAttribute('aSize',new THREE.BufferAttribute(pSz,1));pGeo.setAttribute('aAlpha',new THREE.BufferAttribute(pAl,1));
const pMat=new THREE.ShaderMaterial({uniforms:{map:{value:GLOW},k:{value:600}},blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,
  vertexShader:'attribute vec3 aColor;attribute float aSize;attribute float aAlpha;uniform float k;varying vec3 vC;varying float vA;void main(){vC=aColor;vA=aAlpha;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=aSize*k/max(1.0,-mv.z);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform sampler2D map;varying vec3 vC;varying float vA;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vC*t.rgb*t.a*vA,1.0);}'});
const pPts=new THREE.Points(pGeo,pMat);pPts.frustumCulled=false;pPts.renderOrder=5;scene.add(pPts);
const cTmp=new THREE.Color();
function spark(p,vx,vy,vz,life,size,hex,drag){const i=pNext;pNext=(pNext+1)%PN;pPos[i*3]=p.x;pPos[i*3+1]=p.y;pPos[i*3+2]=p.z;pVel[i*3]=vx;pVel[i*3+1]=vy;pVel[i*3+2]=vz;
  pLife[i]=pMax[i]=life;pS0[i]=size;pDrag[i]=drag||0;cTmp.setHex(hex);pCol[i*3]=cTmp.r;pCol[i*3+1]=cTmp.g;pCol[i*3+2]=cTmp.b;}
function burst(p,hex,n,speed,life,size,drag){for(let k=0;k<n;k++){const a=Math.random()*TAU,z=Math.random()*2-1,s=Math.sqrt(1-z*z),v=speed*(0.35+0.65*Math.random());
  spark(p,s*Math.cos(a)*v,z*v,s*Math.sin(a)*v,life*(0.5+0.5*Math.random()),size*(0.6+0.8*Math.random()),hex,drag===undefined?1.6:drag);}}
function stepParticles(dt){for(let i=0;i<PN;i++){if(pLife[i]<=0){if(pAl[i]!==0){pAl[i]=0;pSz[i]=0;}continue;}
    pLife[i]-=dt;const j=i*3,d=Math.max(0,1-pDrag[i]*dt);pVel[j]*=d;pVel[j+1]*=d;pVel[j+2]*=d;pPos[j]+=pVel[j]*dt;pPos[j+1]+=pVel[j+1]*dt;pPos[j+2]+=pVel[j+2]*dt;
    const u=Math.max(0,pLife[i]/pMax[i]);pAl[i]=u*Math.sqrt(u);pSz[i]=pS0[i]*(0.55+0.45*u);}
  pGeo.attributes.position.needsUpdate=pGeo.attributes.aColor.needsUpdate=pGeo.attributes.aSize.needsUpdate=pGeo.attributes.aAlpha.needsUpdate=true;}

/* ---------- shockwaves and flashes ---------- */
const waveGeo=new THREE.RingGeometry(0.955,1,128),thinGeo=new THREE.RingGeometry(0.992,1,256),wavePool=[],flashPool=[];
function wave(p,hex,r0,r1,ms,flat,op,delay){
  const m=wavePool.pop()||new THREE.Mesh(waveGeo,new THREE.MeshBasicMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  m.geometry=r1>200?thinGeo:waveGeo;m.material.color.setHex(hex);m.material.opacity=0;m.position.copy(p);m.visible=true;m.renderOrder=4;scene.add(m);FX.tmp.push(m);
  if(flat)m.rotation.set(-Math.PI/2,0,0);
  tween(ms,u=>{const e=1-Math.pow(1-u,3);m.scale.setScalar(r0+(r1-r0)*e);m.material.opacity=(op||0.8)*(1-u)*Math.min(1,u*8);if(!flat)m.quaternion.copy(camera.quaternion);},
    ()=>{scene.remove(m);const i=FX.tmp.indexOf(m);if(i>=0)FX.tmp.splice(i,1);wavePool.push(m);},delay);}
function flash(p,hex,size,ms){
  const s=flashPool.pop()||new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));
  s.material.color.setHex(hex);s.position.copy(p);scene.add(s);FX.tmp.push(s);
  tween(ms,u=>{const e=1-Math.pow(1-u,2);s.scale.setScalar(size*(0.25+0.75*e));s.material.opacity=1-u*u;},()=>{scene.remove(s);const i=FX.tmp.indexOf(s);if(i>=0)FX.tmp.splice(i,1);flashPool.push(s);});}

/* ---------- ships in flight ---------- */
const shipGeo=new THREE.CylinderGeometry(0.1,0.62,3.6,10);shipGeo.rotateX(Math.PI/2);
const shipMat=new THREE.MeshStandardMaterial({color:0xf3f1ec,metalness:0.3,roughness:0.3,emissive:0x8a7a5a,emissiveIntensity:0.5});
const fA=new THREE.Vector3(),fB=new THREE.Vector3();
// a ship flies an arc from a to b, trailing light; positions are fixed at launch
function fly(a,b,ms,hex,done,delay,side){
  const A=a.clone(),B=b.clone(),M=A.clone().lerp(B,0.5),len=A.distanceTo(B);M.y+=len*0.16+6;
  if(side){fA.subVectors(B,A).normalize();M.x+=-fA.z*side*len*0.12;M.z+=fA.x*side*len*0.12;}
  const m=new THREE.Mesh(shipGeo,shipMat);m.visible=false;m.scale.setScalar(1.5);scene.add(m);FX.tmp.push(m);const p=new THREE.Vector3(),q=new THREE.Vector3();
  const at=(u,o)=>{const w=1-u;return o.set(w*w*A.x+2*w*u*M.x+u*u*B.x,w*w*A.y+2*w*u*M.y+u*u*B.y,w*w*A.z+2*w*u*M.z+u*u*B.z);};
  tween(ms,u=>{const e=u*u*(3-2*u);at(e,p);at(Math.min(1,e+0.02),q);m.visible=true;m.position.copy(p);if(q.distanceToSquared(p)>1e-6)m.lookAt(q);
      for(let k=0;k<2;k++)spark(p,(Math.random()-0.5)*3,(Math.random()-0.5)*3,(Math.random()-0.5)*3,0.55+Math.random()*0.35,7,k?hex:0xffffff,0.5);},
    ()=>{scene.remove(m);const i=FX.tmp.indexOf(m);if(i>=0)FX.tmp.splice(i,1);if(done)done(B);},delay);}

/* ---------- camera ---------- */
function focusOn(p,ms,zoom){if(mode!=='play'||cam.mode==='plan')return;FX.focus={p:p.clone().multiplyScalar(0.55),until:FX.now+ms/1000,zoom:zoom||0.84};}
function shake(a){FX.shake=Math.max(FX.shake,a);}

/* ---------- banners: one line of ceremony for a milestone ---------- */
function banner(title,sub,tone){FX.banners.push({title,sub,tone});if(!FX.bannerBusy)nextBanner();}
function nextBanner(){if(mode!=='play')FX.banners.length=0;const b=FX.banners.shift(),el=$('banner');if(!b){FX.bannerBusy=false;return;}FX.bannerBusy=true;
  el.className='banner '+(b.tone||'you');el.innerHTML='<i></i><b>'+b.title+'</b><span>'+(b.sub||'')+'</span><i></i>';void el.offsetWidth;el.classList.add('on');
  const hex=b.tone==='foe'?0xff8f7a:0xf1dcae;wave(ZERO,hex,GIANT*1.05,440,1700,true,0.55);wave(ZERO,hex,GIANT*1.05,440,1700,true,0.3,260);
  sfx(b.tone==='foe'?'alert':'good');
  after(2500,()=>{el.classList.remove('on');after(450,nextBanner);});}
const ZERO=new THREE.Vector3();

/* ---------- habitats that grow ---------- */
const FUELHEX=0xf2b56b,RAREHEX=0xc9a2ee,WINHEX=0xffe7b8;
const RESHEX={fuel:0xf2b56b,vol:0x9ad3ea,met:0xc9ced8,rare:0xc9a2ee};
const shellMat=()=>new THREE.ShaderMaterial({uniforms:{color:{value:new THREE.Color(RAREHEX)},op:{value:0.3},time:{value:0}},blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,side:THREE.FrontSide,
  vertexShader:'varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.0);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform vec3 color;uniform float op;uniform float time;varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){float f=pow(1.0-abs(dot(vN,vV)),2.4);float h=0.75+0.25*sin(vP.y*5.0+time*1.6)*sin(vP.x*5.0-time*1.1);gl_FragColor=vec4(color*(f*h+0.03)*op,1.0);}'});
const litMat=hex=>new THREE.MeshStandardMaterial({color:hex,emissive:hex,emissiveIntensity:1.5,metalness:0.2,roughness:0.4});
const beamGeo=new THREE.CylinderGeometry(1,1,1,10,1,true);
const G={torus:(r,t)=>new THREE.TorusGeometry(r,t,14,64)};
function stationKey(h){return h.owner+'|'+h.grid.map(x=>x?x.slice(0,2):'-').join('');}
function station(h){
  const o=h.owner,m=S.moons[h.moon],g=new THREE.Group(),spin=new THREE.Group();g.add(spin);
  const count=t=>h.grid.filter(x=>x===t).length,nR=count('reactor'),nH=count('habitation'),nD=count('dock'),nW=count('weapons'),nS=count('shield'),nK=count('skimmer'),nE=count('extractor');
  const add=(geo,mat,x,y,z)=>{const s=new THREE.Mesh(geo,mat);s.position.set(x||0,y||0,z||0);spin.add(s);return s;};
  // the core every habitat starts with: ring, spokes, spindle, hub
  add(G.torus(2.6,0.34),pearl);const band=add(new THREE.TorusGeometry(2.6,0.36,8,72),bandMat[o]);band.scale.set(1,1,0.22);
  const spLen=6.4+Math.max(0,nR-1)*0.9+nH*0.5;const sp=add(new THREE.CylinderGeometry(0.16,0.16,spLen,16),pearl);sp.rotation.x=Math.PI/2;
  const hub=add(new THREE.SphereGeometry(0.62,24,16),pearl);hub.scale.set(1,1,1.7);
  for(let k=0;k<3;k++){const s=add(new THREE.CylinderGeometry(0.06,0.06,5.2,8),pearl);s.rotation.z=k*Math.PI/3;}
  const lit=[];
  // reactors: warm cores along the spindle
  for(let i=0;i<nR;i++){const z=(i%2?-1:1)*(1.7+0.95*Math.floor(i/2));add(new THREE.SphereGeometry(0.5,20,14),litMat(FUELHEX),0,0,z);
    const c=add(G.torus(0.72,0.07),pearl,0,0,z);c.rotation.set(0,0,0);const gl=glow(4.2,0,0.5);gl.material.color.setHex(FUELHEX);gl.position.set(0,0,z);spin.add(gl);}
  // habitation: more rings, with lit windows
  for(let i=0;i<nH;i++){const lvl=Math.floor(i/2)+1,z=(i%2?-1:1)*0.95*lvl,r=2.6-0.42*lvl;add(G.torus(r,0.24),pearl,0,0,z);
    const w=add(new THREE.TorusGeometry(r,0.255,6,64),litMat(WINHEX),0,0,z);w.scale.set(1,1,0.16);w.material.emissiveIntensity=0.9;
    for(let k=0;k<2;k++){const s=add(new THREE.CylinderGeometry(0.05,0.05,r*2,6),pearl,0,0,z);s.rotation.z=k*Math.PI/2+i;}}
  // docks: booms with parked craft and a running light
  for(let i=0;i<nD;i++){const a=i*2.4+0.6,arm=new THREE.Group();arm.rotation.z=a;spin.add(arm);
    const b=new THREE.Mesh(new THREE.BoxGeometry(3.4,0.2,0.2),pearl);b.position.x=4.5;arm.add(b);
    const pad=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.12,16),pearl);pad.position.x=6.2;pad.rotation.x=Math.PI/2;arm.add(pad);
    for(let k=0;k<2;k++){const s=new THREE.Mesh(shipGeo,shipMat);s.scale.setScalar(0.34);s.position.set(4.3+k*1.1,k?0.42:-0.42,0);s.rotation.y=Math.PI/2;arm.add(s);}
    const l=new THREE.Mesh(new THREE.SphereGeometry(0.16,10,8),litMat(0xffffff));l.position.x=6.9;arm.add(l);lit.push(l.material);}
  // defences: turrets on the rim, in the owner's colour
  for(let i=0;i<nW;i++){const a=i*Math.PI+Math.PI/2,x=2.6*Math.cos(a),y=2.6*Math.sin(a);add(new THREE.SphereGeometry(0.42,14,10),pearl,x,y,0.55);
    const br=add(new THREE.CylinderGeometry(0.07,0.07,1.3,8),pearl,x,y,1.2);br.rotation.x=Math.PI/2;add(new THREE.SphereGeometry(0.15,8,6),litMat(OHEX[o]),x,y,1.9);}
  // skimmers: a wide scoop
  for(let i=0;i<nK;i++){const z=-(spLen/2+1.2+i*1.3),c=add(new THREE.ConeGeometry(1.9,2.4,28,1,true),new THREE.MeshBasicMaterial({color:FUELHEX,transparent:true,opacity:0.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),0,0,z);c.rotation.x=Math.PI/2;
    add(G.torus(1.9,0.06),litMat(FUELHEX),0,0,z-1.2);}
  const gl=glow(9,0,0.32);gl.material.color.setHex(OHEX[o]);g.add(gl);
  // shielding: a shimmering shell, fuller with each module
  let shell=null;if(nS){shell=new THREE.Mesh(new THREE.SphereGeometry(4.3+0.25*nS,40,28),shellMat());shell.material.uniforms.op.value=0.22+0.2*Math.min(3,nS);g.add(shell);}
  // extractors: beams down to the moon, drawn in world space by the frame loop
  const beams=[],col=RESHEX[Object.keys(TYPES[m.type].yields)[0]];
  for(let i=0;i<nE;i++){const b=new THREE.Mesh(beamGeo,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.5,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));b.frustumCulled=false;
    const sp2=glow(5,0,0.9);sp2.material.color.setHex(col);scene.add(b);scene.add(sp2);beams.push({b,spot:sp2,hex:col});}
  return {g,spin,owner:o,key:stationKey(h),lit,shell,beams,mods:h.grid.filter(Boolean).length,born:-10,pop:-10};
}
function dropStation(sv){scene.remove(sv.g);for(const b of sv.beams){scene.remove(b.b);scene.remove(b.spot);}}
function stationSize(h){return (h===capOf(h.owner)?2.6:2.1)*(1+0.022*h.grid.filter(Boolean).length);}
// a new module: sparks, a ring of light, and the habitat swells for a moment
function builtFx(sv,hex){const p=sv.g.position;sv.pop=FX.now;flash(p,0xffffff,26,450);wave(p,hex,3,26,800,false,0.9);burst(p,hex,40,26,1.0,10);burst(p,0xffffff,16,14,0.7,7);
  tween(700,()=>{if(Math.random()<0.6)burst(p,hex,2,18,0.5,5);});}
const bq=new THREE.Quaternion(),UP=new THREE.Vector3(0,1,0),bd=new THREE.Vector3(),bs=new THREE.Vector3(),bt=new THREE.Vector3();
function stepStation(sv,h,mi,time){
  const m=S.moons[mi],mp=moonMesh[mi].position,hidden=FX.hide.has(mi);
  sv.g.position.copy(mp).add(bd.copy(mp).normalize().multiplyScalar(m.size+11));
  const age=time-sv.born,grow=hidden?0:age>=0.9?1:1+2.7*Math.pow(age/0.9-1,3)+1.7*Math.pow(age/0.9-1,2),pa=time-sv.pop,pop=pa<0.7?1+0.28*Math.exp(-5*pa)*Math.cos(pa*14):1;
  sv.g.visible=!hidden;sv.g.scale.setScalar(Math.max(0.0001,stationSize(h)*grow*pop));sv.spin.rotation.set(Math.PI/2.4,0,time*0.5+mi);
  const blink=0.4+1.8*Math.pow(0.5+0.5*Math.sin(time*2.4+mi),8);for(const l of sv.lit)l.emissiveIntensity=blink;
  if(sv.shell)sv.shell.material.uniforms.time.value=time+mi;
  // beams fan out from the habitat to the surface below it
  const n=sv.beams.length;bd.copy(mp).sub(sv.g.position).normalize();bt.set(-bd.z,0,bd.x).normalize();
  sv.beams.forEach((bm,i)=>{const vis=!hidden&&grow>0.95;bm.b.visible=bm.spot.visible=vis;if(!vis)return;
    const off=(i-(n-1)/2)*0.34,dir=bs.copy(bd).addScaledVector(bt,off).addScaledVector(UP,((i*7)%3-1)*0.22).normalize();
    const end=v2.copy(mp).addScaledVector(dir,-m.size*0.96),len=sv.g.position.distanceTo(end),pulse=0.5+0.5*Math.sin(time*3+i*1.7+mi);
    bm.b.position.copy(sv.g.position).lerp(end,0.5);bm.b.quaternion.copy(bq.setFromUnitVectors(UP,v.copy(end).sub(sv.g.position).normalize()));bm.b.scale.set(0.3+0.1*pulse,len,0.3+0.1*pulse);bm.b.material.opacity=0.5+0.35*pulse;
    bm.spot.position.copy(end);bm.spot.scale.setScalar(3.5+2*pulse);
    if(Math.random()<0.16){v.copy(sv.g.position).sub(end).normalize().multiplyScalar(len/1.1);spark(end,v.x,v.y,v.z,1.05,4.5,bm.hex,0);}});
}

/* ---------- actions ---------- */
const stPos=mi=>{const sv=stn.get(mi);return sv?sv.g.position:moonMesh[mi].position;};
function partnerOf(mi,o){const l=S.lanes.find(x=>x.owner===o&&(x.a===mi||x.b===mi));return l?(l.a===mi?l.b:l.a):null;}
// a habitat is founded: a ship crosses over, then the station unfolds and its lane lights up
function foundFx(mi,o,delay){
  const from=partnerOf(mi,o),l=S.lanes.find(x=>x.owner===o&&(x.a===mi||x.b===mi));FX.hide.add(mi);if(l)laneBorn.set(l,1e9);
  const arrive=()=>{FX.hide.delete(mi);const sv=stn.get(mi);if(!sv)return;sv.born=FX.now;const p=stPos(mi);
    flash(p,0xffffff,40,600);wave(p,OHEX[o],4,44,1100,false,0.9);wave(p,OHEX[o],4,30,900,false,0.5,150);burst(p,OHEX[o],70,34,1.4,12);if(l)laneBorn.set(l,FX.now+0.25);};
  after(delay||0,()=>{syncWorld();if(from===null||!stn.get(from)){arrive();return;}
    const a=stPos(from).clone();flash(a,OHEX[o],18,400);fly(a,stPos(mi),1300,OHEX[o],arrive);});
}
function raidOrigin(l,o){const con=connectedAt(S.t,o);let best=null,bd2=1e9;
  for(const h of S.habs){if(h.owner!==o||!con.has(h.moon)||!habStats(h).docks)continue;const d=Math.min(dist(h.moon,l.a,S.t),dist(h.moon,l.b,S.t));if(d<bd2){bd2=d;best=h.moon;}}return best;}
// a raid: two raiders close on the lane, and it breaks in a burst of light
function raidFx(l,o,delay){
  laneHold.add(l);
  after(delay||0,()=>{const mid=stPos(l.a).clone().lerp(stPos(l.b),0.5),from=raidOrigin(l,o),hex=OHEX[o];
    const boom=()=>{laneHold.delete(l);flash(mid,0xffffff,70,650);flash(mid,0xff8f6a,46,900);wave(mid,0xffb38a,3,60,1000,false,1);wave(mid,0xffffff,2,34,600,false,0.8);
      burst(mid,0xffc9a0,110,60,1.6,15,1.2);burst(mid,0xffffff,50,95,0.9,11,2.4);burst(mid,0xff7a4a,30,18,2.2,22,0.6);shake(mode==='play'?7:0);sfx('raid');};
    focusOn(mid,2300);
    if(from===null||!stn.get(from)){after(300,boom);return;}
    const a=stPos(from).clone();fly(a,mid,950,hex,null,0,1);fly(a,mid,950,hex,boom,140,-1);});
}
// a seizure: boarding craft cross over, then the habitat changes colour
function seizeFx(mi,o,from,delay){
  FX.defer.add(mi);
  after(delay||0,()=>{const hex=OHEX[o],p=stPos(mi).clone(),a=from!==null&&stn.get(from)?stPos(from).clone():null;
    const take=()=>{FX.defer.delete(mi);syncWorld();const sv=stn.get(mi);if(sv)sv.pop=FX.now;flash(p,hex,60,800);wave(p,hex,4,56,1200,false,1);wave(p,hex,4,40,1000,false,0.6,200);wave(p,hex,4,28,900,false,0.4,400);
      burst(p,hex,90,40,1.6,13);shake(mode==='play'?3:0);banner(S.moons[mi].name+(o?' is lost':' seized'),o?'The rival has taken your habitat':'It joins your network',o?'foe':'you');};
    focusOn(p,2400);sfx('capture');
    if(!a){after(300,take);return;}
    fly(a,p,1150,hex,null,0,1);fly(a,p,1150,hex,null,160,-1);fly(a,p,1150,hex,take,320,0);});
}
// income rises from each habitat as the turn settles
function incomeFx(){
  const con=connectedAt(S.t,0);let k=0;
  for(const h of S.habs){if(h.owner!==0||!con.has(h.moon))continue;const st=habStats(h),net={};RES.forEach(r=>{if(st.prod[r.k])net[r.k]=st.prod[r.k];});if(!Object.keys(net).length)continue;
    const mi=h.moon;after(140*k++,()=>{const s=scr[mi];if(!s||!s.vis||mode!=='play')return;const d=document.createElement('div');d.className='inc';d.innerHTML=resLine(net,true);
      d.style.left=s.x+'px';d.style.top=(s.y-s.r-30)+'px';labels.appendChild(d);setTimeout(()=>d.remove(),1900);burst(stPos(mi),0xf1dcae,10,10,0.7,5);});}
}
function fxSnap(){return {habs:new Map(S.habs.map(h=>[h.moon,h.owner])),raids:new Map(S.lanes.map(l=>[l,l.raid>0])),over:!!S.over};}
// everything the turn changed, played back in order once the moons have settled
function turnFx(snap){
  wave(ZERO,0xcfd8ea,GIANT*1.05,430,1300,true,0.28);
  const ev=[];
  for(const h of S.habs){const was=snap.habs.get(h.moon);
    const o=h.owner,side=o?'Coral':'Gold',nm=S.moons[h.moon].name;
    if(was===undefined){FX.hide.add(h.moon);const l=S.lanes.find(x=>x.owner===o&&(x.a===h.moon||x.b===h.moon));if(l)laneBorn.set(l,1e9);ev.push(d=>{foundFx(h.moon,o,d);after(d,()=>news(side+' founds a habitat at '+nm));});}
    else if(was!==o){FX.defer.add(h.moon);const from=partnerOf(h.moon,o);ev.push(d=>{seizeFx(h.moon,o,from,d);after(d,()=>news(side+' seizes '+nm+'. Scenes of mild outrage'));});}}
  for(const l of S.lanes)if(l.raid>0&&!snap.raids.get(l)){laneHold.add(l);ev.push(d=>{raidFx(l,1-l.owner,d);after(d,()=>news((l.owner?'Gold':'Coral')+' raiders cut the lane from '+S.moons[l.a].name+' to '+S.moons[l.b].name));});}
  let t=1200;ev.forEach(f=>{f(t);t+=1500;});
  after(1150,incomeFx);
  after(t+200,milestones);
  if(S.over&&!snap.over){FX.overHold=true;const w=S.over.winner;after(t+500,()=>{finale(w);news((w?'Coral':'Gold')+' holds the system. Everyone else is asked to leave quietly');});}
  return t;
}
function milestones(){
  if(!S.ms)S.ms={best:[moonCount(0,S.t),moonCount(1,S.t)],streak:S.streak.slice()};
  if(S.over){S.ms.streak=S.streak.slice();return;}
  const n=[moonCount(0,S.t),moonCount(1,S.t)],T=target(),ms=S.ms;
  if(S.streak[0]>ms.streak[0])banner('Holding the system',S.streak[0]+' of '+HOLD+' turns','you');
  else if(n[0]>ms.best[0])banner(n[0]>=T?'Majority':n[0]+' moons',n[0]>=T?'Hold '+T+' moons for '+HOLD+' turns':(T-n[0])+' more for a majority','you');
  if(S.streak[1]>ms.streak[1])banner('The rival is holding',S.streak[1]+' of '+HOLD+' turns. Cut a lane.','foe');
  else if(n[1]>ms.best[1]&&n[1]>=T)banner('Rival majority','Break its network before it holds for '+HOLD+' turns','foe');
  ms.best=[Math.max(ms.best[0],n[0]),Math.max(ms.best[1],n[1])];ms.streak=S.streak.slice();
}
// the last turn: the whole system answers
function finale(w){
  const hex=OHEX[w];banner(w?'System lost':'System held',w?'The rival holds Maw':'Maw is yours',w?'foe':'you');
  if(mode==='play'&&cam.mode!=='plan')cam.to={ph:0.86,d:fitD()*0.92,th:cam.th+1.1,slow:true};
  for(let k=0;k<5;k++)wave(ZERO,hex,GIANT*1.05,460,2000,true,0.5,k*450);
  for(let k=0;k<4;k++)after(k*520,()=>{for(const h of S.habs)if(h.owner===w){const p=stPos(h.moon);burst(p,hex,40,46,1.6,8,0.9);burst(p,0xffffff,12,30,1,6);wave(p,hex,4,40,1100,false,0.7);}});
  after(3000,()=>{FX.overHold=false;render();});
}
function fxTick(time){
  FX.dt=Math.min(0.05,Math.max(0,time-FX.now));FX.now=time;
  if(FX.tw.length){const list=FX.tw;FX.tw=[];const keep=[];
    for(const t of list){if(time<t.t0){keep.push(t);continue;}const u=t.dur?Math.min(1,(time-t.t0)/t.dur):1;if(t.fn)t.fn(u);if(u>=1){if(t.done)t.done();}else keep.push(t);}
    FX.tw=keep.concat(FX.tw);}
  stepParticles(FX.dt);
  pMat.uniforms.k.value=renderer.domElement.height/(2*Math.tan(camera.fov*Math.PI/360));
}
