
/* ================= app: title screen, sound, tutorial ================= */
const look={x:0,y:0},vr=new THREE.Vector3(),vu=new THREE.Vector3(),vl=new THREE.Vector3();

/* ---------- sound ---------- */
// Music streams through media elements; short effects are decoded once into WebAudio buffers.
// Browsers allow sound only after a tap or key press, so everything starts on the first gesture.
const AU={set:{music:0.55,sfx:0.7,mute:false},ctx:null,gain:null,buf:{},el:{},mood:'none',cur:null,ix:0,unlocked:false,fid:0};
try{Object.assign(AU.set,JSON.parse(localStorage.getItem('maw-audio')||'{}'));}catch(_){}
const TRACKS={title:['title'],game:['orbit1','orbit2'],victory:['victory'],defeat:['defeat']};
const CLIPS={found:0.7,link:0.5,unlink:0.35,raid:0.7,capture:0.7,start:0.8,turn:0.5,select:0.3,build:0.55};
function saveAudio(){try{localStorage.setItem('maw-audio',JSON.stringify(AU.set));}catch(_){}}
function mvol(){return AU.set.mute?0:AU.set.music*0.8;}
function svol(){return AU.set.mute?0:AU.set.sfx;}
function track(name){let e=AU.el[name];if(!e){e=AU.el[name]=new Audio('audio/'+name+'.mp3');e.preload='auto';e.addEventListener('ended',()=>{if(AU.cur===e)nextTrack();});}return e;}
function fade(e,to,ms,then){const from=e.volume,t0=performance.now(),id=e._f=++AU.fid;
  (function step(){if(e._f!==id)return;const u=Math.min(1,(performance.now()-t0)/ms);try{e.volume=Math.max(0,Math.min(1,from+(to-from)*u));}catch(_){}
    if(u<1)setTimeout(step,40);else if(then)then();})();}
function playTrack(name){const e=track(name),old=AU.cur;
  if(old&&old!==e)fade(old,0,1200,()=>old.pause());
  AU.cur=e;e.muted=AU.set.mute;e.loop=AU.mood==='title';
  if(old!==e){try{e.currentTime=0;}catch(_){}try{e.volume=0;}catch(_){}}
  const p=e.play();if(p&&p.catch)p.catch(()=>{});fade(e,mvol(),1500);}
function nextTrack(){const list=TRACKS[AU.mood];if(!list)return;
  if(AU.mood==='victory'||AU.mood==='defeat'){AU.mood='title';AU.ix=0;playTrack('title');return;}
  AU.ix=(AU.ix+1)%list.length;playTrack(list[AU.ix]);}
function music(mood){if(AU.mood===mood)return;AU.mood=mood;if(!AU.unlocked)return;
  if(mood==='none'){const o=AU.cur;AU.cur=null;if(o)fade(o,0,800,()=>o.pause());return;}
  AU.ix=mood==='game'?S.seed%2:0;playTrack(TRACKS[mood][AU.ix]);}
function applyAudio(){const e=AU.cur;if(e){e.muted=AU.set.mute;e._f=0;try{e.volume=mvol();}catch(_){}}}
function unlock(){if(AU.unlocked)return;AU.unlocked=true;
  try{const Ctx=window.AudioContext||window.webkitAudioContext;AU.ctx=new Ctx();AU.gain=AU.ctx.createGain();AU.gain.connect(AU.ctx.destination);
    Object.keys(CLIPS).forEach(n=>{fetch('audio/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>AU.ctx.decodeAudioData(b,d=>{AU.buf[n]=d;},()=>{})).catch(()=>{});});}catch(_){}
  const m=AU.mood;AU.mood='none';music(m);}
function tone(f0,f1,dur,type,vol,at){const c=AU.ctx,t=c.currentTime+(at||0),o=c.createOscillator(),g=c.createGain();o.type=type;
  o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g);g.connect(AU.gain);o.start(t);o.stop(t+dur+0.02);}
const SYN={
  click:()=>tone(1500,1100,0.05,'sine',0.22),
  tick:()=>tone(880,700,0.045,'sine',0.2),
  error:()=>{tone(170,120,0.12,'triangle',0.5);tone(150,100,0.14,'triangle',0.5,0.13);},
  alert:()=>{tone(520,500,0.16,'sine',0.28);tone(520,500,0.2,'sine',0.28,0.22);},
  good:()=>{tone(660,660,0.12,'sine',0.2);tone(990,990,0.26,'sine',0.18,0.1);}
};
function sfx(n){if(!AU.unlocked||!svol())return;
  try{
    if(AU.ctx){if(AU.ctx.state==='suspended')AU.ctx.resume();AU.gain.gain.value=svol();
      if(AU.buf[n]){const s=AU.ctx.createBufferSource(),g=AU.ctx.createGain();s.buffer=AU.buf[n];g.gain.value=CLIPS[n];s.connect(g);g.connect(AU.gain);s.start();return;}
      if(SYN[n]){SYN[n]();return;}}
    if(CLIPS[n]){const a=new Audio('audio/'+n+'.mp3');a.volume=Math.min(1,svol()*CLIPS[n]);const p=a.play();if(p&&p.catch)p.catch(()=>{});}
  }catch(_){}}
window.addEventListener('pointerdown',unlock,{capture:true});window.addEventListener('keydown',unlock,{capture:true});
document.addEventListener('visibilitychange',()=>{const e=AU.cur;if(!e)return;if(document.hidden)e.pause();else if(AU.unlocked){const p=e.play();if(p&&p.catch)p.catch(()=>{});}});

/* ---------- volume in play ---------- */
let volOpen=false,volHtml='';
function renderVol(){const el=$('volpop');if(!volOpen||mode!=='play'){el.hidden=true;volHtml='';return;}
  const s='<h3>Sound</h3><label><span>Music</span><input type="range" id="vmusic" min="0" max="1" step="0.05" value="'+AU.set.music+'" aria-label="Music volume"></label>'+
    '<label><span>Effects</span><input type="range" id="vsfx" min="0" max="1" step="0.05" value="'+AU.set.sfx+'" aria-label="Effects volume"></label>'+
    '<button class="skip" data-act="mute">'+(AU.set.mute?'Sound on':'Mute all')+'</button>',key=s+AU.set.mute;
  el.hidden=false;if(key!==volHtml){volHtml=key;el.innerHTML=s;}}

/* ---------- title ---------- */
let titleHtml='';
function renderTitle(){
  const el=$('tmenu'),t=$('title');t.classList.toggle('gate',gate);$('begin').hidden=!gate;
  if(gate)t.dataset.act='begin';else delete t.dataset.act;
  let s='';
  if(!gate&&mode==='title'){
    const b=(a,icon,name,sub,cls)=>'<button class="tb glass '+(cls||'')+'" data-act="'+a+'">'+I(icon)+'<span><b>'+name+'</b><small>'+sub+'</small></span></button>';
    const cap=saved&&saved.habs.find(h=>h.owner===0),can=!!saved&&!saved.over&&!!cap;
    if(can)s+=b('continue',P.go,'Continue',(saved.tut?'Tutorial, turn ':'Turn ')+saved.t+' at '+saved.moons[cap.moon].name,'first');
    s+=b('newgame',P.plan,'New game','A new moon system every time',can?'':'first');
    s+=b('tutorial',P.star,'Tutorial','A guided first game, about five minutes','');
    s+=b('sound',AU.set.mute?P.mute:P.sound,'Sound',AU.set.mute?'Muted':'Music and effects','');
    if(soundOpen)s+='<div class="tb glass snd"><label><span>Music</span><input type="range" id="vmusic" min="0" max="1" step="0.05" value="'+AU.set.music+'" aria-label="Music volume"></label>'+
      '<label><span>Effects</span><input type="range" id="vsfx" min="0" max="1" step="0.05" value="'+AU.set.sfx+'" aria-label="Effects volume"></label>'+
      '<button class="skip" data-act="mute">'+(AU.set.mute?'Sound on':'Mute all')+'</button></div>';
  }
  if(s!==titleHtml){titleHtml=s;el.innerHTML=s;}
}
function showTitle(){mode='title';volOpen=false;stage.classList.add('at-title');S.sel=null;S.cell=null;S.preview=0;$('preview').value=0;$('logsheet').hidden=true;
  cam.to={ph:1.22,d:fitD()*(camera.aspect>1?0.52:0.85),th:cam.th};music('title');}
function enterGame(){mode='play';hasSave=true;demo=false;clearFlyers();soundOpen=false;stage.classList.remove('at-title');setView('tilt');music('game');sfx('start');}
function through(fn){const f=$('fade');f.classList.add('on');setTimeout(()=>{fn();render();f.classList.remove('on');},380);}

/* ---------- tutorial: one fixed game, taught by doing ---------- */
function setupTutorial(){
  newGame(1168);
  const M=S.moons,home=capOf(0).moon,foe=capOf(1).moon,rocky=M.map((m,i)=>i).filter(i=>M[i].type==='rocky');
  const mine=rocky.slice().sort((a,b)=>Math.abs(M[a].r-M[home].r)-Math.abs(M[b].r-M[home].r))[0];
  const theirs=rocky.filter(i=>i!==mine).sort((a,b)=>Math.abs(M[a].r-M[foe].r)-Math.abs(M[b].r-M[foe].r))[0];
  M[foe].a0=M[home].a0+1.2;if(theirs!==undefined)M[theirs].a0=M[foe].a0+0.3;   // the rival starts close enough to raid early
  S.sel=null;S.tut={i:0,t0:0,sz:null,z:{home,foe,mine}};
}
const N=i=>'<b>'+S.moons[i].name+'</b>', ic=k=>I(P[k]);
const cnt=(mi,type)=>{const h=habAt(mi);return h?h.grid.filter(x=>x===type).length:0;};
const q=sel=>[...stage.querySelectorAll(sel)];
const tiles=f=>q('.tile.empty').filter(e=>f(+e.dataset.v));
const powTiles=()=>q('.tile.empty.pow');
const pick=(tool,alt)=>S.tool===tool&&S.cell===null?alt():q('.pal [data-v="'+tool+'"]');
const raided=()=>S.lanes.some(l=>l.owner===1&&l.raid>0);
function raidMoon(){const l=S.lanes.find(x=>x.owner===1&&!raidCheck(x,0));if(!l)return null;const c=capOf(1);return c&&l.a===c.moon?l.b:l.a;}
const seizable=()=>S.habs.find(h=>h.owner===1&&!captureCheck(h,0));
const mineOk=z=>{const h=habAt(z.mine);return !!h&&h.owner===0;};
const TUT=[
  {next:'Begin',text:z=>'Welcome to the Maw system. '+N(z.home)+', in gold, is your capital. A rival holds '+N(z.foe)+', in coral. Whoever holds more than half of the moons wins.<span class="hint">Drag to look around. Pinch or scroll to zoom.</span>'},
  {enter:z=>focusMoon(z.home),text:z=>'Tap '+N(z.home)+', your capital.',moon:z=>z.home,done:z=>S.sel===z.home},
  {at:z=>z.home,orders:1,enter:()=>{S.tool='extractor';S.cell=null;},
    text:()=>'A habitat is a grid of modules. A module only works when it touches a reactor '+ic('reactor')+', and the glowing slots do. Tap one to build an extractor '+ic('extractor')+'.',
    els:()=>pick('extractor',powTiles),done:z=>cnt(z.home,'extractor')>=2},
  {at:z=>z.home,orders:1,text:()=>'Now pick Habitation '+ic('habitation')+' and place it next to an extractor. It adds +1 to every extractor it touches.',
    els:z=>pick('habitation',()=>{const g=habAt(z.home).grid;return tiles(k=>nb(k).some(x=>g[x]==='extractor'));}),done:z=>cnt(z.home,'habitation')>=2},
  {at:z=>z.home,orders:1,text:()=>'One more: pick Dock '+ic('dock')+' and place it on a glowing slot. A dock extends your reach and lets you raid.',
    els:()=>pick('dock',powTiles),done:z=>habStats(habAt(z.home)).docks>=1},
  {text:()=>'Every action spends one order '+ic('order')+', and you get three a turn. Now end the turn: every moon moves one step and the rival acts.',els:()=>[$('end')],done:()=>S.t>S.tut.t0},
  {text:()=>'The moons have moved. Drag the ghost preview '+ic('clock')+' to see where they will be in the turns ahead.',els:()=>q('.scrub'),done:()=>S.preview>=3},
  {enter:z=>{S.sel=null;S.preview=0;$('preview').value=0;focusMoon(z.mine);},text:z=>N(z.mine)+', marked +, is within reach of your capital right now. That is a launch window. Tap it.',moon:z=>z.mine,done:z=>S.sel===z.mine||!!habAt(z.mine)},
  {at:z=>habAt(z.mine)?null:z.mine,text:z=>{const c=foundCheck(z.mine);return c.ok?'Found a habitat here '+ic('rocket')+'. It costs metals and volatiles, and a supply lane ties it to your capital.':c.why+' End the turn and try again.';},
    els:z=>foundCheck(z.mine).ok?q('[data-act="found"]'):[$('end')],done:z=>!!habAt(z.mine)},
  {at:z=>mineOk(z)?z.mine:null,orders:1,enter:()=>{S.tool='extractor';S.cell=null;},text:()=>'Rocky moons yield metals '+ic('met')+'. Build an extractor '+ic('extractor')+' next to the reactor.',
    els:()=>pick('extractor',powTiles),done:z=>!mineOk(z)||cnt(z.mine,'extractor')>=1},
  {next:'Got it',text:()=>'Top left are your stores and what they gain next turn. The track in the middle counts the moons each side holds. Hold '+target()+' connected moons for '+HOLD+' turns and the system is yours.',els:()=>[$('res'),$('ctrl')]},
  {text:()=>'End the turn.',els:()=>[$('end')],done:()=>S.t>S.tut.t0},
  {text:()=>{const m=raidMoon();return m===null?'No rival lane is within reach this turn. End the turn and look again.':'The rival has tied its moons together with a lane. Tap '+N(m)+'.';},
    enter:()=>{S.sel=null;focusMoon(raidMoon());},moon:()=>raidMoon(),els:()=>raidMoon()===null?[$('end')]:[],done:()=>raided()||(raidMoon()!==null&&S.sel===raidMoon())},
  {at:()=>raided()?null:raidMoon(),orders:1,text:()=>raidMoon()===null?'No rival lane is within reach this turn. End the turn and look again.':'Raid this lane '+ic('raid')+'. It costs 3 volatiles and one order and cuts the lane for 4 turns. A habitat cut off from its capital produces nothing.',
    els:()=>raidMoon()===null?[$('end')]:q('[data-act="raid"]:not(:disabled)'),done:()=>raided()},
  {text:()=>{const h=S.habs.find(x=>x.owner===1&&x.cut>0);return 'The lane is cut. A habitat cut off for '+HOLD+' turns can be seized'+(h?': '+N(h.moon)+' stands at '+h.cut+' of '+HOLD:'')+'. Spend your orders as you like, then end the turn.';},
    els:()=>[$('end')],done:()=>!!seizable()||(!raided()&&!S.habs.some(x=>x.owner===1&&x.cut>0))},
  {enter:()=>{const h=seizable();S.tut.sz=h?h.moon:null;if(h){S.sel=null;focusMoon(h.moon);}},
    text:()=>{const m=S.tut.sz;return m===null?'The rival got its lane back before you could seize anything. That happens. Raid again whenever a lane is within reach.':S.sel===m?'Seize it '+ic('seize')+' for 6 metals. It joins your network with everything built on it.':N(m)+' has been cut off long enough. Tap it.';},
    moon:()=>S.tut.sz!==null&&S.sel!==S.tut.sz?S.tut.sz:null,els:()=>S.sel===S.tut.sz?q('[data-act="capture"]'):[],next:()=>S.tut.sz===null?'Continue':'',
    done:()=>{const m=S.tut.sz;if(m===null)return false;const h=habAt(m);return !h||h.owner===0||h.cut<HOLD;}},
  {next:'Carry on',text:()=>'That is the whole game: grow, link, raid, seize. A Defence module '+ic('weapons')+' guards your own short lanes against the same trick. The rest is yours to decide.'}
];
// turn the view only when the moon the coach points at is hidden behind a panel or off screen
function focusMoon(i){if(i===null||i===undefined||mode!=='play'||cam.mode==='plan')return;const s=scr[i],w=stage.clientWidth,h=stage.clientHeight;
  if(s&&s.vis&&s.x>w*0.06&&s.x<w*0.64&&s.y>h*0.3&&s.y<h*0.84)return;cam.to={ph:1.02,d:cam.d,th:ang(i,S.t)-0.45};}
function tutGo(){S.tut.i++;S.tut.t0=S.t;const st=TUT[S.tut.i];if(!st){S.tut=null;return;}if(st.enter)st.enter(S.tut.z);}
function tutAdvance(){
  if(!S.tut||mode!=='play')return;
  for(let k=0;k<TUT.length&&S.tut;k++){const st=TUT[S.tut.i];if(!st){S.tut=null;break;}if(!st.done||!st.done(S.tut.z))break;tutGo();sfx('good');}
}
let coachHtml='';
function coachPaint(){
  const el=$('coach'),on=!!S.tut&&mode==='play'&&!S.over;stage.classList.toggle('tut',on);
  q('.hl').forEach(e=>e.classList.remove('hl'));tutMoon=null;
  if(!on){el.hidden=true;coachHtml='';return;}
  const z=S.tut.z,st=TUT[S.tut.i];let text=st.text(z),moon=st.moon?st.moon(z):null,els=st.els?st.els(z):[],btn=typeof st.next==='function'?st.next(z):st.next;
  const at=st.at?st.at(z):null;
  if(at!==null&&at!==undefined&&S.sel!==at){text='Tap '+N(at)+' to open it.';moon=at;els=[];}
  else if(st.orders&&S.orders<1){text='No orders left this turn. End the turn to get three new ones.';els=[$('end')];moon=null;}
  const s='<p>'+text+'</p><div class="cf"><div class="bar"><i style="width:'+Math.round(100*(S.tut.i+1)/TUT.length)+'%"></i></div>'+(btn?'<button class="primary" data-act="tnext">'+btn+'</button>':'')+'<button class="skip" data-act="tskip" data-tip="Leave the tutorial and play on">Skip</button></div>';
  el.hidden=false;if(s!==coachHtml){coachHtml=s;el.innerHTML=s;}
  els.forEach(e=>e&&e.classList.add('hl'));tutMoon=moon;
}
