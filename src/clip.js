/* ---------- 每卷約十秒的示範：用立體場景把這一卷的標準配置演一次 ----------
   構圖比照使用者提供的參考影片：開頭一張卷名字卡，鏡頭在車外斜上方，講到哪個部件就用金色發光虛線圈起來，字幕是幾個字的小方牌，後半看交戰。
   做法是借用正式流程：start(i,1) 之後替玩家把字擺好、直接 enterFP()，鏡頭移到車外，劇本改由這裡排；演完再 start(i,1) 全部重來。 */
let CLIP=null;const clipSeen=new Set;
const cfo=(a,d,o={})=>spawnF(a,d,{v:9.3,sw:0,shot:false,...o}),cut=()=>{F.in=.5},cshoot=k=>{const f=F.foes.filter(f=>!f.dead&&f.st=='go').sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z))[k||0];if(f)shoot(1,0,0,f)},cflee=()=>{const c=crew();if(c.length)runaway(c[c.length-1])},
 cjam=()=>{F.jam=2;shake=.9;hit(120,.35,.5);for(const x of[-1.5,1.5])puff(x,.15,0,7,{s:2.2,v:1.3,a:.5,life:1.3})},cox=()=>{F.oxOK=1;rentOx()},
 ring=(x,z,r)=>({x,z,r}),box=(x,y,z,w,h)=>({x,y,z,w,h});
/* cam：[開始,結束,[x,z,眼高] 起點,[x,z,眼高] 終點,[看向 x,z]]；caps：[開始,結束,字幕]；marks：[開始,結束,回傳要圈起來的東西]；ev：[秒,動作] */
const CLIPS=[
{ttl:'衛青・武剛車',end:10.4,
 cam:[[0,5.2,[17,-15,6.6],[12.5,-18.5,6.6],[0,1]],[5.2,10.4,[-19,-12,5.6],[-15.5,-15.5,5.6],[0,3]]],
 caps:[[1.9,5.2,'武剛車自環為營'],[5.2,7.9,'車營擋住騎兵的衝鋒'],[7.9,10.4,'史書接著寫：縱騎兵出擊，單于遁走']],
 marks:[[2.1,5.2,()=>ring(0,0,RG+1.7)]],
 ev:[[3.5,()=>{cfo(-1.5,33);cfo(-1.85,39);cfo(-.35,40);cfo(.05,44);cfo(.4,48);cfo(-1.2,52)}],[5.2,cut],[7.3,()=>cshoot(1)],[8.2,()=>cshoot(0)],[9.1,()=>cshoot(0)]]},
{ttl:'郭固・車陣法',end:11.2,
 cam:[[0,5.7,[-6.6,8.8,3.3],[-4.8,9.8,3.3],[0,2.2]],[5.7,11.2,[8.2,-7.2,3.9],[9.6,-5.2,3.9],[-.8,5.6]]],
 caps:[[1.9,3.1,'民車之箱增為重箱'],[3.1,4.4,'上置七槍，前後二拒'],[4.4,5.7,'車上有牀子弩和金鼓'],[5.7,8.6,'騎兵衝來，前後有槍為拒'],[8.6,11.2,'前轅有擋板，護住拉車的人']],
 marks:[[1.9,3.1,()=>box(0,1.3,0,1.9,.62)],[3.1,4.4,()=>box(0,1.45,5.2,1.6,.75)],[4.4,5.7,()=>box(0,1.98,0,1.5,.5)],[8.8,11.2,()=>ring(0,4.7,2.3)]],
 ev:[[3.2,()=>{cfo(-.28,33);cfo(.06,36);cfo(.3,39);cfo(-.1,44);cfo(.2,50)}],[5.7,cut],[7.2,()=>cshoot(1)],[8.9,()=>cshoot(0)],[10,()=>cshoot(0)]]},
{ttl:'許彥圭・車樣',end:10.8,
 cam:[[0,4.7,[-6.6,9.2,3.1],[-5,10.2,3.1],[0,2.2]],[4.7,10.8,[7,-8.4,3.7],[8.4,-6.2,3.7],[0,2.6]]],
 caps:[[1.9,4.7,'新車比常車寬六七寸'],[4.7,7.6,'車輪對不上舊轍，拉不動'],[7.6,10.8,'兵夫只好賣衣租牛']],
 marks:[[2.1,4.7,()=>box(0,1,0,2.1,1)],[5.1,7.6,()=>ring(0,0,2.6)],[8,10.8,()=>F.ox[0]&&box(F.ox[0].fx,.85,F.ox[0].fz,1.5,.85)]],
 ev:[[4.7,cut],[5.1,cjam],[6.3,cflee],[7.7,cox],[9.6,cjam]]},
{ttl:'宗澤・推戰車',end:11.2,
 cam:[[0,5.1,[6.8,-9.2,3.7],[5.2,-7.6,3.7],[-1,12]],[5.1,11.2,[-11.5,4,3.6],[-11,2,3.6],[0,.5]]],
 caps:[[1.9,3.4,'宗澤的兵推戰車追擊'],[3.4,5.1,'金人佯敗後退'],[5.1,8,'追到南華，金人兩頭掩擊'],[8,11.2,'推車的人丟下車逃走']],
 marks:[[1.9,3.4,()=>ring(0,-.6,3.7)],[3.4,5.1,()=>{const r=F.foes.filter(f=>f.st=='retreat');return r.length&&ring(r.reduce((a,f)=>a+f.x,0)/r.length,r.reduce((a,f)=>a+f.z,0)/r.length,7.5)}],[8.2,11.2,()=>{const p=parts.filter(p=>p.state=='run').sort((a,b)=>Math.hypot(a.rx,a.rz)-Math.hypot(b.rx,b.rz))[0];return p&&box(p.rx,.9,p.rz,.75,1.05)}]],
 ev:[[0,()=>{for(let i=0;i<5;i++)F.foes.push({x:(i-2)*3.2,z:11+((i*7)%5)*1.8,st:'retreat',i,v:2.6,ph:i*1.3,s:2.8,sw:(i-2)*.25,shot:false})}],
  [3.7,()=>{cfo(-.3,30);cfo(.1,33);cfo(.36,36);cfo(Math.PI-.25,31);cfo(Math.PI+.12,34);cfo(Math.PI+.34,38)}],[5.1,()=>{cut();F.foes.forEach(f=>{if(f.st=='retreat')f.dead=1})}],[7.3,cflee],[8.1,cflee],[9.2,cflee]]},
/* 第五段不屬於哪一卷：用卷二的車，把前面拉車的人換成兩頭牛，演《武經總要》記的房琯敗例（方震華文頁 6）。set 是借用哪一卷的場景。 */
{ttl:'換成牛來拉？',tag:'試想',set:1,end:13.2,
 cam:[[0,6.4,[6,12.4,2.7],[4.6,13.8,2.7],[0,5.2]],[6.4,13.2,[-9.4,-1.6,3.9],[-10.8,1.4,3.9],[.6,5.2]]],
 caps:[[1.9,4.1,'把前面拉車的人換成牛'],[4.1,6.4,'唐代房琯用過牛車二千乘'],[6.4,9.2,'敵人順風揚塵鼓譟，牛皆震駭'],[9.2,13.2,'再放火燒車，人畜撓敗']],
 marks:[[2.1,4.1,()=>box(0,.9,6.3,1.6,.95)]],
 ev:[[0,()=>{F.ox.push({fx:.74,fz:6.3,ph:0},{fx:-.74,fz:6.3,ph:2.1})}],[3.6,()=>{for(const a of[-.3,-.12,.05,.22,.38])cfo(a,58+Math.abs(a)*20,{v:5.2})}],
  [5.9,()=>hit(70,.5,.6)],[6.2,()=>hit(64,.5,.7)],[6.4,()=>{cut();F.jam=99;shake=1;hit(58,.6,.8);F.ox.forEach(p=>p.pan=.001)}],[6.8,()=>hit(70,.5,.7)],[7.2,()=>{hit(62,.5,.7);shake=.7}],[7.7,cflee],[8.4,cflee],[9.2,()=>{F.fire=.001;hit(200,.8,.35)}]],
 tick(T,dt){if(T>5.2&&T<9.5&&rnd()<dt*16)puff(rnd(-5,5),.3,rnd(9,20),2,{s:4.2,v:1.2,vz:-5.5,a:.34,life:2.2,up:.5});
  for(const p of F.ox)if(p.pan){p.pan+=dt;const u=p.pan,s=p.fx>0?1:-1,q=clamp((u-(s>0?0:.3))/.9,0,1);p.rr=Math.sin(clamp(u/.9,0,1)*Math.PI)*(s>0?1:.7);p.ry=s*q*2.2;const sp=q*q*5.6;p.fx+=Math.sin(p.ry)*sp*dt;p.fz+=Math.cos(p.ry)*sp*dt;if(rnd()<dt*9*q)puff(p.fx,.15,p.fz,1,{s:1.6,v:.8,a:.4,life:.9})}
  if(F.fire){F.fire+=dt;if(rnd()<dt*14)puff(rnd(-.7,.7),2.3,rnd(-1,1),1,{s:2.6,v:.5,a:.5,life:2.4,up:2.4,c:1})}},
 hud(T){if(!F.fire)return;const k=clamp(F.fire/1.6,0,1);g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<16;i++){const top=i>8,x=((i*37)%9/8-.5)*1.7,z=((i*53)%7/6-.5)*2.6,p=P3(x,top?2.5:1.5,z);if(p.z<2)continue;const kk=top?clamp((F.fire-1.2)/1.8,0,1):k;if(kk<=0)continue;const fl=.7+.3*Math.sin(t*(9+i)+i*1.7),hh=p.k*(top?1.5:1.05+.4*((i*29)%5)/4)*kk*fl,w=p.k*(top?.3:.36)*kk,sw=Math.sin(t*5+i)*w*.6;
   const q=g.createLinearGradient(p.x,p.y,p.x,p.y-hh);q.addColorStop(0,'rgba(255,236,150,.85)');q.addColorStop(.35,'rgba(255,150,40,.7)');q.addColorStop(1,'rgba(200,40,10,0)');g.fillStyle=q;
   g.beginPath();g.moveTo(p.x-w,p.y);g.quadraticCurveTo(p.x-w*1.2,p.y-hh*.45,p.x+sw,p.y-hh);g.quadraticCurveTo(p.x+w*1.2,p.y-hh*.45,p.x+w,p.y);g.quadraticCurveTo(p.x,p.y+w*.5,p.x-w,p.y);g.fill()}
  const c=P3(0,1.7,0);if(c.z>2){const r=c.k*3.4*k,q=g.createRadialGradient(c.x,c.y,0,c.x,c.y,r);q.addColorStop(0,'rgba(255,170,60,.34)');q.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=q;g.fillRect(c.x-r,c.y-r,2*r,2*r)}g.restore()}}];
/* 每卷的示範影片（使用者提供，放在同一個資料夾的 vid/v1.mp4 到 v4.mp4）。檔案不在、格式不支援或五秒內放不出來，就退回下面的立體示範；網址加 ?demo=3d 則一律播立體示範。 */
let VC=null,vidBad=/[?&]demo=3d/.test(location.search);
function vclip(i,done){const el=$('vv'),box=$('vc');let over=false;
 const stop=()=>{over=true;clearTimeout(VC&&VC.to);el.onended=el.onerror=el.ontimeupdate=el.onplaying=null;try{el.pause()}catch(e){}el.removeAttribute('src');try{el.load()}catch(e){}box.hidden=true;document.body.classList.remove('film');VC=null},
  fail=()=>{if(over)return;stop();vidBad=true;clip(i,done)},fin=()=>{if(over)return;stop();done()};
 unteach();closeSheet();hint('');document.body.classList.add('film');box.hidden=false;$('vb').style.width='0';$('vl').hidden=false;
 let lt=0,lp=performance.now();const wd=setInterval(()=>{if(over)return clearInterval(wd);const n=performance.now();if(el.currentTime!=lt){lt=el.currentTime;lp=n}else if(lt>0&&n-lp>4000)fin()},500);
 VC={i,t0:performance.now(),kill:()=>{if(!over)stop()},skip:()=>{if(performance.now()-VC.t0>500)fin()},to:setTimeout(()=>{if(!(el.currentTime>0))fail()},5000)};
 el.muted=mute;el.onerror=fail;el.onended=fin;el.onplaying=()=>{$('vl').hidden=true};el.ontimeupdate=()=>{$('vb').style.width=(el.currentTime/(el.duration||14)*100)+'%'};el.src='vid/v'+(i+1)+'.'+(window.__vext||'mp4');
 try{const p=el.play();if(p&&p.catch)p.catch(()=>{if(over)return;el.muted=true;const q=el.play();if(q&&q.catch)q.catch(fail)})}catch(e){fail()}}
$('vc').onclick=()=>{if(VC)VC.skip()};
function clip(i,done){const K=CLIPS[i];done=done||(()=>start(i,1));if(K&&i<4&&!vidBad&&!window.__novid)return vclip(i,done);if(!K||!init3()){done();return}
 clipSet(i);
 CLIP={i,T:0,end:K.end,done,eye:3,hz:W<720?.47:.37};document.body.classList.add('film');enterFP(i==0);F.in=.7;camClip()}
/* 替玩家把這一卷的標準配置擺好（示範與測試共用） */
function clipSet(i){if(i==4){start(1,1);closeSheet();hint('');const P={B:'箱箱箱弩鼓弩',A:'槍槍',R:'氈'};for(const k in P)[...P[k]].forEach((c,j)=>place(add(c),[k,j]));[0,1,2].forEach(j=>place(add('人'),['P',j]));return}start(i,1);closeSheet();hint('');
 if(i==1){const P={B:'箱箱箱弩鼓弩',F:'槍槍',A:'槍槍',R:'氈'};for(const k in P)[...P[k]].forEach((c,j)=>place(add(c),[k,j]));[0,1,2,4,5].forEach(j=>place(add('人'),['P',j]))}
 if(i==2){[0,1].forEach(k=>place(add('輪'),['W',k]));place(add('轅'),['F',0])}
 if(i==3)[1,2,4,5].forEach(j=>place(add('人'),['P',j]))}
function camClip(){const C=CLIP,K=CLIPS[C.i],c=K.cam.find(c=>C.T<c[1])||K.cam[K.cam.length-1],q=clamp((C.T-c[0])/(c[1]-c[0]),0,1),far=clamp(.806*FL()/(W/2),1,1.42),[lx,lz]=c[4];
 const x=lerp(c[2][0],c[3][0],q),z=lerp(c[2][1],c[3][1],q);F.cx=lx+(x-lx)*far;F.cz=lz+(z-lz)*far;C.eye=lerp(c[2][2],c[3][2],q)*(1+(far-1)*.45);F.yaw=Math.atan2(lx-F.cx,lz-F.cz);F.bob=0;F.turn=undefined}
function upClip(dt){const C=CLIP,T0=C.T;C.T+=dt;t+=dt;for(const[a,f]of CLIPS[C.i].ev)if(C.T>=a&&T0<=a&&(a>0||T0==0))f();if(CLIPS[C.i].tick)CLIPS[C.i].tick(C.T,dt);upFP(dt);if(CLIP!==C)return;camClip();if(C.T>=C.end)endClip()}
function endClip(){const C=CLIP;if(!C)return;CLIP=null;document.body.classList.remove('film');leaveFP();F=null;shake=0;C.done()}
/* 小方牌字幕 */
function pill(s,x,y,fs,a){if(a<=0)return;g.font=fs+'px S9';let w=g.measureText(s).width;if(w>W-56){fs*=(W-56)/w;g.font=fs+'px S9';w=W-56}w+=fs*1.1;const h=fs*1.66;g.globalAlpha=a;g.fillStyle='rgba(40,33,22,.82)';g.fillRect(x-w/2,y-h/2,w,h);g.strokeStyle='rgba(246,232,196,.5)';g.lineWidth=1.5;g.strokeRect(x-w/2+2.5,y-h/2+2.5,w-5,h-5);g.fillStyle='#fffaf0';g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y+fs*.05);g.globalAlpha=1}
/* 金色發光虛線：地上的圈（r）或框住一個部件的方框（w、h），單位都是公尺 */
function gmark(m,a){const p=P3(m.x,m.y||0,m.z);if(p.z<2)return;let rx,ry;if(m.r){rx=m.r*p.k;ry=p.z>m.r+2?CLIP.eye*FL()*m.r/(p.z*p.z-m.r*m.r):rx*.5}else{rx=m.w*p.k;ry=m.h*p.k}
 g.save();g.lineCap='round';for(const[lw,col,al]of[[15,'rgba(255,196,70,.2)',1],[8.5,'rgba(255,205,92,.42)',1],[3.4,'#fff1bc',.8+.2*Math.sin(t*7)]]){g.globalAlpha=a*al;g.lineWidth=lw;g.strokeStyle=col;g.setLineDash(lw>10?[]:[17,12]);g.lineDashOffset=-t*36;g.beginPath();
  if(m.r)g.ellipse(p.x,p.y,rx,ry,0,0,TAU);else{const x=p.x-rx,y=p.y-ry,w=2*rx,h=2*ry,r=Math.min(rx,ry)*.3;g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}g.stroke()}g.restore()}
function clipHud(){const C=CLIP,K=CLIPS[C.i],nar=W<720,T=C.T,fa=(a,b)=>clamp((T-a)/.3,0,1)*clamp((b-T)/.3,0,1);
 for(const[a,b,f]of K.marks)if(T>a&&T<b){const m=f();if(m)gmark(m,fa(a,b))}
 if(K.hud)K.hud(T);pill(K.tag||['卷一','卷二','卷三','卷四'][C.i],nar?50:62,nar?38:44,nar?21:27,1);
 const k=clamp((T-1.45)/.45,0,1),e=k*k*(3-2*k),a0=clamp(T/.35,0,1)*(1-e);
 if(a0>0){const fs=Math.min(nar?50:70,W*.094);g.font=fs+'px S9';const bw=g.measureText(K.ttl).width+fs*1.5,bh=fs*1.8,y=H*(nar?.4:.45);g.globalAlpha=a0;g.fillStyle='rgba(40,33,22,.66)';g.fillRect(W/2-bw/2,y-bh/2,bw,bh);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=fs*.09;g.strokeStyle='rgba(24,18,10,.85)';g.strokeText(K.ttl,W/2,y+fs*.04);g.fillStyle='#fffaf0';g.fillText(K.ttl,W/2,y+fs*.04);g.globalAlpha=1}
 pill(K.ttl,W/2,nar?92:44,nar?23:30,e);
 for(const[a,b,s]of K.caps)if(T>a&&T<b)pill(s,W/2,nar?H*.72:H-92,nar?29:42,fa(a,b));
 if(!window.__rec){g.font='15px S6';g.textAlign='right';g.textBaseline='middle';g.fillStyle='rgba(40,33,22,.6)';g.fillRect(W-112,nar?21:27,100,34);g.fillStyle='#fff';g.fillText('點一下略過',W-22,nar?39:45)}
 g.fillStyle='#d9a941';g.fillRect(0,H-4,W*clamp(C.T/C.end,0,1),4)}
