/* ---------- 立體第一人稱（three.js）：這裡只管畫，規則仍在 fp.js ---------- */
/* 畫法：線描。每個形體是淡彩（或紺底）加墨線（或金線）輪廓，甲片、木紋用線紋貼圖；車與甲冑參照《武經總要》巷戰車、槍車、步人甲、馬甲圖。 */
let T3=null;const RG=8.6,U3={};
/* 畫面變卡時自動減輕：QL 0–3，立體畫面解析度依序 ×1、×.8、×.64、×.5，2 以上沙塵減量。只降不升，免得來回跳。 */
let QL=0,QF=16,QBad=0,QW=0;const QS=[1,.8,.64,.5],QDK=[1,1,.55,.3];
function qual3(ms){if(!(ms>0)||ms>1000)return;ms=Math.min(ms,250);QW+=ms;QF+=(ms-QF)*.08;if(QW<1500)return;if(QF>31)QBad+=ms;else QBad=Math.max(0,QBad-ms*2);if(QBad>1200&&QL<3){QL++;QBad=0;QW=0;QF=20}}
function init3(){if(T3!==null)return T3;try{if(!window.THREE)throw 0;const T=THREE,R=new T.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});const cam=new T.PerspectiveCamera(),scene=new T.Scene();cam.matrixAutoUpdate=true;scene.add(cam);T3={R,cam,scene,th:{},fr:0,t:0,P:[],M:new T.Matrix4(),Q:new T.Quaternion(),V:new T.Vector3(),S:new T.Vector3(),uL:{value:new T.Vector3(0,1,0)},uFog:{value:new T.Color()},uFogR:{value:new T.Vector2(10,90)},uPx:{value:2},pt:{},uSA:{value:new T.Vector4(0,0,0,1)},uSB:{value:new T.Vector4(.3,.72,0,0)},uRim:{value:new T.Color(0)},uSunC:{value:new T.Color(0)},uSunV:{value:new T.Vector3(0,0,-1)}};$('gl').addEventListener('webglcontextlost',e=>e.preventDefault())}catch(e){T3=false;$('gl').hidden=true}return T3}
const fixCap=g=>{const n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<n.count;i++)if(Math.abs(n.getY(i))>.999)u.setY(i,.5);return g};
function geo(k){if(U3[k])return U3[k];const T=THREE;let g;
 if(k=='box')g=new T.BoxGeometry(1,1,1);else if(k=='cyl')g=fixCap(new T.CylinderGeometry(1,1,1,16));else if(k=='cyl6')g=fixCap(new T.CylinderGeometry(1,1,1,8));
 else if(k=='cone')g=fixCap(new T.ConeGeometry(1,1,16));else if(k=='cone5')g=fixCap(new T.ConeGeometry(1,1,8));else if(k=='disc')g=new T.CircleGeometry(1,18).rotateX(-Math.PI/2);
 else if(k=='rim')g=new T.TorusGeometry(1,.06,8,44).rotateY(Math.PI/2);else if(k=='ring')g=new T.TorusGeometry(1,.2,6,16);else if(k=='rock')g=new T.DodecahedronGeometry(1,0);else if(k=='plane')g=new T.PlaneGeometry(1,1);
 else if(k=='sph')g=new T.SphereGeometry(1,16,12);else if(k.startsWith('tc'))g=fixCap(new T.CylinderGeometry(+k.slice(2)/20,1,1,14));
 else if(k=='arch')g=new T.CylinderGeometry(1,1,1,20,1,true,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2);else if(k=='hdisc')g=new T.CircleGeometry(1,18,0,Math.PI);
 else if(k=='curt')g=new T.CylinderGeometry(.62,1,1,14,1,true,.75,TAU-1.5);
 else if(k=='tuft'){const p=[];sd=7;for(let i=0;i<6;i++){const a=i/6*TAU+rr(-.3,.3),c=Math.cos(a),s=Math.sin(a),h=rr(.55,1),l=rr(.25,.6);p.push(c*.12-s*.06,0,s*.12+c*.06,c*.12+s*.06,0,s*.12-c*.06,c*l,h,s*l)}g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals()}
 return U3[k]=g}
const mk_=(m,k)=>m&&m[k]?m[k]:m;
function B(p,m,w,h,d,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new THREE.Mesh(geo('box'),mk_(m,'box'));o.scale.set(w,h,d);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);p.add(o);return o}
function Cy(p,m,r,h,x=0,y=0,z=0,rx=0,rz=0,k='cyl'){const o=new THREE.Mesh(geo(k),mk_(m,'cyl'));o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.set(rx,0,rz);p.add(o);return o}
function Sp(p,m,sx,sy,sz,x=0,y=0,z=0){const o=new THREE.Mesh(geo('sph'),mk_(m,'sph'));o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o}
function Tc(p,m,rt,rb,h,x=0,y=0,z=0,rx=0,dz=1,rz=0){const o=new THREE.Mesh(geo('tc'+Math.round(rt/rb*20)),mk_(m,'cyl'));o.scale.set(rb,h,rb*dz);o.position.set(x,y,z);o.rotation.set(rx,0,rz);p.add(o);return o}
function Ms(p,k,m,v,sx,sy,sz,x=0,y=0,z=0){const o=new THREE.Mesh(geo(k),mk_(m,v));o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o}
function Pv(p,x=0,y=0,z=0){const o=new THREE.Group();o.position.set(x,y,z);p.add(o);return o}
const UP3=()=>new THREE.Vector3(0,1,0);
function span(o,a,b,r){const A=new THREE.Vector3(...a),d=new THREE.Vector3(...b).sub(A);o.scale.set(r,d.length(),r);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(UP3(),d.normalize());return o}
function Rod(p,m,a,b,r,k='cyl6'){const o=new THREE.Mesh(geo(k),mk_(m,'cyl'));p.add(o);return span(o,a,b,r)}
// 把不會動的一組形體合成少數幾個網格（同材質併在一起），省繪製次數
function bake(g){g.updateMatrixWorld(true);const T=THREE,inv=new T.Matrix4().copy(g.matrixWorld).invert(),by=new Map();g.traverse(o=>{if(o.isMesh&&o.geometry.attributes.uv){if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push([o.geometry,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)])}});
 const out=new T.Group();out.position.copy(g.position);out.quaternion.copy(g.quaternion);out.scale.copy(g.scale);
 for(const[mat,L]of by){let n=0;const G=L.map(([ge,m])=>{const q=(ge.index?ge.toNonIndexed():ge.clone()).applyMatrix4(m);n+=q.attributes.position.count;return q}),P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let i=0;for(const q of G){P.set(q.attributes.position.array,i*3);N.set(q.attributes.normal.array,i*3);U.set(q.attributes.uv.array,i*2);i+=q.attributes.position.count;q.dispose()}
  const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(P,3));bg.setAttribute('normal',new T.BufferAttribute(N,3));bg.setAttribute('uv',new T.BufferAttribute(U,2));const me=new T.Mesh(bg,mat);me.frustumCulled=false;out.add(me)}
 if(g.parent){const p=g.parent;p.remove(g);p.add(out)}return out}
/* 線描材質：兩階淡彩＋等寬輪廓線（方體用面的邊、圓體用視線切線）＋線紋貼圖 */
const LV=`varying vec3 vN;varying vec3 vV;varying vec2 vUv;void main(){vec4 p=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
vec4 mv=modelViewMatrix*p;vN=normalMatrix*n;vV=-mv.xyz;vUv=uv;gl_Position=projectionMatrix*mv;}`;
const LF=`uniform vec3 fill;uniform vec3 shade;uniform vec3 ink;uniform vec3 L;uniform vec3 fogC;uniform vec2 fogR;uniform float px;uniform vec2 rep;uniform float pa;uniform float la;uniform float hk;uniform vec4 sA;uniform vec4 sB;uniform vec3 rimC;uniform vec3 sunC;uniform vec3 sunV;uniform sampler2D nz;
#ifdef PAT
uniform sampler2D pat;
#endif
varying vec3 vN;varying vec3 vV;varying vec2 vUv;
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 v=normalize(vV);float ndl=dot(n,L)*.5+.5,tn=smoothstep(sB.x,sB.y,ndl),ndv=abs(dot(n,v));vec3 c=mix(shade,fill,tn);
c=mix(c,ink,sA.x*hk*(1.-tn)*step(.56,fract((gl_FragCoord.x+gl_FragCoord.y)/(px*3.6))));
c*=1.+(texture2D(nz,vUv*1.7+fill.xy*9.).r-.5)*sA.z;
c+=rimC*(sA.y*pow(1.-ndv,2.6)*(.3+.7*smoothstep(-.2,.7,dot(n,sunV)))+sB.z*pow(max(0.,dot(reflect(-L,n),v)),14.));
float lp=0.,lo=0.;
#ifdef PAT
lp=(1.-texture2D(pat,vUv*rep).r)*pa;
#endif
#if KIND<3
vec2 d=min(vUv,1.-vUv),w=fwidth(vUv)*px+1e-5;
#if KIND==1
float e=min(d.x/w.x,d.y/w.y);
#else
float e=d.y/w.y;
#endif
lo=1.-smoothstep(.55,1.,e);
#endif
#if KIND>1
lo=max(lo,1.-smoothstep(px*.45,px*.9,.5*ndv/max(fwidth(ndv),1e-4)));
#endif
c=mix(c,ink,max(lp,lo*sA.w)*la);float fg=smoothstep(fogR.x,fogR.y,length(vV));
gl_FragColor=vec4(mix(c,mix(fogC,sunC,sB.w*pow(max(0.,dot(-v,sunV)),5.)),fg),1.);}`;
function patTex(n){if(T3.pt[n])return T3.pt[n];const z=n=='scale'||n=='lam'?256:128,c=mk(z,z),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,z,z);x.strokeStyle='#000';x.fillStyle='#000';x.lineCap='round';sd=13;
 if(n=='scale'){for(let r=-1;r<3;r++)for(let i=-1;i<3;i++){const cx=i*128+(r&1?64:0)+64,cy=r*128;x.strokeStyle='#000';x.lineWidth=12;x.beginPath();x.moveTo(cx-64,cy);x.bezierCurveTo(cx-64,cy+140,cx+64,cy+140,cx+64,cy);x.stroke();x.strokeStyle='#8a8a8a';x.lineWidth=6;x.beginPath();x.moveTo(cx,cy+26);x.lineTo(cx,cy+74);x.stroke();x.fillStyle='#333';x.beginPath();x.arc(cx,cy+14,6,0,TAU);x.fill()}}
 else if(n=='lam'){x.lineWidth=10;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,z);x.stroke()}x.lineWidth=16;for(const y of[0,128,256]){x.beginPath();x.moveTo(0,y);x.lineTo(z,y);x.stroke()}for(let i=0;i<4;i++)for(const y of[34,162]){x.fillStyle='#000';x.beginPath();x.arc(i*64+22,y,6,0,TAU);x.arc(i*64+42,y,6,0,TAU);x.fill();x.strokeStyle='#888';x.lineWidth=4;x.beginPath();x.moveTo(i*64+32,y+26);x.lineTo(i*64+32,y+78);x.stroke();x.strokeStyle='#000'}}
 else if(n=='wood'){for(let i=0;i<8;i++){const X=i*16+rr(3,13),sm=i%4==0;x.strokeStyle=sm?'#333':'#aaa';x.lineWidth=sm?3:1.6;x.beginPath();x.moveTo(sm?i*16+1:X,0);x.bezierCurveTo((sm?i*16+1:X)+(sm?0:rr(-3,3)),40,(sm?i*16+1:X)+(sm?0:rr(-3,3)),88,sm?i*16+1:X,z);x.stroke()}}
 else if(n=='felt'){x.strokeStyle='#888';x.lineWidth=2;for(let i=0;i<46;i++){const X=rr(4,z-4),Y=rr(4,z-4),a=rr(0,TAU);x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*5,Y+Math.sin(a)*5);x.stroke()}}
 else if(n=='fur'){x.strokeStyle='#444';x.lineWidth=2.6;for(let i=0;i<60;i++){const X=rr(6,z-6),Y=rr(4,z-14);x.beginPath();x.moveTo(X,Y);x.lineTo(X+rr(-3,3),Y+rr(7,12));x.stroke()}}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,T3.R.capabilities.getMaxAnisotropy());return T3.pt[n]=t}
function LM(th,fill,o={}){const T=THREE,s=th.s,c=new T.Color(fill),sh=new T.Color(o.shade!==undefined?o.shade:s.shF?s.shF(fill):mulC(fill,s.shK)),ink=new T.Color(o.ink!==undefined?o.ink:s.inkF?s.inkF(fill):!s.gold&&lumC(fill)<64?mixC(fill,s.paper,.62):th.inkC),rep=new T.Vector2(...(o.rep||[1,1])),tx=o.pat?patTex(o.pat):null,
 m3=k=>{const m=new T.ShaderMaterial({uniforms:{fill:{value:c},shade:{value:sh},ink:{value:ink},L:T3.uL,fogC:T3.uFog,fogR:T3.uFogR,px:T3.uPx,sA:T3.uSA,sB:T3.uSB,rimC:T3.uRim,sunC:T3.uSunC,sunV:T3.uSunV,nz:{value:nzTex()},rep:{value:rep},pat:{value:tx},pa:{value:o.pa||0},hk:{value:o.hk===undefined?1:o.hk},la:{value:o.la===undefined?1:o.la}},vertexShader:LV,fragmentShader:LF,defines:tx?{KIND:k,PAT:1}:{KIND:k},side:o.ds?T.DoubleSide:T.FrontSide});m.extensions.derivatives=true;return m};
 return{box:m3(1),cyl:m3(2),sph:m3(3)}}
/* 顏色：卷二、卷四是淡彩墨線；卷一是紺紙上的金線（敵騎銀線） */
function theme3(go){const s=SK=styOf(go),k=s.id+(go?'g':'i');if(T3.th[k])return T3.th[k];const T=THREE,m={go,s,inkC:s.ink},D=0x0c1638,S=0xe8edf6,L=(n,f,o)=>m[n]=LM(m,f,o),N=NAT,c=(k,i)=>s.tf(i===undefined?N[k]:N[k][i],k,i),P=s.pa;
 if(s.gold){L('wood',0x1d2f6c);L('woodD',0x14224f);L('plank',0x22377c,{pat:'wood',rep:[3,1],pa:.5});L('felt',0xc9a352,{shade:0x97782f,ink:D,pat:'felt',rep:[12,12],pa:.3});L('cover',0xcfaa58,{shade:0x9c7c32,ink:D,pat:'wood',rep:[3,1],pa:.5,ds:1});
  L('iron',0x24397e);L('armor',0x263c84,{pat:'scale',rep:[16,7],pa:.85});L('armorD',0x263c84,{pat:'scale',rep:[12,3],pa:.85,ds:1});L('steel',0xfff1c4,{ink:D});L('red',0xe9c264,{ink:D});L('hemp',0x283e88);m.hempV=[m.hemp];L('hempD',0x1b2c66);L('wrap',0xf1dc9a,{ink:D});L('scarf',0x101b45);L('skin',0xd6b468,{shade:0xa88a45,ink:D});L('armorR',0x1f3274);L('bowc',0x9a7a30,{ink:D});L('rock',0x2a3f86);L('tree',0x14224f);L('leaf',0x1d2f6c);
  m.horse=[0x2b4186,0x354b92,0x243a7a,0x3e549a].map(c=>LM(m,c,{ink:S}));m.robe=[0x3b5098,0x2e4288,0x465ba2].map(c=>LM(m,c,{ink:S}));L('mane',0xdfe5f0,{ink:D});L('fur',0xb9c3d8,{ink:D,pat:'fur',rep:[6,4],pa:.5});L('hoof',0xdfe5f0,{ink:D});L('harm',0x2b4186,{ink:S,pat:'lam',rep:[6,3],pa:.8});L('hscale',0x2b4186,{ink:S,pat:'scale',rep:[10,6],pa:.8});L('trim',0xe9c264,{ink:D});L('tass',0xe9c264,{ink:D});L('strap',0xe9c264,{ink:D});L('sad',0xc9a352,{ink:D});L('farmor',0x2b4186,{ink:S,pat:'scale',rep:[16,7],pa:.85});L('farmorD',0x2b4186,{ink:S,pat:'scale',rep:[12,3],pa:.85,ds:1});L('fharm',0x2b4186,{ink:S,pat:'lam',rep:[8,4],pa:.8});L('fhscale',0x2b4186,{ink:S,pat:'scale',rep:[10,6],pa:.8});L('firon',0x24397e,{ink:S});L('ftrim',0xdfe5f0,{ink:D});L('mask',0xdfe5f0,{ink:D});m.hand={woodD:LM(m,0x6e5320,{ink:D}),wood:LM(m,0x8a6a2a,{ink:D}),iron:LM(m,0xe9c264,{ink:D}),bowc:LM(m,0xa8862f,{ink:D}),wrap:LM(m,0xfff1c4,{ink:D}),steel:LM(m,0xfff8e0,{ink:D}),red:LM(m,0xe9c264,{ink:D}),sleeve:LM(m,0x283e88),skin:m.skin}}
 else{L('wood',c('wood'));L('woodD',c('woodD'));L('plank',c('plank'),{pat:'wood',rep:[3,1],pa:.5*P});L('felt',c('felt'),{pat:'felt',rep:[12,12],pa:.4*P,hk:0,shade:s.sA[0]?mixC(c('felt'),s.ink,.22):undefined});L('cover',c('cover'),{pat:'wood',rep:[3,1],pa:.4*P,ds:1});
  L('iron',c('iron'));L('armor',c('armor'),{pat:'scale',rep:[16,7],pa:.8*P});L('armorD',c('armor'),{pat:'scale',rep:[12,3],pa:.8*P,ds:1});L('steel',c('steel'));L('red',c('red'));m.hempV=N.hemp.map((x,i)=>LM(m,c('hemp',i)));m.hemp=m.hempV[0];L('hempD',c('hempD'));L('wrap',c('wrap'));L('scarf',c('scarf'));L('skin',c('skin'));L('armorR',c('armorR'));L('bowc',c('bowc'));L('rock',c('rock'));L('tree',c('tree'));L('leaf',c('leaf'));
  m.horse=N.horse.map((x,i)=>LM(m,c('horse',i)));m.robe=N.robe.map((x,i)=>LM(m,c('robe',i)));L('mane',c('mane'));L('fur',c('fur'),{pat:'fur',rep:[6,4],pa:.6*P});L('hoof',c('hoof'));L('harm',c('harm'),{pat:'lam',rep:[6,3],pa:.8*P});L('hscale',c('hscale'),{pat:'scale',rep:[10,6],pa:.8*P});L('trim',c('trim'));L('tass',c('red'),{pat:'fur',rep:[5,1],pa:.55*P});L('strap',c('strap'));L('sad',c('sad'),{pat:'felt',rep:[3,3],pa:.3*P});L('farmor',c('farmor'),{pat:'scale',rep:[16,7],pa:.8*P});L('farmorD',c('farmor'),{pat:'scale',rep:[12,3],pa:.8*P,ds:1});L('fharm',c('fharm'),{pat:'lam',rep:[8,4],pa:.8*P});L('fhscale',c('fhscale'),{pat:'scale',rep:[10,6],pa:.8*P});L('firon',c('firon'));L('ftrim',c('ftrim'));L('mask',c('mask'));m.jhorse=[0x2c2624,0x40302a,0x55524f,0x241f21,0x4a3a30].map(x=>LM(m,x));L('jarmor',0x282a30,{pat:'scale',rep:[16,7],pa:.8*P});L('jarmorD',0x282a30,{pat:'scale',rep:[12,3],pa:.8*P,ds:1});L('jiron',0x1d1e23);
  m.hand={trim:m.trim,woodD:LM(m,c('hwoodD')),wood:LM(m,c('hwood')),iron:LM(m,c('hiron')),bowc:LM(m,c('bowc')),wrap:m.wrap,steel:m.steel,red:m.red,sleeve:LM(m,c('hempD'),{pat:'felt',rep:[5,9],pa:.35*P}),skin:m.skin}}
 const tx=(c,rx=1,ry=1)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=T3.R.capabilities.getMaxAnisotropy();return t},bt=new T.CanvasTexture(blotTex());
 m.sky=new T.MeshBasicMaterial({map:tx(skyTex2(s)),fog:false,side:T.DoubleSide,depthWrite:false});
 m.ring=ringTex(s).map(c=>{const t=tx(c);t.wrapS=T.ClampToEdgeWrapping;return new T.MeshBasicMaterial({map:t,fog:false,side:T.DoubleSide,transparent:true,depthWrite:false})});
 m.gnd=new T.ShaderMaterial({uniforms:{map:{value:tx(gndTex2(s))},nz:{value:nzTex()},gz:{value:0},road:{value:0},roadC:{value:new T.Color(s.gnd.road)},rutC:{value:new T.Color(s.gnd.rut)},fogC:T3.uFog,fogR:T3.uFogR,sB:T3.uSB,sunC:T3.uSunC,sunV:T3.uSunV,lit:{value:new T.Color(s.id=='cine'?0x8a4a20:0)}},vertexShader:GV,fragmentShader:GF});
 m.mud=new T.MeshBasicMaterial({color:mulC(s.gnd.b1,.85),map:bt,transparent:true,opacity:.7,depthWrite:false});m.water=new T.MeshBasicMaterial({color:mixC(s.gnd.b2,0xffffff,.3),map:bt,transparent:true,opacity:.6,depthWrite:false});
 m.tuft=new T.MeshBasicMaterial({color:s.tuft,side:T.DoubleSide});m.shadow=new T.MeshBasicMaterial({color:s.sh[0],map:bt,transparent:true,opacity:s.sh[1]*1.5,depthWrite:false});
 m.trail=new T.MeshBasicMaterial({color:s.gold?0xfff0c0:0xf4f1e6,transparent:true,opacity:.5,depthWrite:false});m.line=new T.LineBasicMaterial({color:0xe9c264,transparent:true,opacity:.4});
 m.flag=new T.MeshBasicMaterial({map:new T.CanvasTexture(flagTex(go,s)),side:T.DoubleSide});m.pen=new T.MeshBasicMaterial({color:s.pen,side:T.DoubleSide});
 m.treeM=new T.MeshBasicMaterial({map:tx(treeTex(s)),transparent:true,depthWrite:false,side:T.DoubleSide,alphaTest:.03});m.horde=new T.MeshBasicMaterial({map:tx(hordeTex(s),4,1),transparent:true,depthWrite:false,fog:false,side:T.DoubleSide});m.ov=overlay3(s);
 const tg=mk(320,320),x=tg.getContext('2d');x.fillStyle=s.gold?'#caa24a':ca(s.tf(0xc9a565,'plank'));x.fillRect(0,0,320,320);try{x.drawImage(ctex('tiger'),0,0,320,320)}catch(e){}x.strokeStyle='#15191b';x.lineWidth=8;x.strokeRect(4,4,312,312);m.tiger=new T.MeshBasicMaterial({map:new T.CanvasTexture(tg)});
 return T3.th[k]=m}
function flagTex(go,s){const c=mk(160,128),x=c.getContext('2d');x.fillStyle=ca(s.flag[0]);x.fillRect(0,0,160,128);x.strokeStyle=ca(s.flag[1]);x.lineWidth=5;x.strokeRect(7,7,146,114);x.fillStyle=ca(s.flag[1]);x.font='84px S9,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(go?'漢':'宋',80,68);return c}
/* 人：民夫（頭巾短衣綁腿）、兵士（《武經總要》步人甲：頭鍪頓項、披膊、甲身、腿裙，鑲邊） */
const Sq=(p,m,sx,sy,sz,x=0,y=0,z=0)=>Ms(p,'sph',m,'cyl',sx,sy,sz,x,y,z);
function limb(p,m,a,b,r0,r1,fx=1){const o=new THREE.Mesh(geo('tc'+Math.round(clamp(r1/r0,.05,1)*20)),mk_(m,'cyl'));p.add(o);span(o,a,b,r0);o.scale.x*=fx;return o}
// 把每個關節底下不會各自動的形體併成一塊（同材質一個網格），省繪製次數
function bakeL(root){const T=THREE,gs=[];root.traverse(o=>{if(!o.isMesh)gs.push(o)});for(const p of gs){const by=new Map();for(const c of p.children)if(c.isMesh&&!c.keep&&c.geometry.attributes.uv&&c.geometry.attributes.normal){if(!by.has(c.material))by.set(c.material,[]);by.get(c.material).push(c)}
  for(const[mat,L]of by){if(L.length<2)continue;let n=0;const G=L.map(c=>{c.updateMatrix();const q=(c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone()).applyMatrix4(c.matrix);n+=q.attributes.position.count;return q}),P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let i=0;for(const q of G){P.set(q.attributes.position.array,i*3);N.set(q.attributes.normal.array,i*3);U.set(q.attributes.uv.array,i*2);i+=q.attributes.position.count;q.dispose()}
   const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(P,3));bg.setAttribute('normal',new T.BufferAttribute(N,3));bg.setAttribute('uv',new T.BufferAttribute(U,2));bg.own=1;for(const c of L)p.remove(c);const me=new T.Mesh(bg,mat);me.frustumCulled=false;p.add(me)}}return root}
const CORPSE=[5,4,2,1];
function kill3(g){g.traverse(o=>{if(o.geometry&&o.geometry.own)o.geometry.dispose()});if(g.parent)g.parent.remove(g)}
function man3(th,kind,raw){const g=new THREE.Group(),o={g,kind},sol=kind=='sold',top=sol?th.armorR:th.hempV[(T3.nm=(T3.nm||0)+1)%th.hempV.length],leg=sol?th.armorR:th.hempD,hip=o.hip=Pv(g,0,.88,0);
 for(const s of[-1,1]){const t1=Pv(hip,s*.1,0,0);Tc(t1,leg,.095,.08,.46,0,-.23,0);if(sol){Tc(t1,th.armor,.105,.14,.4,0,-.2,.005,0,1.1);Tc(t1,th.trim,.143,.146,.04,0,-.385,.005,0,1.1);Tc(t1,th.red,.148,.15,.022,0,-.415,.005,0,1.1)}
  const sh=Pv(t1,0,-.44,0);Sp(sh,leg,.083,.083,.083,0,0,0);Tc(sh,sol?th.scarf:th.wrap,.075,.055,.4,0,-.2,0);if(sol)Tc(sh,th.trim,.079,.077,.03,0,-.03,0);else for(const y of[-.1,-.22])Tc(sh,th.hempD,.07,.066,.02,0,y,0);Sq(sh,th.scarf,.062,.048,.135,0,-.425,.05);o[s<0?'tl':'tr']=t1;o[s<0?'sl':'sr']=sh}
 const to=o.to=Pv(hip,0,0,0);
 if(sol){Tc(to,th.armor,.2,.19,.54,0,.3,0,0,.68);Tc(to,th.trim,.198,.201,.035,0,.05,0,0,.69);Tc(to,th.wrap,.2,.2,.055,0,.12,0,0,.7);Sq(to,th.trim,.04,.04,.03,0,.12,.14);Tc(to,th.armor,.1,.33,.2,0,.5,0,0,.62);Tc(to,th.red,.105,.105,.03,0,.6,0);
  B(to,th.wrap,.36,.028,.02,0,.4,.128);Sq(to,th.trim,.035,.035,.02,0,.4,.136);for(const s of[-1,1]){Sq(to,th.armor,.105,.14,.125,s*.275,.49,0);Tc(to,th.trim,.108,.112,.025,s*.28,.385,0,0,1.1)}}
 else{Tc(to,top,.2,.17,.56,0,.3,0,0,.66);Sq(to,top,.215,.09,.14,0,.56,0);Tc(to,top,.18,.25,.26,0,-.08,0,0,.68);Tc(to,th.scarf,.185,.185,.055,0,.07,0,0,.7);B(to,th.wrap,.09,.34,.02,.045,.36,.122,0,0,-.5)}
 Cy(to,th.skin,.055,.1,0,.6,0);const hd=o.hd=Pv(to,0,.6,0);Sq(hd,th.skin,.103,.12,.108,0,.13,.008);
 if(sol){Sq(hd,th.iron,.128,.108,.132,0,.215,0);Tc(hd,th.trim,.135,.137,.032,0,.186,0);Ms(hd,'curt',th.armorD,'cyl',.215,.22,.215,0,.09,-.01);Tc(hd,th.trim,.03,.05,.05,0,.33,0);Sq(hd,th.red,.04,.07,.04,0,.405,0);Tc(hd,th.red,.015,.045,.09,0,.37,-.03,-.5)}
 else{Sq(hd,th.scarf,.112,.075,.118,0,.215,-.005);Sq(hd,th.scarf,.05,.04,.05,0,.24,-.11);B(hd,th.scarf,.05,.11,.02,0,.13,-.12)}
 o.sol=sol;o.top=top;
 /* 手臂：肩頭、手肘各有一顆圓球，和身體、上下臂互相咬合，輪廓線才連成一個人，不會像另外接上去的 */
 for(const s of[-1,1]){const a=Pv(to,s*(sol?.25:.228),.538,0);Sp(a,top,.088,.086,.09,0,0,0);Tc(a,top,.08,.062,.3,0,-.15,0);const f=Pv(a,0,-.3,0);Sp(f,top,.064,.064,.064,0,0,0);Tc(f,sol?th.iron:top,.06,.047,.25,0,-.125,0);if(sol)Tc(f,th.trim,.05,.049,.025,0,-.235,0);else Tc(f,th.wrap,.05,.049,.03,0,-.238,0);Sq(f,th.skin,.052,.058,.054,0,-.288,0);o[s<0?'al':'ar']=a;o[s<0?'fl':'fr']=f}
 /* 臉：眉、眼、鼻、鬚 */
 for(const s of[-1,1]){Sq(hd,th.hoof,.017,.011,.01,s*.04,.15,.104);B(hd,th.hoof,.05,.012,.012,s*.042,.178,.1,0,0,s*-.22)}Sq(hd,th.skin,.016,.026,.02,0,.125,.112);B(hd,th.hoof,.06,.012,.012,0,.082,.1);
 const sh=new THREE.Mesh(geo('disc'),th.shadow);sh.scale.set(.42,1,.42);sh.position.y=.02;g.add(sh);if(!raw)bakeL(g);return o}
/* 牛（卷三：兵夫賣衣租來拉車）：身、肩峰、角、軛與拉繩；o.lg 四條腿 */
function ox3(th,tx=0,tz=-3.6){const g=new THREE.Group(),o={g},c=th.horse[1],lt=th.wrap,b=o.b=Pv(g);
 Sq(b,c,.37,.4,.74,0,1.05,-.05);Sq(b,c,.33,.37,.42,0,1.1,.46);Sq(b,c,.2,.2,.27,0,1.43,.42);Sq(b,lt,.2,.1,.5,0,.78,0);
 const nk=o.nk=Pv(b,0,1.17,.76);limb(nk,c,[0,.04,-.1],[0,-.06,.4],.25,.17);const hd=Pv(nk,0,-.06,.42);Sq(hd,c,.15,.16,.2,0,0,.08);Sq(hd,lt,.11,.1,.1,0,-.07,.26);
 for(const s of[-1,1]){limb(hd,lt,[s*.1,.1,.02],[s*.3,.17,0],.042,.03);limb(hd,lt,[s*.3,.17,0],[s*.37,.34,.06],.03,.008);Sq(hd,th.hoof,.02,.024,.02,s*.105,.03,.2);Sq(hd,c,.075,.035,.03,s*.21,.02,-.02)}
 o.lg=[];for(const[x,z]of[[-.2,.5],[.2,.5],[-.2,-.52],[.2,-.52]]){const u=Pv(b,x,.82,z);limb(u,c,[0,.08,0],[0,-.42,0],.115,.075);const l=Pv(u,0,-.42,0);limb(l,c,[0,0,0],[0,-.33,0],.07,.055);Sq(l,th.hoof,.07,.055,.085,0,-.36,.01);o.lg.push([u,l])}
 const t=o.tl=Pv(b,0,1.32,-.76);limb(t,c,[0,0,0],[0,-.6,-.1],.035,.02);Sq(t,th.hoof,.045,.08,.045,0,-.66,-.11);
 Rod(b,th.woodD,[-.36,1.52,.6],[.36,1.52,.6],.045,'cyl');for(const s of[-1,1])Rod(b,th.strap,[s*.34,1.46,.58],[tx+s*.08,.98,tz],.02);
 const sh=new THREE.Mesh(geo('disc'),th.shadow);sh.scale.set(.6,1,1.05);sh.position.y=.02;g.add(sh);bakeL(g);return o}
function oxWalk(o,ph,k){for(let i=0;i<4;i++){const q=ph+(i==0||i==3?0:Math.PI);o.lg[i][0].rotation.x=Math.sin(q)*.36*k;o.lg[i][1].rotation.x=Math.max(0,-Math.cos(q))*.5*k}o.nk.rotation.x=.1+Math.sin(ph*2)*.05*k;o.tl.rotation.z=Math.sin(ph*.7)*.25;o.b.position.y=Math.abs(Math.sin(ph))*.02*k}
// 持槍的步兵：兩手真的握在槍桿上（後手在腰、前手在胸前），槍尖斜指向前上方
function spearman3(th,k='guard',ph=0){const o=man3(th,'sold',1);pose(o,k,ph,.7);if(k!='guard')o.to.rotation.x=.14;const to=o.to;to.remove(o.al);to.remove(o.ar);const R=[.14,.2,-.16],Fp=[.05,.45,.4],d=new THREE.Vector3(Fp[0]-R[0],Fp[1]-R[1],Fp[2]-R[2]).normalize(),P=(q,s)=>[q[0]+d.x*s,q[1]+d.y*s,q[2]+d.z*s];
 limb(to,o.top,[.255,.535,0],[.35,.25,-.2],.08,.062);limb(to,th.iron,[.35,.25,-.2],R,.058,.046);Sq(to,th.skin,.054,.054,.054,...R);limb(to,o.top,[-.255,.535,0],[-.22,.3,.26],.08,.062);limb(to,th.iron,[-.22,.3,.26],Fp,.058,.046);Sq(to,th.skin,.054,.054,.054,...Fp);for(const q of[[.255,.535,0],[-.255,.535,0]])Sp(to,o.top,.094,.09,.094,...q);for(const q of[[.35,.25,-.2],[-.22,.3,.26]])Sp(to,o.top,.064,.064,.064,...q);
 Spear(to,th,P(R,-.8),P(Fp,2.25),1.15);bakeL(o.g);return o}
function pose(o,k,ph=0,amp=1){const s=Math.sin(ph),c=Math.cos(ph),R=(q,v)=>q.rotation.x=v;
 if(k=='kneel'){R(o.tl,-1.45);R(o.sl,1.45);R(o.tr,.15);R(o.sr,1.45);o.hip.position.y=.5;R(o.to,.12);R(o.al,-1.3);R(o.fl,-.15);R(o.ar,-.85);R(o.fr,-1);R(o.hd,0);return}
 if(k=='guard'){R(o.tl,-.55);R(o.sl,.5);R(o.tr,.38);R(o.sr,.12);o.hip.position.y=.8;R(o.to,.2);R(o.al,-1.05);R(o.fl,-.3);R(o.ar,-.5);R(o.fr,-1.1);R(o.hd,-.12);return}
 const A=(k=='run'?1:.55)*amp;R(o.tl,-s*A);R(o.tr,s*A);R(o.sl,Math.max(0,c)*A*1.2);R(o.sr,Math.max(0,-c)*A*1.2);o.hip.position.y=.88+Math.abs(c)*.04*A-(k=='push'?.06:0);
 if(k=='push'){R(o.to,.6);R(o.al,-1.3);R(o.ar,-1.3);R(o.fl,-.35);R(o.fr,-.35);R(o.hd,-.45)}else{R(o.to,k=='run'?.32:.08);R(o.al,s*A);R(o.ar,-s*A);R(o.fl,k=='run'?-1.2:-.2);R(o.fr,k=='run'?-1.2:-.2);R(o.hd,0)}}
function xbow3(th){const g=new THREE.Group(),tr=th.trim||th.iron;
 /* 弩臂：前窄後寬，上面一道矢道，三道銅箍，尾端圓收 */
 B(g,th.woodD,.058,.06,.56,0,0,-.04);B(g,th.woodD,.05,.052,.22,0,.002,.33);Sq(g,th.woodD,.031,.033,.07,0,-.001,-.32);B(g,th.wood,.02,.008,.64,0,.033,.07);B(g,th.wood,.05,.026,.26,0,-.036,-.16);
 for(const z of[-.29,.03,.225])B(g,tr,.064,.066,.016,0,0,z);
 /* 弩機：銅郭、望山、兩片牙、懸刀 */
 B(g,th.iron,.05,.024,.13,0,.04,-.105);B(g,th.iron,.012,.075,.02,0,.088,-.16,-.22);for(const s of[-1,1])B(g,th.iron,.009,.032,.016,s*.015,.064,-.08);B(g,th.iron,.016,.09,.022,0,-.08,-.1,.32);
 /* 踏鐙 */
 Ms(g,'ring',th.iron,'sph',.052,.052,.052,0,0,.47);
 /* 弩弓：每邊五段彎成反曲，中段粗、弓梢細，段與段之間用圓球接順；三道纏繩，弭頭包鐵 */
 const K=[[0,.34],[.1,.338],[.2,.318],[.29,.28],[.365,.232],[.42,.205],[.445,.222]],rr=i=>.027-.0033*i,V=(i,s,u)=>[s*(K[i][0]+(K[i+1][0]-K[i][0])*u),0,K[i][1]+(K[i+1][1]-K[i][1])*u];
 for(const s of[-1,1]){for(let i=0;i<6;i++){const a=[s*K[i][0],0,K[i][1]],b=[s*K[i+1][0],0,K[i+1][1]],m=i>3?th.wood:th.bowc;limb(g,m,a,b,rr(i),rr(i+1));Sp(g,m,rr(i+1),rr(i+1),rr(i+1),...b)}
  for(const[i,u,m]of[[0,.75,th.red],[1,.55,tr],[2,.5,th.red],[3,.55,tr],[3,.98,th.red]])limb(g,m,V(i,s,u-.07),V(i,s,u+.07),rr(i)+.004,rr(i)+.004);Sp(g,th.iron,.011,.011,.011,s*.447,0,.224)}
 Sp(g,th.bowc,.029,.029,.029,0,0,.34);for(const z of[.305,.34,.375])B(g,th.wrap,.068,.012,.012,0,.03,z);B(g,th.wrap,.012,.068,.085,-.03,0,.34);B(g,th.wrap,.012,.068,.085,.03,0,.34);
 g.s1=new THREE.Mesh(geo('box'),mk_(th.wrap,'box'));g.s2=new THREE.Mesh(geo('box'),mk_(th.wrap,'box'));g.add(g.s1,g.s2);
 /* 弩箭：桿、鐵鏃、兩片交叉的紅羽 */
 const bo=g.bolt=Pv(g,0,.046,.08);Cy(bo,th.wrap,.011,.52,0,0,0,Math.PI/2,0,'cyl6');Cy(bo,th.steel,.024,.1,0,0,.3,Math.PI/2,0,'cone5');Cy(bo,th.iron,.014,.03,0,0,.25,Math.PI/2,0,'cyl6');B(bo,th.red,.052,.004,.11,0,0,-.2);B(bo,th.red,.004,.052,.11,0,0,-.2);
 g.set=d=>{if(g.d===d)return;g.d=d;const n=d?[0,.04,-.08]:[0,.04,.24];span(g.s1,[-.445,.008,.222],n,.0055);span(g.s2,[.445,.008,.222],n,.0055);bo.visible=!!d};g.set(1);return g}
/* 馬與騎手。arm＝披馬甲（面簾、雞項、盪胸、馬身甲、搭後）的重騎。長矛夾在右腋下、右手握桿；馬刀舉過頭。 */
function horse3(th,i,arm,dark){const J=arm==2&&th.jarmor,g=new THREE.Group(),o={g,arm},hc=(J||dark)&&th.jhorse?th.jhorse[i%th.jhorse.length]:th.horse[i%th.horse.length],rb=J?th.jarmor:arm?th.farmor:th.robe[i%th.robe.length],FI=J?th.jiron:th.firon,FD=J?th.jarmorD:th.farmorD,b=o.b=Pv(g),A=th.fharm,SC=th.fhscale,tr=th.ftrim;
 Sq(b,hc,.3,.33,.66,0,1.27,-.02);Sq(b,hc,.285,.37,.36,0,1.31,.5);Sq(b,hc,.315,.37,.4,0,1.33,-.52);Sq(b,hc,.17,.15,.3,0,1.6,.36);
 // 頸、頭、鬃
 const nk=o.nk=Pv(b,0,1.4,.66);limb(nk,hc,[0,-.08,-.04],[0,.74,.5],.25,.13,.74);const hd=o.hp=Pv(nk,0,.76,.5);limb(hd,hc,[0,.06,-.06],[0,-.3,.4],.14,.075,.8);Sq(hd,hc,.085,.07,.09,0,-.31,.4);Sq(hd,hc,.1,.1,.12,0,-.1,.08);
 for(const s of[-1,1]){const e=Cy(hd,hc,.035,.14,s*.07,.17,-.09,-.25,s*-.2,'cone5');Sq(hd,th.hoof,.02,.024,.024,s*.098,.0,.07);Sq(hd,th.hoof,.014,.014,.02,s*.05,-.33,.47)}
 limb(hd,th.strap,[0,-.2,.265],[0,-.232,.305],.098,.092,.82);limb(hd,th.strap,[0,.05,-.07],[0,.02,-.02],.15,.14,.82);B(hd,th.mane,.06,.17,.1,0,.1,.03,.6);
 o.mane=[Pv(nk,0,.36,.1)];limb(o.mane[0],th.mane,[0,-.4,-.4],[0,.42,.2],.16,.09,.3);for(let j=0;j<4;j++){const u=j/3;limb(o.mane[0],th.mane,[0,-.3+u*.6,-.3+u*.42],[0,-.34+u*.6,-.52+u*.42],.06,.02,.5)}
 // 尾：三節，跑起來往後飄
 const t1=Pv(b,0,1.5,-.9);limb(t1,th.mane,[0,0,0],[0,-.12,-.36],.07,.09);const t2=Pv(t1,0,-.12,-.36);limb(t2,th.mane,[0,0,0],[0,-.16,-.4],.09,.065);const t3=Pv(t2,0,-.16,-.4);limb(t3,th.mane,[0,0,0],[0,-.22,-.36],.065,.012);o.tail=[t1,t2,t3];
 // 四條腿：上節、下節、蹄
 o.lg=[];for(const[x,z,h]of[[-.16,.54,0],[.16,.54,0],[-.17,-.56,1],[.17,-.56,1]]){const u=Pv(b,x,h?1.12:1.08,z);if(h)Sq(u,hc,.12,.25,.2,0,-.1,.02);limb(u,hc,[0,0,0],[0,-.52,h?-.05:0],h?.105:.1,.062);Sq(u,hc,.064,.07,.068,0,-.52,h?-.05:0);
  const l=Pv(u,0,-.52,h?-.05:0);limb(l,hc,[0,0,0],[0,-.4,0],.055,.043);Sq(l,hc,.052,.05,.056,0,-.41,0);Tc(l,th.hoof,.05,.07,.11,0,-.485,.012);o.lg.push([u,l])}
 // 鞍韉、攀胸、鞧帶
 B(b,th.sad,.66,.04,.74,0,1.585,-.04);for(const s of[-1,1]){B(b,th.sad,.03,.36,.52,s*.325,1.41,-.04,0,0,s*.1);B(b,tr,.034,.035,.54,s*.34,1.235,-.04,0,0,s*.1)}Sq(b,th.woodD,.2,.1,.26,0,1.64,-.03);Sq(b,th.woodD,.16,.13,.06,0,1.7,.2);Sq(b,th.woodD,.19,.15,.06,0,1.72,-.28);
 limb(b,th.strap,[0,1.3,.62],[0,1.3,.66],.305,.3);if(arm!=1){limb(b,th.strap,[0,1.3,-.72],[0,1.3,-.68],.31,.31);Sq(b,th.red,.05,.09,.05,0,.98,.74)}
 if(arm==1){limb(nk,A,[0,-.06,-.02],[0,.66,.44],.275,.16,.76);limb(nk,tr,[0,.64,.425],[0,.68,.455],.166,.158,.76);limb(hd,FI,[0,.08,-.05],[0,-.25,.34],.152,.09,.83);limb(hd,tr,[0,-.235,.325],[0,-.26,.355],.094,.088,.83);Sq(hd,tr,.03,.03,.02,0,.02,.14);Sq(hd,th.mane,.04,.1,.04,0,.26,-.06);
  Sq(b,SC,.31,.385,.2,0,1.23,.75);Tc(b,A,.35,.35,1.22,0,1.13,0,Math.PI/2,1.32);for(const z of[-.6,.6])Tc(b,tr,.356,.356,.035,0,1.13,z,Math.PI/2,1.32);Sq(b,SC,.34,.385,.42,0,1.29,-.52);Tc(b,tr,.33,.345,.03,0,1.3,-.2,Math.PI/2,1.12);Sq(b,th.mane,.05,.12,.05,0,.9,.82)}
 // 騎手：腿、身、頭
 const r=o.r=Pv(b,0,1.62,-.05);for(const s of[-1,1]){limb(r,rb,[s*.2,.02,0],[s*.34,-.3,.27],.115,.085);limb(r,th.fur,[s*.34,-.3,.27],[s*.35,-.66,.2],.078,.06);B(r,th.fur,.1,.07,.25,s*.35,-.7,.26);Ms(r,'ring',th.steel,'sph',.06,.07,.05,s*.35,-.75,.25)}
 const to=o.to=Pv(r,0,0,0);to.rotation.x=.34;Tc(to,rb,.2,.185,.6,0,.36,0,0,.68);Sq(to,rb,.22,.09,.14,0,.64,0);Tc(to,rb,.19,.3,.34,0,-.02,-.03,0,.85);Sq(to,th.skin,.105,.12,.11,0,.79,0);
 if(arm){Tc(to,tr,.198,.2,.035,0,.1,0,0,.69);Tc(to,tr,.304,.306,.03,0,-.175,-.03,0,.85);Tc(to,rb,.1,.32,.18,0,.58,0,0,.62);for(const s of[-1,1]){Sq(to,rb,.11,.14,.13,s*.28,.52,0);Tc(to,tr,.112,.116,.025,s*.285,.41,0,0,1.1)}
  Sq(to,FI,.13,.11,.134,0,.878,0);if(J)Cy(to,th.fur,.15,.06,0,.85,0);else Tc(to,tr,.137,.139,.03,0,.85,0);Ms(to,'curt',FD,'cyl',.212,.21,.212,0,.76,-.01);Tc(to,tr,.025,.045,.06,0,1.0,0);Sq(to,th.mask,.098,.116,.05,0,.785,.085);for(const s of[-1,1]){B(to,FI,.1,.028,.03,s*.045,.834,.128,0,0,s*-.4);Sq(to,th.hoof,.028,.016,.012,s*.042,.802,.132);Cy(to,th.steel,.012,.045,s*.04,.74,.136,0,0,'cone5');Cy(to,tr,.022,.12,s*.065,.94,.07,-.3,s*-.55,'cone5')}Sq(to,th.mask,.022,.03,.026,0,.775,.14);B(to,th.hoof,.1,.022,.02,0,.722,.124);Sq(to,th.mane,.045,.1,.045,0,1.1,-.01);Tc(to,th.mane,.015,.05,.16,0,1.05,-.07,-.7)}
 else{Tc(to,th.fur,.19,.19,.07,0,.13,0,0,.7);B(to,tr,.07,.5,.02,.06,.4,.125,0,0,-.5);Sq(to,th.fur,.2,.07,.13,0,.66,0);Sq(to,th.fur,.137,.1,.137,0,.89,0);Cy(to,th.fur,.152,.07,0,.85,0);for(const s of[-1,1])Sq(to,th.fur,.05,.13,.09,s*.12,.75,-.03);Sq(to,th.fur,.11,.13,.05,0,.75,-.1);Sq(to,th.red,.03,.03,.03,0,.99,0)}
 B(to,th.bowc,.05,.6,.2,-.24,.26,-.22,.3);for(const u of[-.03,.03])Rod(to,th.wrap,[-.27+u,.5,-.3],[-.27+u,.72,-.38],.012);
 // 兩臂與兵器（畫在不前傾的騎手座標裡，矛才是平的）
 const up=arm?rb:rb,fa=arm?FI:rb,SL=[-.28,.53,.19],SR=[.28,.53,.19];limb(r,up,SL,[-.34,.26,.3],.082,.064);limb(r,fa,[-.34,.26,.3],[-.13,.3,.6],.06,.048);Sq(r,th.skin,.054,.054,.056,-.13,.3,.6);for(const q of[SL,SR])Sp(r,up,.096,.092,.096,...q);Sp(r,up,.066,.066,.066,-.34,.26,.3);for(const s of[-1,1])Rod(b,th.strap,[-.13,1.93,.55],[s*.07,1.86,1.4],.009);
 if(i%3==1){limb(r,up,SR,[.47,.74,.12],.082,.064);limb(r,fa,[.47,.74,.12],[.43,1.03,.34],.06,.048);Sp(r,up,.066,.066,.066,.47,.74,.12);Sq(r,th.skin,.054,.056,.054,.43,1.03,.34);B(r,tr,.13,.03,.05,.43,1.07,.36,-.5);limb(r,th.steel,[.43,1.06,.36],[.4,1.5,.62],.034,.03,.28);limb(r,th.steel,[.4,1.5,.62],[.39,1.84,.96],.03,.006,.28)}
 else{const H=[.28,.44,.42],lp=o.lance=Pv(r,...H),T0=[.04,-.03,-1.0],T1=[-.07,.03,2.6];limb(r,up,SR,[.42,.25,.14],.082,.064);limb(r,fa,[.42,.25,.14],H,.06,.048);Sp(r,up,.066,.066,.066,.42,.25,.14);Sq(r,th.skin,.056,.056,.058,...H);Spear(lp,th,T0,T1,1,th.mane);
  if(i%2==0){const p=new THREE.Mesh(geo('plane'),th.pen);p.scale.set(.5,.2,1);p.position.set(T1[0],T1[1]-.13,T1[2]-.62);p.rotation.y=Math.PI/2;lp.add(p)}}
 if(i%4==2){Rod(to,th.woodD,[-.22,.2,-.28],[-.22,2.3,-.36],.018);const p=new THREE.Mesh(geo('plane'),th.pen);p.scale.set(.66,.3,1);p.position.set(-.56,2.12,-.36);to.add(p)}
 const sh=new THREE.Mesh(geo('disc'),th.shadow);sh.scale.set(.6,1,1.4);sh.position.y=.02;g.add(sh);bakeL(g);return o}
// 衝鋒：前腿伸出去、後腿蹬直（騰空），再收到腹下；頸隨步伐前伸，鬃尾往後飄
function gallop(o,ph,k){const L=o.lg,s=Math.sin(ph),c=Math.cos(ph),id=Math.sin(ph*.13)*.07;for(let i=0;i<4;i++){const d=i%2?.5:0,s1=Math.sin(ph-d),c1=Math.cos(ph-d);
  if(i<2){L[i][0].rotation.x=(-.22-1.1*s1)*k;L[i][1].rotation.x=(Math.max(0,-s1)*1.9+Math.max(0,c1)*.5)*k+(k?0:.02)}else{L[i][0].rotation.x=(.14+1.02*s1)*k;L[i][1].rotation.x=(Math.max(0,-s1)*1.5+Math.max(0,-c1)*.45-Math.max(0,s1)*.25)*k}}
 o.b.position.y=(.1+.17*s)*k;o.b.rotation.x=(.03+.13*c)*k;o.b.rotation.z=.03*Math.sin(ph*.5)*k;o.r.position.y=1.62+.075*Math.cos(ph-.5)*k;o.r.position.z=-.05-.05*Math.sin(ph-.5)*k;o.to.rotation.x=k?.12+.32*k+.13*Math.sin(ph-.4)*k:.12;
 o.nk.rotation.x=k?(.36+.2*Math.sin(ph-.3))*k+id*(1-k):id;o.hp.rotation.x=k?-.17*s*k:0;
 o.mane[0].rotation.x=k?(-.17+.15*Math.sin(ph*2))*k:0;const T=o.tail;T[0].rotation.x=k?(.95+.17*Math.sin(ph*2))*k:0;T[1].rotation.x=k?(.14+.25*Math.sin(ph*2-1))*k:0;T[2].rotation.x=k?(.06+.32*Math.sin(ph*2-2))*k:0}
/* 槍：桿、葉形槍頭、纓（k＝纓的大小；tm＝纓的材質，預設朱紅） */
function Spear(p,th,a,b,k=1,tm,wind){const A=new THREE.Vector3(...a),d=new THREE.Vector3(...b).sub(A),l=d.length();d.normalize();const P=s=>[A.x+d.x*s,A.y+d.y*s,A.z+d.z*s];tm=tm||th.tass;Rod(p,th.woodD,a,b,.028);
 /* 槍頭：柳葉形的刃、一道中脊、銅銎與箍 */
 const bl=new THREE.Mesh(geo('sph'),mk_(th.steel,'sph'));span(bl,P(l+.03),P(l+.6),1);bl.scale.set(.068,.285,.015);p.add(bl);limb(p,th.steel,P(l),P(l+.52),.021,.005);
 limb(p,th.trim,P(l-.13),P(l+.06),.041,.029);limb(p,th.trim,P(l-.15),P(l-.115),.049,.049);
 /* 槍纓：纓頭一顆結，底下一圈傘狀的纓托，再垂下十二縷長短不一的絲；絲照重力往下垂，不跟著槍桿斜 */
 const q=P(l-.2),R=.046*k;
 /* wind：車上的槍，纓做成獨立的一束，每格擺動（tassW），絲往車後飄 */
 if(wind){const tg=Pv(p,...q);Sq(tg,tm,R,R*.85,R,0,0,0);limb(tg,tm,[0,-.15*k,-.02*k],[0,0,0],.08*k,.034*k);
  for(let j=0;j<14;j++){const an=j/14*TAU+.2,c=Math.cos(an),n=Math.sin(an),v=((j*5)%4)*.05,p0=[c*.05*k,-.1*k,n*.05*k],p1=[c*.1*k,-(.26+v*.4)*k,(n*.08-.1)*k],p2=[c*.13*k,-(.42+v)*k,(n*.09-.2-v*.4)*k],p3=[c*.14*k,-(.54+v*1.3)*k,(n*.09-.31-v*.5)*k];limb(tg,tm,p0,p1,.023*k,.019*k);limb(tg,tm,p1,p2,.019*k,.013*k);limb(tg,tm,p2,p3,.013*k,.005*k);Sp(tg,tm,.019*k,.019*k,.019*k,...p1);Sp(tg,tm,.013*k,.013*k,.013*k,...p2)}
  wind.push({g:tg,ph:wind.length*1.7});return}
 Sq(p,tm,R,R*.85,R,...q);limb(p,tm,[q[0],q[1]-.16*k,q[2]],q,.082*k,.034*k);
 for(let j=0;j<12;j++){const an=j/12*TAU+.26,c=Math.cos(an),n=Math.sin(an),len=(.3+.05*((j*5)%4))*k,y0=q[1]-.11*k;limb(p,tm,[q[0]+c*.05*k,y0,q[2]+n*.05*k],[q[0]+c*.1*k-d.x*.03,y0-len,q[2]+n*.1*k-d.z*.03],.021*k,.007*k)}}
/* 車：參照巷戰車、運乾糧車——欄杆車箱、多輻大輪、雙轅 */
function wheel3(g,th,x,z,r){const w=Pv(g,x,r,z);Ms(w,'rim',th.woodD,'sph',1.5,r,r);Ms(w,'rim',th.wood,'sph',.9,r*.88,r*.88);Cy(w,th.wood,.14,.34,0,0,0,0,Math.PI/2);Cy(w,th.woodD,.075,.46,0,0,0,0,Math.PI/2);Cy(w,th.iron,.03,.5,0,0,0,0,Math.PI/2);for(let i=0;i<9;i++)B(w,th.wood,.04,r*1.9,.05,0,0,0,i/9*Math.PI,0,0);return w}
function cart3(root,th){const g=new THREE.Group(),o={g,wall:{},sp:null,sig:'',st:null,stn:-1};root.add(g);
 B(g,th.plank,3,.1,3,0,.75,0);for(const s of[-1,1]){B(g,th.woodD,.12,.14,3.1,s*1.44,.72,0);B(g,th.woodD,3.1,.14,.12,0,.72,s*1.44);B(g,th.woodD,.12,.12,3,s*.6,.66,0)}Cy(g,th.woodD,.07,3.9,0,.8,.1,0,Math.PI/2);o.wh=[wheel3(g,th,-1.78,.1,.8),wheel3(g,th,1.78,.1,.8)];
 for(const s of[-1,1]){Rod(g,th.wood,[s*.8,.72,1.45],[s*.8,1.02,4.75],.055,'cyl');Rod(g,th.wood,[s*1.25,.72,-1.45],[s*1.25,1.05,-3.05],.055,'cyl');Ms(g,'ring',th.wrap,'sph',.11,.11,.11,s*.8,.92,4.72);Ms(g,'ring',th.wrap,'sph',.11,.11,.11,s*1.25,.95,-3.02)}Rod(g,th.wood,[-1.3,1.0,4.6],[1.3,1.0,4.6],.05,'cyl');Rod(g,th.wood,[-1.75,1.05,-3],[1.75,1.05,-3],.05,'cyl');
 for(const s of['F','R','B','L']){const w=Pv(g);w.rotation.y=DIR[s];w.board=B(w,th.plank,2.9,.42,.05,0,1.03,1.46);B(w,th.woodD,2.98,.07,.1,0,1.66,1.46);B(w,th.woodD,2.94,.05,.08,0,1.27,1.46);B(w,th.woodD,2.94,.05,.08,0,.83,1.47);w.bal=[];for(let i=0;i<11;i++)w.bal.push(B(w,th.wood,.045,.36,.045,(i-5)*.27,1.465,1.46));o.wall[s]=w}
 o.post=[];for(const[x,z]of[[-1.46,1.46],[1.46,1.46],[-1.46,-1.46],[1.46,-1.46]]){o.post.push(B(g,th.woodD,.09,1,.09,x,1.25,z));Sp(g,th.wood,.065,.065,.065,x,1.76,z)}
 const c=o.can=Pv(g);B(c,th.felt,3.5,.07,3.5,0,3.37,0);for(const s of['F','R','B','L']){const v=Pv(c);v.rotation.y=DIR[s];B(v,th.felt,3.5,.3,.05,0,3.21,1.73);B(v,th.woodD,3.52,.05,.07,0,3.35,1.74);B(v,th.red,3.5,.035,.055,0,3.07,1.73)}
 if(vol==1){const s=Pv(g,0,0,4.95);B(s,th.wood,1.7,1.15,.06,0,.78,0);const t=new THREE.Mesh(geo('plane'),th.tiger);t.scale.set(1.6,1.08,1);t.position.set(0,.78,.04);s.add(t);for(const u of[-.78,0,.78])B(s,th.woodD,.07,1.12,.05,u,.78,-.05);for(const y of[.3,.78,1.26])B(s,th.woodD,1.7,.06,.06,0,y,-.06)}
 Rod(g,th.woodD,[-1.46,.8,-1.46],[-1.46,4.5,-1.46],.035);Sp(g,th.steel,.05,.09,.05,-1.46,4.56,-1.46);o.flag=new THREE.Mesh(geo('plane'),th.flag);o.flag.scale.set(1,.8,1);o.flag.position.set(-.94,4.05,-1.46);g.add(o.flag);
 o.drum=Pv(g,1.02,.8,-1.02);Cy(o.drum,th.red,.3,.34,0,.52,0);Cy(o.drum,th.wrap,.285,.03,0,.7,0);for(const y of[.4,.64])Tc(o.drum,th.woodD,.305,.305,.03,0,y,0);for(const[x,z]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])Rod(o.drum,th.woodD,[x*1.3,0,z*1.3],[x,.4,z],.03);return o}
function spears3(o,th){const sig=at('F').filter(p=>p.ch=='槍').length+'|'+at('A').filter(p=>p.ch=='槍').length;if(sig==o.sig)return;o.sig=sig;if(o.sp)o.g.remove(o.sp);const g=o.sp=Pv(o.g);o.tas=[];
 for(const[k,side]of[['F','F'],['A','B']])at(k).filter(p=>p.ch=='槍').forEach((p,i)=>{for(const e of[-.16,.16]){const u=(i?.62:-.62)+e,a=loc(side,u,1.5,1.25),b=loc(side,u*.9,1.9,side=='F'?6.2:4.8);Spear(g,th,a,b,1.55,null,o.tas)}});bakeL(g)}
function tassW(o){for(const w of o.tas||[]){w.g.rotation.x=.12+Math.sin(t*2.4+w.ph)*.2+Math.sin(t*5.1+w.ph*2.3)*.06;w.g.rotation.z=Math.sin(t*1.8+w.ph)*.16}}
/* 卷一：車圍成的營 */
function wagon3(th){const g=new THREE.Group();B(g,th.plank,1.6,.1,3.3,0,.8,0);
 for(const s of[-1,1]){B(g,th.plank,.05,.5,3.3,s*.78,1.1,0);B(g,th.woodD,.08,.06,3.36,s*.78,1.36,0);B(g,th.woodD,.08,.07,3.36,s*.78,1.8,0);for(let i=0;i<9;i++)B(g,th.wood,.045,.4,.045,s*.78,1.58,(i-4)*.4)}
 for(const z of[-1.63,1.63]){B(g,th.plank,1.5,.5,.05,0,1.1,z);B(g,th.woodD,1.62,.07,.08,0,1.8,z);B(g,th.woodD,1.62,.06,.08,0,1.36,z)}
 Ms(g,'arch',th.cover,'cyl',.88,.52,3.5,0,1.83,0);for(const z of[-1.75,1.75])Ms(g,'hdisc',th.cover,'sph',.88,.52,1,0,1.83,z);for(const z of[-1.2,0,1.2])Ms(g,'arch',th.woodD,'cyl',.9,.54,.07,0,1.83,z);
 Cy(g,th.woodD,.07,2.3,0,.78,0,0,Math.PI/2);wheel3(g,th,-1.02,0,.78);wheel3(g,th,1.02,0,.78);
 for(const s of[-1,1]){Rod(g,th.wood,[s*.5,.78,1.6],[s*.42,.12,4.0],.05,'cyl');Ms(g,'ring',th.wrap,'sph',.1,.1,.1,s*.42,.14,3.98)}Rod(g,th.wood,[-.6,.2,3.8],[.6,.2,3.8],.045,'cyl');return g}
function camp3(root,th){const o={g:Pv(root),bows:[]},g=Pv(o.g);
 for(let i=0;i<6;i++){const a=(i+.5)/6*TAU,w=wagon3(th);w.position.set(Math.sin(a)*RG,0,Math.cos(a)*RG);w.rotation.y=a+Math.PI/2;g.add(w)}
 for(let i=0;i<6;i++){const a=i/6*TAU,c=Math.cos(a),s=Math.sin(a);
  for(const e of[-1.15,1.15]){const m=spearman3(th);m.g.position.set(s*(RG-.1)-c*e,0,c*(RG-.1)+s*e);m.g.rotation.y=a;g.add(m.g)}
  const jm=Pv(g,s*(RG+1),0,c*(RG+1));jm.rotation.y=a;Rod(jm,th.woodD,[-2,.72,0],[2,.72,0],.06,'cyl');for(let u=-1.7;u<1.8;u+=.68){Rod(jm,th.wood,[u,0,-.6],[u,1.4,.56],.04);Rod(jm,th.wood,[u+.12,0,.6],[u+.12,1.4,-.56],.04)}
  const b=man3(th,'sold');pose(b,'kneel');b.g.position.set(s*(RG-.6),0,c*(RG-.6));b.g.rotation.y=a;g.add(b.g);const bx=xbow3(th);bx.position.set(0,.97,.5);const bg={g:b.g,x:bx,to:{rotation:{}},a};o.bows.push(bg)}
 for(let i=0;i<3;i++){const a=(i+.25)/3*TAU,t=Pv(g,Math.sin(a)*4.9,0,Math.cos(a)*4.9);t.rotation.y=a;Cy(t,th.felt,1.35,1.9,0,.95,0,0,0,'cone');Cy(t,th.woodD,.04,.5,0,2,0);Sp(t,th.red,.07,.07,.07,0,2.28,0);B(t,th.woodD,.5,.9,.05,0,.45,-1.02,.5);B(t,th.plank,.5,.4,.5,1.5,.2,.6);B(t,th.wood,.45,.35,.45,1.6,.58,.5,0,.5)}
 // 中央望樓：玩家站的地方
 const dk=EYE-1.6;B(g,th.plank,2.7,.12,2.7,0,dk-.06,0);for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]]){Rod(g,th.woodD,[x*1.55,0,z*1.55],[x*1.25,dk,z*1.25],.075,'cyl');B(g,th.woodD,.09,.8,.09,x*1.3,dk+.4,z*1.3);Sp(g,th.wood,.065,.065,.065,x*1.3,dk+.84,z*1.3)}
 for(const s of['F','R','B','L']){const v=Pv(g);v.rotation.y=DIR[s];B(v,th.wood,2.7,.07,.08,0,dk+.78,1.3);B(v,th.wood,2.7,.05,.06,0,dk+.4,1.3);for(let i=0;i<7;i++)B(v,th.wood,.04,.36,.04,(i-3)*.33,dk+.59,1.3);Rod(v,th.woodD,[-1.5,dk*.25,1.5],[1.5,dk*.8,1.5],.04)}
 Rod(g,th.woodD,[-1.3,dk,-1.3],[-1.3,dk+3.3,-1.3],.035);
 const bk=bake(g);o.bows.forEach(b=>{const p=Pv(o.g);p.position.copy(b.g.position);p.rotation.y=b.a;p.add(b.x);b.g=p});
 o.flag=new THREE.Mesh(geo('plane'),th.flag);o.flag.scale.set(1,.8,1);o.flag.position.set(-.78,dk+2.85,-1.3);o.g.add(o.flag);
 for(const r of[12,20,32,46]){const p=[];for(let i=0;i<=96;i++)p.push(Math.sin(i/96*TAU)*r,.03,Math.cos(i/96*TAU)*r);const l=new THREE.Line(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(p,3)),th.line);o.g.add(l)}return o}
function arrow3(th,mine){const g=new THREE.Group();Cy(g,th.wrap,.013,.85,0,0,0,Math.PI/2,0,'cyl6');Cy(g,th.steel,.03,.1,0,0,.47,Math.PI/2,0,'cone5');B(g,th.red,.09,.006,.16,0,0,-.36);B(g,th.red,.006,.09,.16,0,0,-.36);if(mine)B(g,th.trail,.012,.012,2.6,0,0,-1.7);return g}
/* 建場景 */
function build3(){const T=THREE,go=F.gold,th=T3.cur=theme3(go),s=th.s,sc=T3.scene;if(T3.root){sc.remove(T3.root);sc.remove(T3.lights)}
 const root=T3.root=new T.Group();root.scale.z=-1;sc.add(root);const Ls=T3.lights=new T.Group();sc.add(Ls);
 sc.fog=new T.Fog(s.fog[0],s.fog[1],s.fog[2]);T3.uFog.value.set(s.fog[0]);T3.uFogR.value.set(s.fog[1],s.fog[2]);T3.R.setClearColor(s.sky[0][1]);T3.uSA.value.set(...s.sA);T3.uSB.value.set(...s.sB);T3.uRim.value.set(s.rimC);T3.uSunC.value.set(s.sunC);
 const sky=new T.Mesh(new T.CylinderGeometry(340,340,300,40,1,true),th.sky);sky.position.y=138;sky.rotation.y=Math.PI;sky.renderOrder=-3;root.add(sky);
 th.ring.forEach((m,i)=>{const r=new T.Mesh(new T.CylinderGeometry(310,310,116,32,1,true,i*Math.PI,Math.PI),m);r.position.y=52;r.rotation.y=Math.PI;r.renderOrder=-2;root.add(r)});
 const hd=new T.Mesh(new T.CylinderGeometry(96,96,8,48,1,true),th.horde);hd.position.y=3.7;hd.renderOrder=-1.5;root.add(hd);
 T3.gnd=new T.Mesh(new T.PlaneGeometry(900,900).rotateX(-Math.PI/2),th.gnd);th.gnd.uniforms.road.value=go?0:1;root.add(T3.gnd);
 const n={tuft:0,rock:0,mud:0,water:0,tree:0,t0:0,t1:0};for(const o of F.g){o.k3=o.up?'tree':o.ch=='草'?'tuft':o.ch=='石'||o.ch=='金'?'rock':o.ch=='水'?'water':'mud';if(o.up){o.tk=n.tree%3==2?1:0;n['t'+o.tk]++}n[o.k3]++}
 const I=(g,m,c)=>{const im=new T.InstancedMesh(typeof g=='string'?geo(g):g,m,Math.max(1,c));im.frustumCulled=false;im.count=c;root.add(im);return im},tg=k=>{const g=new T.PlaneGeometry(1,1),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*.5+k*.5);return g};
 T3.inst={tuft:I('tuft',th.tuft,n.tuft),rock:I('rock',th.rock.sph,n.rock),mud:I('disc',th.mud,n.mud),water:I('disc',th.water,n.water),t0:I(tg(0),th.treeM,n.t0),t1:I(tg(1),th.treeM,n.t1)};T3.inst.mud.renderOrder=T3.inst.water.renderOrder=-1;T3.inst.t0.renderOrder=T3.inst.t1.renderOrder=1;
 T3.mates=go?null:mates3(root,th);if(!go)for(const o of F.g)if(o.up&&!o.mv){o.mv=1;o.x=(o.x>0?1:-1)*(Math.abs(o.x)*1.1+(o.x>0?27:17))}if(T3.ov)sc.remove(T3.ov.g);T3.ov=th.ov;sc.add(th.ov.g);
 T3.riders=new Set();T3.men=new Set();T3.arrows=new Set();T3.nr=0;T3.P=[];T3.cart=T3.camp=null;T3.bows=[];
 if(go){T3.camp=camp3(root,th);T3.bows=T3.camp.bows}else{T3.cart=cart3(root,th);(F.bow||[]).forEach(b=>{const m=man3(th,'sold');pose(m,'kneel');m.g.scale.setScalar(.88);m.g.position.set(b.x,.8,b.z);m.hd=m.g.rotation.y=Math.atan2(b.x,b.z);m.x=xbow3(th);m.x.position.set(0,.47,.5);m.to.add(m.x);T3.cart.g.add(m.g);T3.bows.push(m)})}
 // 煙塵與墨點
 const N=720,pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));pg.setAttribute('ps',new T.BufferAttribute(new Float32Array(N*3),3));
 T3.pm=T3.pm||new T.ShaderMaterial({uniforms:{k:{value:1},c0:{value:new T.Color()},c1:{value:new T.Color()},c2:{value:new T.Color()},tx:{value:new T.CanvasTexture(puffTex())}},transparent:true,depthWrite:false,vertexShader:'attribute vec3 ps;uniform float k;varying vec2 a;void main(){a=ps.yz;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=min(520.,ps.x*k/max(.2,-mv.z));gl_Position=projectionMatrix*mv;}',fragmentShader:'uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform sampler2D tx;varying vec2 a;void main(){if(a.y>.95){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c1,a.x*smoothstep(.5,.12,d));}else{float r=(a.y-.45)*1.5,cs=cos(r),sn=sin(r);vec2 p=gl_PointCoord-.5;p=vec2(p.x*cs-p.y*sn,p.x*sn+p.y*cs)+.5;vec4 t=texture2D(tx,p);gl_FragColor=vec4(mix(c2,c0,t.r),t.a*a.x);}}'});
 T3.pm.uniforms.c0.value.set(s.dust[0]);T3.pm.uniforms.c1.value.set(s.dust[1]);T3.pm.uniforms.c2.value.set(mixC(s.dust[0],s.dust[1],.5));T3.pts=new T.Points(pg,T3.pm);T3.pts.frustumCulled=false;T3.pts.renderOrder=5;root.add(T3.pts);
 // 手上的弩
 if(T3.hand)T3.cam.remove(T3.hand);const h=T3.hand=new T.Group();T3.cam.add(h);const w=Pv(h);w.rotation.y=Math.PI;const hm=th.hand,x=T3.hx=xbow3(hm);w.add(x);
 Tc(x,hm.sleeve,.05,.07,.5,-.2,-.09,.02,1.2,1,-.75);Sp(x,hm.skin,.05,.04,.06,-.03,-.045,.17);Tc(x,hm.sleeve,.05,.07,.5,.16,-.1,-.5,1.75,1,.45);Sp(x,hm.skin,.05,.045,.06,.03,-.04,-.26);Tc(x,hm.wrap,.056,.06,.05,-.075,-.062,.115,1.2,1,-.75);Tc(x,hm.wrap,.056,.06,.05,.062,-.058,-.3,1.75,1,.45);
 for(let i=0;i<4;i++)Sq(x,hm.skin,.013,.024,.012,.034,-.004,.128+i*.026);Sq(x,hm.skin,.014,.013,.032,-.04,.012,.165);Sq(x,hm.skin,.012,.012,.03,.014,-.064,-.15);T3.t=t}
function puff(x,y,z,n,o={}){for(let i=0;i<n;i++){if(T3.P.length>680)T3.P.shift();const l=rnd(.5,1.1)*(o.life||1);T3.P.push({x:x+rnd(-.3,.3),y:y+rnd(0,.3),z:z+rnd(-.3,.3),vx:rnd(-1,1)*(o.v||1)+(o.vx||0),vy:rnd(.3,1.6)*(o.up||1),vz:rnd(-1,1)*(o.v||1)+(o.vz||0),life:l,max:l,s:rnd(.5,1.1)*(o.s||1),c:o.c?1:rnd(.02,.9),g:o.g||0,a:o.a||.4})}}
/* 每一格 */
function draw3(){const T=T3,go=F.gold,th=T.cur,s=th.s,w=innerWidth,h=innerHeight,M=T.M,Q=T.Q,V=T.V,Sc=T.S;T.fr++;const dt=clamp(t-T.t,0,.1);T.t=t;EYE=CLIP?CLIP.eye:go?3.7:W<720?2.5:2.3;
 const pnow=performance.now();if(T.pnow&&!window.__manual)qual3(pnow-T.pnow);T.pnow=pnow;const D3=Math.max(Math.min(D,.75),D*QS[QL]);
 if(T.w!=w||T.h!=h||T.d!=D3){T.R.setPixelRatio(D3);T.R.setSize(w,h,false);T.w=w;T.h=h;T.d=D3}
 const n=.06,f=FL(),hz=HZ()+F.bob,cam=T.cam,sk=shake>0?shake:0;cam.projectionMatrix.makePerspective(-(W/2)/f*n,(W/2)/f*n,hz/f*n,-(H-hz)/f*n,n,1200);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 cam.position.set(F.cx+rnd(-.035,.035)*sk,EYE+rnd(-.03,.03)*sk,-F.cz);cam.rotation.set(0,-F.yaw,rnd(-.012,.012)*sk);
 th.gnd.uniforms.gz.value=F.gz||0;cam.updateMatrixWorld();T.uL.value.set(...s.L).normalize().transformDirection(cam.matrixWorldInverse);T.uSunV.value.set(...s.sun).normalize().transformDirection(cam.matrixWorldInverse);T.uPx.value=(D3>1.4?1.2*D3:1.5)*s.px;const ou=th.ov.u;ou.res.value.set(w*D3,h*D3);ou.sc.value=512*D3*.8;ou.ed.value.z=D3*clamp(Math.min(w,h)/640,.8,1.7);
 // 地上的草石泥水、樹
 const c={tuft:0,rock:0,mud:0,water:0,tree:0,t0:0,t1:0},IN=T.inst,QB=T.QB||(T.QB=new THREE.Quaternion());QB.setFromAxisAngle(V.set(0,1,0),F.yaw);Q.identity();
 for(const o of F.g){const k=o.k3,i=c[k]++;if(k=='tree'){const hh=(o.s||4)*1.55,tk='t'+o.tk;V.set(o.x,hh*.49,o.z);Sc.set(hh*.5,hh,1);M.compose(V,QB,Sc);IN[tk].setMatrixAt(c[tk]++,M)}
  else{const s=o.s;if(k=='tuft')Sc.set(s*.9,s*.6,s*.9);else if(k=='rock')Sc.set(s*.3,s*.17,s*.24);else Sc.set(s*1.3,1,s*.7);V.set(o.x,k=='rock'?s*.06:k=='tuft'?0:.02,o.z);M.compose(V,Q,Sc);IN[k].setMatrixAt(i,M)}}
 for(const k in IN)IN[k].instanceMatrix.needsUpdate=true;
 // 騎兵
 for(const q of F.foes){let m=q.m3;if(!m){m=q.m3=horse3(th,T.nr,go?0:vol==3?(T.nr%4!=3?2:0):T.nr%2==0?1:0,!go&&vol==3);T.nr++;m.f=q;T.root.add(m.g);T.riders.add(m);m.hd=Math.atan2(-q.x,-q.z);m.px=q.x;m.pz=q.z}
  const dx=q.x-m.px,dz=q.z-m.pz,mv=Math.hypot(dx,dz);let want=m.hd;if(q.st=='hold')want=Math.atan2(-q.x,-q.z);else if(mv>1e-4)want=Math.atan2(dx,dz);const tr=wrapA(want-m.hd);m.hd+=tr*Math.min(1,dt*9);m.px=q.x;m.pz=q.z;const spd=dt>1e-4?Math.min(14,mv/dt):m.spd||0;m.spd=spd;const gp0=m.gp===undefined?q.ph:m.gp,hold=q.st=='hold'||dt>1e-4&&spd<.3;m.gp=gp0+(hold?0:dt*clamp(4.5+spd*.8,5,12.5));m.gk=(m.gk===undefined?1:m.gk)+((hold?0:clamp(.42+spd/11,.42,1))-(m.gk===undefined?1:m.gk))*Math.min(1,dt*5);m.bk=(m.bk||0)+(clamp(tr*1.5,-.32,.32)-(m.bk||0))*Math.min(1,dt*6);
  m.g.visible=!(CLIP&&CLIPS[CLIP.i].long&&Math.hypot(q.x-cam.position.x,q.z-cam.position.z)<4.4);m.g.position.set(q.x,0,q.z);m.g.rotation.y=m.hd;if(m.lance)m.lance.rotation.x=-(.1+.6*clamp((Math.hypot(q.x,q.z)-9)/9,0,1))+Math.sin(q.ph)*.03;m.g.rotation.z=-m.bk;m.g.scale.setScalar(q.s/2.5);gallop(m,m.gp,m.gk<.03?0:m.gk);m.seen=T.fr;if(!hold&&Math.floor(m.gp/TAU)!=Math.floor(gp0/TAU)&&spd>4&&QL<2){const fx=q.x+Math.sin(m.hd)*.8,fz=q.z+Math.cos(m.hd)*.8;puff(fx,.1,fz,2,{s:2.1*q.s/2.6,up:.7,a:go?.36:.5,life:1.3,v:.9})}
  if(mv>1e-4&&!coach){const bx=q.x-Math.sin(m.hd)*.9,bz=q.z-Math.cos(m.hd)*.9;if(rnd()<dt*26*QDK[QL])puff(bx,.12,bz,1,{s:2.5*q.s/2.6,up:.5,a:go?.42:.62,life:1.6,v:.6,vx:-Math.sin(m.hd)*1.6,vz:-Math.cos(m.hd)*1.6});if(rnd()<dt*10*QDK[QL])puff(bx,.05,bz,1,{c:1,s:.2,v:1.7,up:2.3,g:9,a:.6,life:.5})}}
 for(const m of T.riders){if(m.seen==T.fr)continue;if(m.fall===undefined){kill3(m.g);T.riders.delete(m);continue}
  if(m.fall==0){puff(m.g.position.x,.8,m.g.position.z,16,{c:1,s:1.5,v:3,up:2.4,g:7,a:.85});puff(m.g.position.x,.2,m.g.position.z,8,{s:2.6,v:1.5,a:.4,life:1.6});m.rv=rnd()<.5?1:-1;m.rr=m.f.rear?.5:0}
  m.fall+=dt;
  /* 被槍或車擋住的馬先人立，再倒下；倒下的人馬留在地上一陣子（同時最多 CORPSE[QL] 具），車往前走時跟著地面往後退 */
  if(m.fall<m.rr){const k=Math.sin(m.fall/m.rr*Math.PI);m.b.rotation.x=-.72*k;m.b.position.y=.62*k;gallop(m,m.f.ph+m.fall*9,.55);if(m.lance)m.lance.rotation.x=-.9*k;continue}
  const u=m.fall-m.rr,e=Math.min(1,u/.55);m.b.position.y=0;
  if(u>.8){if(!go&&!F.run)m.g.position.z-=v*5.5*dt;if(!m.lie){m.lie=1;let n=0;for(const o of T.riders)if(o.lie&&!o.sink)n++;if(n>CORPSE[QL])for(const o of T.riders)if(o.lie&&!o.sink&&o!==m){o.sink=1;break}}if(u>13||m.g.position.z<-45||!go&&Math.abs(m.g.position.x)<2.7&&Math.abs(m.g.position.z)<7)m.sink=1;if(m.sink){m.g.position.y-=dt*1.1;if(m.g.position.y<-1.6){kill3(m.g);T.riders.delete(m)}}continue}
  if(!go&&Math.abs(m.g.position.x)<3.7)m.g.position.x+=(m.g.position.x<0?-1:1)*dt*6.5;/* 往車行路線的外側倒，車才不會從牠身上壓過去 */
  m.g.rotation.z=m.rv*e*e*1.5;m.b.rotation.x=.5*Math.sin(Math.min(1,u/.3)*Math.PI);m.g.position.x+=Math.sin(m.hd)*dt*5*(1-e);m.g.position.z+=Math.cos(m.hd)*dt*5*(1-e);gallop(m,m.f.ph+u*14,1-e);
  m.r.position.z-=dt*2.2*(1-e);m.r.position.y+=dt*(2.5-u*9);m.r.rotation.x-=dt*5*(1-e)}
 // 推車拉車的人
 if(!go){for(const p of parts){if(p.ch!='人')continue;const run=p.state=='run';if(!p.slot&&!run)continue;let m=p.m3;if(!m||m.th!==th){m=p.m3=man3(th,'crew');m.th=th;m.p=p;T.root.add(m.g);T.men.add(m)}m.seen=T.fr;
   if(run){m.g.position.set(p.rx,0,p.rz);m.g.rotation.set(0,p.va,0);pose(m,'run',t*12+p.ph)}else{const sc=p.mor<.35;m.g.position.set(p.fx,0,p.fz);m.g.rotation.set(0,sc?Math.sin(t*3+p.ph)*.5:0,sc?Math.sin(t*31+p.ph)*.03:0);pose(m,'push',t*6+p.ph,v>.05?1:0);if(sc)m.hd.rotation.y=Math.sin(t*2.3+p.ph)*1.1;else m.hd.rotation.y=0}}
  for(const p of F.ox||[]){let m=p.m3;if(!m||m.th!==th){m=p.m3=ox3(th,(p.fx>0?.95:-.95)-p.fx,2.7-p.fz);m.th=th;m.p=p;T.root.add(m.g);T.men.add(m);puff(p.fx,.2,p.fz,8,{s:2.2,v:1.2,a:.4,life:1.2})}m.seen=T.fr;m.g.position.set(p.fx,0,p.fz);m.g.rotation.y=p.ry||0;oxWalk(m,t*(p.pan?10:4)+p.ph,p.pan?1.5:v>.02?1:0);const rr=p.rr||0;m.b.rotation.x=-rr*.55;m.b.position.y+=rr*.3;if(p.pan)m.nk.rotation.x=-.25+Math.sin(t*13+p.ph)*.3}
  for(const m of T.men)if(m.seen!=T.fr){kill3(m.g);T.men.delete(m);m.p.m3=null}
  // 自己的車
  const C=T.cart,fe=at('R').length>0;C.g.position.set(rnd(-.02,.02)*sk,0,0);C.wh[0].rotation.x=C.wh[1].rotation.x=-wheelA;C.can.visible=fe;C.post.forEach(p=>{p.scale.y=fe?2.6:.95;p.position.y=fe?2.07:1.25});
  for(const s in C.wall){const w=F.side[s],G=C.wall[s];G.visible=!!w;if(w&&G.hp!==w.hp){G.hp=w.hp;[5,1,8,3,10,0,6,2,9,4,7].forEach((i,j)=>G.bal[i].visible=j<11*w.hp/4);G.board.rotation.z=w.hp<=2?.04:0;G.board.position.y=w.hp<=1?.97:1.03}}
  spears3(C,th);tassW(C);{const mv=v>.05&&!F.run,k=mv?Math.floor(t*3.2)%2:0;T.mates[0].visible=!k;T.mates[1].visible=!!k}C.drum.visible=at('B').some(p=>p.ch=='鼓');const dk=1+F.drumA*.12;C.drum.scale.set(dk,1-F.drumA*.06,dk);C.flag.rotation.y=Math.sin(t*1.7)*.2;
  if(C.stn!=F.stuck.length){C.stn=F.stuck.length;if(C.st)C.g.remove(C.st);C.st=Pv(C.g);for(const k of F.stuck){const a=arrow3(th);const p=fe&&k.h>.9?loc(k.s,k.u,3.25,2):loc(k.s,k.u,1+(k.h-.6)*1.1,1.75);a.position.set(...p);a.rotation.set(.25,DIR[k.s]+Math.PI+k.u*.3,0);C.st.add(a)}}}
 else T.camp.flag.rotation.y=Math.sin(t*1.7)*.2;
 // 身邊的弩手
 T.bows.forEach((m,j)=>{const b=go?null:F.bow[j];const src=go?m:b;if(src.aim!==undefined&&!go){m.hd+=wrapA(src.aim-m.hd)*Math.min(1,dt*10);m.g.rotation.y=m.hd}src.kick=Math.max(0,(src.kick||0)-dt*2.2);const k=src.kick;m.x.position.z=.5-Math.max(0,k-.75)*.5;if(go)m.x.position.y=.97;m.x.rotation.x=-Math.max(0,k-.6)*.5;m.x.set(k<.25?1:0);m.to.rotation.x=.12-Math.max(0,k-.75)*.5});
 // 箭
 for(const r of F.arr){let m=r.m3;if(!m){m=r.m3=arrow3(th,r.mine);T.root.add(m);T.arrows.add(m);m.r=r}m.seen=T.fr;m.position.set(r.x,r.y,r.z);if(r.mine)V.set(r.tx-r.x,r.ty-r.y,r.tz-r.z);else V.set(-r.x,-.25*Math.hypot(r.x,r.z)/10-.1,-r.z);if(V.lengthSq()>1e-6){m.quaternion.setFromUnitVectors(Sc.set(0,0,1),V.normalize())}}
 for(const m of T.arrows)if(m.seen!=T.fr){T.root.remove(m);T.arrows.delete(m)}
 // 煙塵
 const pa=T.pts.geometry.attributes,pp=pa.position.array,ps=pa.ps.array;let pn=0;T.P=T.P.filter(p=>(p.life-=dt)>0);for(const p of T.P){p.vy-=p.g*dt;p.x+=p.vx*dt;p.y=Math.max(.03,p.y+p.vy*dt);p.z+=p.vz*dt;if(!go&&!F.run)p.z-=v*5.5*dt;const u=p.life/p.max;pp[pn*3]=p.x;pp[pn*3+1]=p.y;pp[pn*3+2]=p.z;ps[pn*3]=p.s*(p.c>=1?1:2-u*1.25);ps[pn*3+1]=p.a*(p.c>=1?Math.min(1,u*2.5):Math.min(1,u*1.7)*Math.min(1,(1-u)*7));ps[pn*3+2]=p.c;pn++}
 pa.position.needsUpdate=pa.ps.needsUpdate=true;T.pts.geometry.setDrawRange(0,pn);T.pm.uniforms.k.value=f*S*D3;
 // 手上的弩
 const hd=T.hand,q0=F.q[0];hd.visible=F.q.length>0&&!F.robe&&!F.run&&!CLIP;if(hd.visible){F.kick=Math.max(0,(F.kick||0)-dt*3);const k=F.kick,low=go?clamp(q0/.5,0,1)*.4:clamp(q0/1.6,0,1),a=.98,b=.42,ya=-(H*(.745+low*.2)-hz)/f*a,yb=-(H*(1.0+low*.15)-hz)/f*b;hd.position.set(0,(ya+yb)/2+k*.03,-(a+b)/2+k*.08);V.set(0,ya-yb+k*.06,-(a-b)).normalize();hd.quaternion.setFromUnitVectors(Sc.set(0,0,-1),V);T.hx.set(q0<=0?1:0)}
 T.R.render(T.scene,cam)}
