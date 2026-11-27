/* ================= scene: renderer, shaders, giant, ring, nebula ================= */
const canvas=$('gl'), stage=$('stage');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setClearColor(0x03050a,1);
const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(34,1,5,30000);
const SUN=new THREE.Vector3(0.82,0.22,0.52).normalize();
const NOISE=`
float hash(vec3 p){p=fract(p*0.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+vec3(7.1,3.3,5.7);a*=.5;}return s;}`;
const VERT=`varying vec3 vObj;varying vec3 vN;varying vec3 vPosW;
void main(){vObj=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vPosW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const giantMat=new THREE.ShaderMaterial({uniforms:{sun:{value:SUN},time:{value:0}},vertexShader:VERT,fragmentShader:`precision highp float;
uniform vec3 sun;uniform float time;varying vec3 vObj;varying vec3 vN;varying vec3 vPosW;${NOISE}
void main(){vec3 p=normalize(vObj);float lat=p.y;
 vec3 q=vec3(p.x,p.y*3.,p.z);
 float warp=fbm(q*2.6+vec3(time*.012,0.,0.));
 float turb=fbm(vec3(p.x*5.,p.y*16.,p.z*5.)+warp*2.4+vec3(0.,0.,time*.01));
 float fine=fbm(vec3(p.x*14.,p.y*40.,p.z*14.)+turb*3.);
 float band=lat*13.+(warp-.5)*1.0+(turb-.5)*1.0;
 float t=.5+.5*sin(band*3.14159);
 vec3 c1=vec3(.94,.89,.78),c2=vec3(.74,.55,.36),c3=vec3(.50,.31,.20),c4=vec3(.80,.86,.90);
 vec3 col=mix(c2,c1,smoothstep(.15,.85,t));
 col=mix(col,c3,smoothstep(.52,.85,turb)*.55);
 col=mix(col,c4,smoothstep(.55,.9,fbm(q*5.+5.))*.4*(1.-t));
 col*=.86+.28*fine;
 vec2 dd=(vec2(atan(p.z,p.x),lat)-vec2(1.2,-.3))/vec2(.24,.085);float st=exp(-dot(dd,dd));
 col=mix(col,vec3(.82,.40,.24)*(.75+.5*fbm(p*16.+warp*5.)),st*.85);
 col*=mix(.7,1.,smoothstep(1.,.55,abs(lat)));
 vec3 N=normalize(vN);float nl=dot(N,sun);float lit=smoothstep(-.06,.42,nl);
 vec3 V=normalize(cameraPosition-vPosW);float fres=pow(1.-max(dot(N,V),0.),3.);
 vec3 c=col*(lit*vec3(1.12,1.04,.94)+vec3(.016,.03,.05))+vec3(.42,.62,1.)*fres*(lit*.5+.07);
 gl_FragColor=vec4(c,1.);}`});
const giant=new THREE.Mesh(new THREE.SphereGeometry(GIANT,96,64),giantMat);giant.rotation.z=0.05;scene.add(giant);
const atmo=new THREE.Mesh(new THREE.SphereGeometry(GIANT*1.045,64,48),new THREE.ShaderMaterial({uniforms:{sun:{value:SUN}},vertexShader:VERT,side:THREE.BackSide,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fragmentShader:`precision highp float;
uniform vec3 sun;varying vec3 vObj;varying vec3 vN;varying vec3 vPosW;
void main(){vec3 N=normalize(vN);vec3 V=normalize(cameraPosition-vPosW);float i=clamp(-dot(N,V)*3.4,0.,1.);i=i*i;
 float lit=smoothstep(-.25,.35,dot(N,sun));gl_FragColor=vec4(vec3(.5,.68,1.)*i*lit*.7,1.);}`}));scene.add(atmo);
function moonMat(m){return new THREE.ShaderMaterial({uniforms:{sun:{value:SUN},kind:{value:KIND[m.type].n},seed:{value:m.seed}},vertexShader:VERT,fragmentShader:`precision highp float;
uniform vec3 sun;uniform float kind;uniform float seed;const float GR=${GIANT.toFixed(1)};varying vec3 vObj;varying vec3 vN;varying vec3 vPosW;${NOISE}
float ridge(vec3 p){return 1.-abs(2.*fbm(p)-1.);}
float hgt(vec3 p){if(kind<.5)return fbm(p*2.5)*.3-pow(ridge(p*1.6),6.)*.6;if(kind<1.5)return fbm(p*2.6)*1.1;return fbm(p*2.4)*.8;}
void main(){vec3 p=normalize(vObj)+seed;float e=.05;float h0=hgt(p);
 vec3 g=vec3(hgt(p+vec3(e,0.,0.))-h0,hgt(p+vec3(0.,e,0.))-h0,hgt(p+vec3(0.,0.,e))-h0)/e;
 vec3 N=normalize(normalize(vN)-g*.11);vec3 col;vec3 glow=vec3(0.);
 if(kind<.5){col=mix(vec3(.74,.82,.90),vec3(.97,.98,1.),fbm(p*5.));col=mix(col,vec3(.50,.40,.34),pow(ridge(p*1.6),6.)*.8);col=mix(col,vec3(.62,.74,.86),smoothstep(.55,.75,fbm(p*1.7+4.))*.5);}
 else if(kind<1.5){col=mix(vec3(.36,.34,.32),vec3(.78,.74,.68),fbm(p*3.));col=mix(col,vec3(.17,.17,.18),smoothstep(.52,.68,fbm(p*1.8+3.))*.6);}
 else{float s=fbm(p*4.);col=mix(vec3(.88,.76,.34),vec3(.78,.42,.14),smoothstep(.38,.68,s));float d=fbm(p*3.+9.);col=mix(col,vec3(.11,.09,.08),smoothstep(.56,.68,d));glow=vec3(1.,.36,.06)*smoothstep(.70,.78,d)*1.3;}
 float nl=dot(N,sun);float lit=smoothstep(-.02,.3,nl)*max(nl,0.)*1.35;
 float ts=dot(vPosW,sun);float ds=length(vPosW-ts*sun);if(ts<0.)lit*=smoothstep(GR*.96,GR*1.07,ds);
 vec3 V=normalize(cameraPosition-vPosW);float rim=pow(1.-max(dot(normalize(vN),V),0.),2.5);
 vec3 fill=vec3(.34,.55,.78)*(max(dot(N,normalize(vec3(-.5,.6,-.6))),0.)*.27+.15);
 gl_FragColor=vec4(col*(lit*vec3(1.,.96,.9)+fill)+vec3(.45,.66,1.)*rim*.2+glow,1.);}`});}
// stars
(function(){const r=rng(99);for(const [n,size,op] of [[1400,1.2,.55],[260,2.1,.9]]){const a=new Float32Array(n*3);
  for(let i=0;i<n;i++){const u=r()*2-1,th=r()*TAU,s=Math.sqrt(1-u*u);a[i*3]=9000*s*Math.cos(th);a[i*3+1]=9000*u;a[i*3+2]=9000*s*Math.sin(th);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));
  scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xdfe8ff,size,sizeAttenuation:false,transparent:true,opacity:op,depthWrite:false})));}})();
// nebula, baked once into a cube map so it costs nothing per frame
(function(){const ns=new THREE.Scene();ns.add(new THREE.Mesh(new THREE.SphereGeometry(100,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:VERT,fragmentShader:`precision highp float;varying vec3 vObj;varying vec3 vN;varying vec3 vPosW;${NOISE}
void main(){vec3 d=normalize(vObj);float w=fbm(d*2.2+3.);float n=fbm(d*3.+w*2.5);float n2=fbm(d*1.4+11.);
 float plane=exp(-pow(dot(d,normalize(vec3(.25,.9,-.35)))*2.4,2.));
 float wisp=pow(smoothstep(.34,.80,n),1.5)*(.22+.78*plane);
 vec3 a=vec3(.11,.10,.34),b=vec3(.04,.28,.32),c=vec3(.46,.21,.10);
 vec3 col=mix(a,b,smoothstep(.35,.65,n2));col=mix(col,c,smoothstep(.52,.78,fbm(d*2.+w+20.))*.85);
 float dark=smoothstep(.48,.74,fbm(d*5.+w*3.+7.));
 gl_FragColor=vec4(col*wisp*(1.-dark*.75)*2.3+vec3(.010,.013,.028),1.);}`})));
 const rt=new THREE.WebGLCubeRenderTarget(1024);const cc=new THREE.CubeCamera(1,1000,rt);cc.update(renderer,ns);scene.background=rt.texture;})();
const GLOW=(function(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.12,'rgba(255,244,222,.8)');g.addColorStop(.4,'rgba(255,222,170,.16)');g.addColorStop(1,'rgba(255,200,140,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);})();
function glow(scale,sy,opacity){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity}));sp.scale.set(scale,sy||scale,1);return sp;}
[[3000,0,1],[11000,170,.55],[900,0,1]].forEach(a=>{const sp=glow(a[0],a[1],a[2]);sp.position.copy(SUN).multiplyScalar(12000);scene.add(sp);});
// ring system in the gap between Maw and the first orbit, with Maw's shadow falling across it
(function(){const R0=GIANT*1.2,R1=GIANT*1.74;const m=new THREE.Mesh(new THREE.RingGeometry(R0,R1,200,1),new THREE.ShaderMaterial({uniforms:{sun:{value:SUN}},vertexShader:VERT,transparent:true,side:THREE.DoubleSide,depthWrite:false,fragmentShader:`precision highp float;
uniform vec3 sun;varying vec3 vObj;varying vec3 vN;varying vec3 vPosW;${NOISE}
void main(){float r=length(vPosW.xz);float u=(r-${R0.toFixed(1)})/${(R1-R0).toFixed(1)};
 float d=.5+.5*sin(u*46.+noise(vec3(u*9.,0.,1.))*9.);d=d*.6+.4*noise(vec3(u*70.,2.,0.));
 d*=smoothstep(0.,.05,u)*smoothstep(1.,.92,u);d*=1.-.92*smoothstep(.03,.0,abs(u-.60));d*=1.-.7*smoothstep(.015,.0,abs(u-.27));
 float t=dot(vPosW,sun);float ds=length(vPosW-t*sun);float sh=t<0.?smoothstep(${(GIANT*.97).toFixed(1)},${(GIANT*1.05).toFixed(1)},ds):1.;
 vec3 col=mix(vec3(.60,.52,.44),vec3(.96,.91,.82),noise(vec3(u*26.,5.,0.)));
 gl_FragColor=vec4(col*(.05+.95*sh),d*.82);}`}));m.rotation.x=-Math.PI/2;m.renderOrder=2;scene.add(m);})();
// orbits, belt
function circle(rad,color,opacity,parent){const pts=[];for(let i=0;i<=256;i++){const a=i/256*TAU;pts.push(new THREE.Vector3(rad*Math.cos(a),0,rad*Math.sin(a)));}
  const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color,transparent:true,opacity,depthWrite:false}));l.frustumCulled=false;(parent||scene).add(l);return l;}
circle(BELT,0xe59ac4,0.4);
const belt=new THREE.Mesh(new THREE.RingGeometry(GIANT,BELT,128,1),new THREE.MeshBasicMaterial({color:0xd9649f,transparent:true,opacity:0.05,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));
belt.rotation.x=-Math.PI/2;scene.add(belt);
