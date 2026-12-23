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
function clip(i,done){const K=CLIPS[i];done=done||(()=>start(i<4?i:3,1));if(K&&i<4&&!vidBad&&!window.__novid)return vclip(i,done);if(!K||!init3()){done();return}
 clipSet(i);
 CLIP={i,T:0,end:K.end,done,eye:3,hz:W<720?.47:.37};document.body.classList.add('film');if(K.long){$('film').hidden=false;$('fpl').textContent='暫停';$('fr').value=0;$('fr').disabled=true}enterFP(i==0);F.in=.7;camClip()}
/* 替玩家把這一卷的標準配置擺好（示範與測試共用） */
function clipSet(i){if(i==5)i=3;if(i==4){start(1,1);closeSheet();hint('');const P={B:'箱箱箱弩鼓弩',A:'槍槍',R:'氈'};for(const k in P)[...P[k]].forEach((c,j)=>place(add(c),[k,j]));[0,1,2].forEach(j=>place(add('人'),['P',j]));return}start(i,1);closeSheet();hint('');
 if(i==1){const P={B:'箱箱箱弩鼓弩',F:'槍槍',A:'槍槍',R:'氈'};for(const k in P)[...P[k]].forEach((c,j)=>place(add(c),[k,j]));[0,1,2,4,5].forEach(j=>place(add('人'),['P',j]))}
 if(i==2){[0,1].forEach(k=>place(add('輪'),['W',k]));place(add('轅'),['F',0])}
 if(i==3)[1,2,4,5].forEach(j=>place(add('人'),['P',j]))}
const clipBar=()=>{if($('fr').disabled){$('fr').disabled=false;$('film').hidden=true}};
function camClip(){const C=CLIP,K=CLIPS[C.i],c=K.cam.find(c=>C.T<c[1])||K.cam[K.cam.length-1],q=clamp((C.T-c[0])/(c[1]-c[0]),0,1),far=clamp(.806*FL()/(W/2),1,1.42),[lx,lz]=c[4];
 const x=lerp(c[2][0],c[3][0],q),z=lerp(c[2][1],c[3][1],q);F.cx=lx+(x-lx)*far;F.cz=lz+(z-lz)*far;C.eye=lerp(c[2][2],c[3][2],q)*(1+(far-1)*.45);F.yaw=Math.atan2(lx-F.cx,lz-F.cz);F.bob=0;F.turn=undefined}
function upClip(dt){const C=CLIP,T0=C.T;if(C.pause)return;if(CLIPS[C.i].long)$('fr').value=C.T/C.end*1000;C.T+=dt;t+=dt;for(const[a,f]of CLIPS[C.i].ev)if(C.T>=a&&T0<=a&&(a>0||T0==0))f();if(CLIPS[C.i].tick)CLIPS[C.i].tick(C.T,dt);upFP(dt);if(CLIP!==C)return;camClip();if(C.T>=C.end)endClip()}
function endClip(){const C=CLIP;if(!C)return;CLIP=null;document.body.classList.remove('film');clipBar();leaveFP();F=null;shake=0;C.done()}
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
 for(const[a,b,s]of K.caps)if(T>a&&T<b)pill(s,W/2,nar?H*.72:H-(K.long?150:92),nar?29:K.long?38:42,fa(a,b));
 if(!window.__rec&&!K.long){g.font='15px S6';g.textAlign='right';g.textBaseline='middle';g.fillStyle='rgba(40,33,22,.6)';g.fillRect(W-112,nar?21:27,100,34);g.fillStyle='#fff';g.fillText('點一下略過',W-22,nar?39:45)}
 if(!K.long||window.__rec){g.fillStyle='#d9a941';g.fillRect(0,H-4,W*clamp(C.T/C.end,0,1),4)}}

/* ---------- 戰例：南華之戰（靖康二年三月壬寅，1127）。玩完卷四後看的說明動畫，借卷四的場景演。
   經過照《三朝北盟會編》卷 85 引《遺史》（方震華文頁 21–22 所引的同一段）；地圖只示意相對位置。long＝長片：下方有暫停與略過，點畫面是暫停。 ---------- */
const NHP={kd:[.63,.15],wn:[.45,.37],wnN:[.5,.3],nh:[.78,.6],bj:[.2,.87]};
function nhMap(T,al,st){const nar=W<720,mw=nar?Math.min(W*.92,(H-420)/.95):Math.min(W*.9,(H-306)/.6),mh=mw*(nar?.95:.6),x0=W/2-mw/2,y0=nar?Math.max(130,H*.38-mh/2):96,P=k=>{const q=typeof k=='string'?NHP[k]:k;return[x0+q[0]*mw,y0+q[1]*mh]},fs=nar?clamp(mw/21,17,28):clamp(mw/29,18,34),L=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],u=(a,b)=>clamp((T-a)/(b-a),0,1);
 g.save();g.globalAlpha=al;g.fillStyle='#e7dab8';g.fillRect(-9,-9,W+18,H+18);g.drawImage(TX.cream,-9,-9,W+18,H+18);g.strokeStyle='#1c1712';g.lineWidth=4;g.strokeRect(x0-12,y0-12,mw+24,mh+24);g.lineWidth=1.2;g.strokeRect(x0-5,y0-5,mw+10,mh+10);
 const txt=(s,x,y,o={})=>{g.font=(o.fs||fs)+'px '+(o.f||'S9');g.textAlign=o.al||'left';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=(o.fs||fs)*.28;g.strokeStyle='rgba(236,224,192,.92)';g.strokeText(s,x,y);g.fillStyle=o.c||'#1c1712';g.fillText(s,x,y)};
 const arrow=(a,b,k,col,lw,dash)=>{if(k<=0)return;const e=L(a,b,k),an=Math.atan2(b[1]-a[1],b[0]-a[0]),h=lw*3.4;g.strokeStyle=g.fillStyle=col;g.lineWidth=lw;g.lineCap='round';g.setLineDash(dash||[]);g.beginPath();g.moveTo(...a);g.lineTo(e[0]-Math.cos(an)*h*.6,e[1]-Math.sin(an)*h*.6);g.stroke();g.setLineDash([]);g.beginPath();g.moveTo(...e);g.lineTo(e[0]-Math.cos(an-.42)*h,e[1]-Math.sin(an-.42)*h);g.lineTo(e[0]-Math.cos(an+.42)*h,e[1]-Math.sin(an+.42)*h);g.fill()};
 const town=(k,name,big,side,sub)=>{const[x,y]=P(k),r=big?fs*.42:fs*.26;g.fillStyle='#1c1712';g.strokeStyle='#1c1712';g.lineWidth=2;if(big){g.strokeRect(x-r*1.5,y-r*1.5,r*3,r*3);g.fillRect(x-r*.8,y-r*.8,r*1.6,r*1.6)}else{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}txt(name,x+side*(r*1.5+8),y,{al:side>0?'left':'right',fs:big?fs*1.08:fs});if(sub)txt(sub,x+side*(r*1.5+8),y+fs*1.15,{al:side>0?'left':'right',fs:fs*.72,f:'S6',c:'#5b4d38'})};
 const R='#b3261b',K='#16181c',kd=P('kd'),wn=P('wn'),wnN=P('wnN'),nh=P('nh'),bj=P('bj');
 /* 指北、年月、示意 */
 {const[x,y]=P([.93,.1]);g.strokeStyle=g.fillStyle='#1c1712';g.lineWidth=2;g.beginPath();g.moveTo(x,y+fs*1.5);g.lineTo(x,y-fs*.3);g.stroke();g.beginPath();g.moveTo(x,y-fs*.9);g.lineTo(x-fs*.3,y-fs*.2);g.lineTo(x+fs*.3,y-fs*.2);g.fill();txt('北',x,y+fs*2.2,{al:'center',fs:fs*.8})}
 txt('靖康二年（一一二七）三月',x0+10,y0+fs*.9,{fs:fs*.86});txt('位置示意，不按比例',x0+mw-8,y0+mh-fs*.6,{al:'right',fs:fs*.62,f:'S6',c:'#5b4d38'});
 /* 汴京與圍城的金兵 */
 town('bj','汴京',1,1,'京城，被金兵圍住');for(let i=0;i<8;i++){const a=i/8*TAU+T*.25,x=bj[0]+Math.cos(a)*fs*1.7,y=bj[1]+Math.sin(a)*fs*1.7;g.fillStyle=K;g.beginPath();g.moveTo(x,y-fs*.3);g.lineTo(x-fs*.26,y+fs*.2);g.lineTo(x+fs*.26,y+fs*.2);g.fill()}
 town('kd','開德府',1,1,'宗澤駐軍');town('wn','衛南',0,-1);town('nh','南華',0,1);
 {const[x,y]=kd;g.fillStyle=R;g.fillRect(x-fs*1.75,y-fs*1.6,fs*1,fs*.7);g.strokeStyle='#1c1712';g.lineWidth=2;g.beginPath();g.moveTo(x-fs*.75,y-fs*1.6);g.lineTo(x-fs*.75,y-fs*.1);g.stroke();txt('宋',x-fs*1.25,y-fs*1.24,{al:'center',fs:fs*.56,c:'#fff'});}
 if(st==1){const a=u(5.4,6.6),b=u(7.2,7.9);if(a>0){g.globalAlpha=al*(1-b*.65);arrow(L(wn,kd,.12),L(wn,kd,.86),a,K,fs*.2);g.globalAlpha=al;const m=L(wn,kd,.5);txt(b>0?(nar?'金兵來攻，夜裡退走':'三月十一日金兵來攻，夜裡退走'):'三月十一日，金兵來攻',m[0]+fs*.9,m[1]+fs*.7,{fs:fs*.72,f:'S6'})}
  const c=u(7.9,8.8),d=u(8.5,9.4);arrow(L(kd,wnN,.14),L(kd,wnN,.92),c,R,fs*.16,[fs*.5,fs*.4]);arrow(L(wnN,bj,.08),L(wnN,bj,.84),d,R,fs*.16,[fs*.5,fs*.4]);if(d>.3){const m=L(wnN,bj,.5);txt('想直接到京城下解圍',m[0]+fs*.7,m[1],{fs:fs*.76,c:R})}}
 else{g.globalAlpha=al*.4;arrow(L(wnN,bj,.08),L(wnN,bj,.84),1,'#7a6a52',fs*.12,[fs*.4,fs*.4]);g.globalAlpha=al;arrow(L(kd,wnN,.14),L(kd,wnN,.94),u(31,31.6),R,fs*.2);
  const x=u(31.5,31.9);if(x>0){g.strokeStyle=K;g.lineWidth=fs*.16;const z=fs*.36;g.beginPath();g.moveTo(wnN[0]-z,wnN[1]-z);g.lineTo(wnN[0]+z,wnN[1]+z);g.moveTo(wnN[0]+z,wnN[1]-z);g.lineTo(wnN[0]-z,wnN[1]+z);g.stroke();txt('衛南之北，金人伏兵',wnN[0]-fs*.9,wnN[1]-fs*.2,{fs:fs*.74,al:'right'})}
  const o=[0,-fs*.55],A=(p,q)=>[[p[0]+o[0],p[1]+o[1]],[q[0]+o[0],q[1]+o[1]]],B=(p,q)=>[[p[0]-o[0],p[1]-o[1]],[q[0]-o[0],q[1]-o[1]]];
  arrow(...A(L(wnN,nh,.1),L(wnN,nh,.9)),u(32,33.3),K,fs*.17);arrow(...B(L(wnN,nh,.06),L(wnN,nh,.8)),u(32.9,34.4),R,fs*.2);const m=L(wnN,nh,.5);if(T>32.4)txt('金人佯敗，向東',m[0]+fs*.3,m[1]-fs*1.5,{fs:fs*.74});if(T>33.4)txt('宗澤推車追',m[0]-fs*.4,m[1]+fs*1.5,{fs:fs*.74,c:R,al:'right'});
  const e=u(34.5,35.3);if(e>0){for(const s of[-1,1]){const p=[nh[0]+s*fs*3.4,nh[1]-s*fs*2.6];arrow(p,L(p,nh,.74),e,K,fs*.2)}txt('兩頭掩擊',nh[0],nh[1]+fs*1.9,{al:'center',fs:fs*.86})}}
 g.restore()}
function nhPanels(T){const nar=W<720,E=[[66.6,'《三朝北盟會編》引《遺史》','「官軍大敗」，推車的人「皆委而走」'],[70.4,'《宋史・宗澤傳》','士卒「無不一當百」，「金人大敗」'],[74.2,'李心傳（南宋史家）','兵敗是政敵的說法，「恐未足信」'],[78,'吳泳（上奏宋理宗）','宗澤「以戰車當其衝」，是「制馬良策」'],[81.8,'方震華（二〇二二）','比對金朝文獻，宗澤確實兵敗南華']],fs=Math.min(nar?29:34,(W-70)/18.5),lh=fs*2.55,y0=nar?H*.4-lh*2.2:178;
 g.textAlign='center';g.textBaseline='middle';const a0=clamp((T-65.2)/.6,0,1);g.globalAlpha=a0;g.font=fs*1.2+'px S9';g.fillStyle='#fff3d0';g.fillText('同一仗，後來的人怎麼寫？',W/2,y0-fs*1.9);g.fillStyle='rgba(233,194,100,.8)';g.fillRect(W/2-fs*6,y0-fs*.95,fs*12,2);
 E.forEach(([t0,who,s],i)=>{const a=clamp((T-t0)/.5,0,1);if(a<=0)return;const y=y0+i*lh+(1-a)*12,last=i==4;g.globalAlpha=a;g.font=fs*.68+'px S6';g.fillStyle='#e9c264';g.fillText(who,W/2,y);g.font=fs+'px S9';g.fillStyle=last?'#fff3d0':'#f3ecd8';g.fillText(s,W/2,y+fs*1.02)});
 const b=clamp((T-85.6)/.6,0,1);if(b>0){g.globalAlpha=b;const y=y0+5*lh+fs*.3;pill('失敗的戰例，成了後人仿效的典範',W/2,y,fs*1.08,b);g.globalAlpha=b;g.font=fs*.56+'px S6';g.fillStyle='#cfc4a4';g.fillText('方震華〈以車抗騎〉頁 21–22、30–31',W/2,y+fs*1.9)}g.globalAlpha=1}
CLIPS.push({ttl:'南華之戰',tag:'戰例',long:1,end:90,
 cam:[[0,9.5,[6.8,-9.2,3.7],[5.2,-7.6,3.7],[-1,12]],[9.5,17,[7.6,-11.5,4.3],[5.2,-7.4,3.5],[-1,12]],[17,21.5,[4.4,-8,1.8],[3.4,-6.6,1.8],[-.6,-1.6]],[21.5,25.2,[4.6,-6.4,3.1],[3.6,-4.2,2.9],[-1,26]],[25.2,31,[3.6,15.5,1.75],[2.2,19.5,1.75],[-13,62]],[31,36.5,[-15,-3,6],[-15,-3,6],[0,1]],
  [36.5,41,[-15,-3,6],[-12.6,2.4,5.1],[0,1]],[41,48,[-14.5,12.5,3.3],[-13,9.4,3.1],[2,-2]],[48,58,[7.2,-9,3],[8.8,-6.2,3.3],[-1,-1.4]],[58,66,[9,-10,4.2],[12,-13,6],[0,2]],[66,90,[12,-13,6],[13.4,-14.6,6.5],[0,2]]],
 caps:[[1.9,5.4,'金兵圍著汴京'],[5.4,9.5,'宗澤在開德擊退金兵，「謂金甚易與耳」'],[9.8,13.2,'壬寅，宗澤「領兵推戰車追襲」'],[13.2,17,'「欲徑入京城下解圍」'],[17.2,21.5,'這種車，劉浩試造時「試之不可運」'],[21.8,25.2,'「至衛南之北，逢見金人伏兵」'],[25.2,31,'「接戰，金人佯敗，向東趨南華縣」'],[31.4,36.5,'「澤追至南華」'],
  [36.8,41,'「遇金人兩頭掩擊」'],[41,44.6,'「官軍大敗」'],[44.6,48,'先鋒王孝忠「中箭墜馬死」'],[48.2,53.2,'「戰車大而難運，推駕之者苦之」'],[53.2,58,'「一旦遇倉卒，皆委而走」'],[58.3,62,'宗澤「變易衣服」，混在敗兵裡連夜逃脫'],[62,65.4,'「金人取戰車，盡載軍實而去」']],
 marks:[[17.4,21.5,()=>box(0,1,0,2.1,1)]],
 ev:[[21.6,()=>{for(const[a,d]of[[-.42,46],[-.2,49],[.02,47],[.24,51],[.46,48],[-.08,55],[.34,57]])cfo(a,d,{v:9.6})}],[24.1,()=>cshoot(0)],[24.7,()=>cshoot(1)],
  [25.2,()=>F.foes.forEach((f,i)=>{f.st='retreat';f.v=4.9+i%3*.45;f.sw=-1.5-(i%4)*.5})],[30.9,()=>F.foes.forEach(f=>f.dead=1)],
  [36.6,()=>{bell(98,2,.3);shake=.8;for(let i=0;i<8;i++){cfo(-.7+i*.2+rnd(-.05,.05),40+(i*7)%5*4,{v:9.8,shot:i%2==0});cfo(Math.PI-.7+i*.2+rnd(-.05,.05),42+(i*5)%4*4,{v:9.8,shot:i%2==1})}}],[40.8,()=>{F.jam=999;shake=.6}],
  [48.8,cflee],[49.9,cflee],[51,cflee],[52.2,cflee],[53.4,cflee],[54.4,cflee]],
 tick(T,dt){tp=5;if(T<48.6)crew().forEach(p=>p.mor=1);if(T>36)for(const f of F.foes){const d=Math.hypot(f.x,f.z);if(f.st=='go'&&d<(f.rd||(f.rd=9.2+rnd(4.5)))){f.st='ring';f.shot=false}else if(f.st=='away')f.st='go'}},
 hud(T){const f=(a,b)=>clamp((T-a)/.45,0,1)*clamp((b-T)/.45,0,1);if(T<9.95)nhMap(T,clamp((9.95-T)/.45,0,1),1);const m2=f(30.8,36.7);if(m2>0)nhMap(T,m2,2);
  const dk=clamp((T-57)/4,0,1)*.42+clamp((T-64.6)/1.4,0,1)*.34;if(dk>0){g.fillStyle=`rgba(8,11,20,${dk})`;g.fillRect(-9,-9,W+18,H+18)}if(T>65)nhPanels(T)}});
