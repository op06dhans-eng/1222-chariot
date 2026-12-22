/* ---------- 每卷約六秒的示範：用立體場景把這一卷的標準配置演一次（前半看車，後半看交戰） ----------
   做法是借用正式流程：start(i,1) 之後替玩家把字擺好、直接 enterFP()，鏡頭移到車外，劇本改由這裡排；演完再 start(i,1) 全部重來。 */
let CLIP=null;const clipSeen=new Set;
const cfo=(a,d,o={})=>spawnF(a,d,{v:9.3,sw:0,shot:false,...o}),cut=()=>{F.in=.5},cshoot=k=>{const f=F.foes.filter(f=>!f.dead&&f.st=='go').sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z))[k||0];if(f)shoot(1,0,0,f)},cflee=()=>{const c=crew();if(c.length)runaway(c[c.length-1])};
/* cam：[開始,結束,[x,z,眼高] 起點,[x,z,眼高] 終點,[看向 x,z]]；ev：[秒,動作] */
const CLIPS=[
{caps:['衛青把武剛車圍成一圈，|當作營壘。','匈奴騎兵衝不進車營，|營裡放箭還擊。'],
 cam:[[0,3.1,[17,-15,6.2],[12,-19,6.2],[0,1]],[3.1,6.3,[-19,-12,5.4],[-16,-15,5.4],[0,3]]],
 ev:[[1.9,()=>{cfo(-1.5,33);cfo(-1.85,39);cfo(-.35,40);cfo(.05,44);cfo(.4,48)}],[3.1,cut],[3.6,()=>cshoot(0)],[4.6,()=>cshoot(1)]]},
{caps:['郭固的戰車：重箱、七槍、牀子弩、|金鼓、毛氈，前拉後推。','騎兵衝來：弩射遠的，槍擋近的，|人躲在車箱後面。'],
 cam:[[0,3.1,[-5.6,8.2,2.3],[-3.6,9.4,2.3],[0,2.4]],[3.1,6.3,[7.6,-7.6,3.5],[9.2,-5.6,3.5],[-1.5,9]]],
 ev:[[1.4,()=>{cfo(-.28,33);cfo(.06,36);cfo(.3,39);cfo(-.1,44)}],[3.1,cut],[3.6,()=>cshoot(0)],[4.9,()=>cshoot(1)]]},
{caps:['朝廷下令照許彥圭的車樣造車，|新車比常車寬六七寸。','車輪對不上舊轍，拉不動，|兵夫逃亡，車丟在路上。'],
 cam:[[0,3.1,[-6.2,8.8,2.3],[-4.4,10,2.3],[0,2.2]],[3.1,6.3,[6.6,-8.2,3.1],[7.8,-6.4,3.1],[0,2]]],
 ev:[[3.1,cut],[3.4,cflee],[3.9,cflee],[4.4,cflee],[4.9,cflee],[5.4,cflee]]},
{caps:['宗澤的兵推戰車追擊，|金人佯敗後退。','金人前後夾擊，|推車的人丟下車逃走。'],
 cam:[[0,3.1,[6.8,-9.2,3.4],[5.2,-7.6,3.4],[-1,12]],[3.1,6.3,[-11.5,4,3.3],[-11,2,3.3],[0,.5]]],
 ev:[[0,()=>{for(let i=0;i<5;i++)F.foes.push({x:(i-2)*3.4,z:13+((i*7)%5)*2.4,st:'retreat',i,v:6,ph:i*1.3,s:2.8,sw:(i-2)*.5,shot:false})}],
  [2,()=>{cfo(-.3,30);cfo(.1,33);cfo(.36,36);cfo(Math.PI-.25,31);cfo(Math.PI+.12,34);cfo(Math.PI+.34,38)}],[3.1,()=>{cut();F.foes.forEach(f=>{if(f.st=='retreat')f.dead=1})}],[4.2,cflee],[5.3,cflee]]}];
function clip(i,done){const K=CLIPS[i];done=done||(()=>start(i,1));if(!K||!init3()){done();return}
 start(i,1);closeSheet();hint('');
 if(i==1){const P={B:'箱箱箱弩鼓弩',F:'槍槍',A:'槍槍',R:'氈'};for(const k in P)[...P[k]].forEach((c,j)=>place(add(c),[k,j]));[0,1,2,4,5].forEach(j=>place(add('人'),['P',j]))}
 if(i==2){[0,1].forEach(k=>place(add('輪'),['W',k]));place(add('轅'),['F',0]);[4,5].forEach(j=>place(add('人'),['P',j]))}
 if(i==3)[1,2,4,5].forEach(j=>place(add('人'),['P',j]));
 CLIP={i,T:0,end:6.3,done,eye:3};document.body.classList.add('film');enterFP(i==0);F.in=.7;camClip()}
function camClip(){const C=CLIP,K=CLIPS[C.i],c=K.cam.find(c=>C.T<c[1])||K.cam[K.cam.length-1],q=clamp((C.T-c[0])/(c[1]-c[0]),0,1),far=clamp(.806*FL()/(W/2),1,1.42),[lx,lz]=c[4];
 const x=lerp(c[2][0],c[3][0],q),z=lerp(c[2][1],c[3][1],q);F.cx=lx+(x-lx)*far;F.cz=lz+(z-lz)*far;C.eye=lerp(c[2][2],c[3][2],q)*(1+(far-1)*.45);F.yaw=Math.atan2(lx-F.cx,lz-F.cz);F.bob=0;F.turn=undefined}
function upClip(dt){const C=CLIP,T0=C.T;C.T+=dt;t+=dt;for(const[a,f]of CLIPS[C.i].ev)if(C.T>=a&&T0<=a&&(a>0||T0==0))f();upFP(dt);if(CLIP!==C)return;camClip();if(C.T>=C.end)endClip()}
function endClip(){const C=CLIP;if(!C)return;CLIP=null;document.body.classList.remove('film');leaveFP();F=null;shake=0;C.done()}
function clipHud(){const C=CLIP,K=CLIPS[C.i],nar=W<720,s=K.caps[C.T<K.cam[0][1]?0:1],L=nar?s.split('|'):[s.replace('|','')],fs=nar?23:25,bh=nar?132:76,y0=H-bh;
 g.fillStyle='rgba(14,17,18,.8)';g.fillRect(-9,y0,W+18,bh+9);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=fs+'px S6';L.forEach((l,j)=>g.fillText(l,W/2,y0+bh/2+(j-(L.length-1)/2)*fs*1.45));
 const tt=['卷一','卷二','卷三','卷四'][C.i]+'　'+V.name;g.font='20px S9';const tw=g.measureText(tt).width+28;g.fillStyle='rgba(14,17,18,.72)';g.fillRect(12,12,tw,40);g.fillStyle='#fbf3e2';g.textAlign='left';g.fillText(tt,26,33);
 if(!window.__rec){g.font='15px S6';g.textAlign='right';g.fillStyle='rgba(14,17,18,.55)';g.fillRect(W-112,12,100,34);g.fillStyle='#fff';g.fillText('點一下略過',W-22,30);}
 g.fillStyle='#d9a941';g.fillRect(0,y0-3,W*clamp(C.T/C.end,0,1),3)}
