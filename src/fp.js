/* ---------- 車內第一人稱：全由字構成的戰場 ---------- */
let F=null,EYE=1.7;
const HZ=()=>H*(CLIP?CLIP.hz:W<720?.41:T3?.38:.44),FL=()=>Math.max(W*.62,H*.52),wrapA=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a};
function P3(x,y,z){const X=x-F.cx,Z=z-F.cz,c=Math.cos(F.yaw),s=Math.sin(F.yaw),zz=X*s+Z*c,xx=X*c-Z*s,k=FL()/Math.max(.05,zz);return{x:W/2+xx*k,y:HZ()+F.bob+(EYE-y)*k,z:zz,k}}
const sector=(x,z)=>{const a=Math.atan2(x,z);return Math.abs(a)<.8?'F':Math.abs(a)>2.35?'B':a>0?'R':'L'};
function enterFP(gold){F={ox:[],yaw:0,cx:0,cz:0,bob:0,gold,t:0,g:[],far:[],foes:[],shots:[],arr:[],fr:[],rain:[],blots:[],boost:0,drumCd:0,drumA:0,side:{},in:1,stuck:[],gz:0,kick:0,np:0,bow:[]};EYE=init3()?(gold?3.7:2.5):1.7;ph='fp';tp=0;cam=0;texts=[];drag=null;look=null;
 const gc=gold?'沙草沙金草':V.war?'泥草泥石草':'泥水泥草石泥';for(let i=0;i<330;i++)F.g.push({ch:gc[i%gc.length],x:rnd(-26,26),z:rnd(-34,46),s:rnd(.55,1.1),r:rnd(-.3,.3)});
 for(let i=0;i<16;i++)F.g.push({ch:gold?'胡':'木',x:rnd(9,34)*(i%2?1:-1),z:rnd(-34,46),s:gold?0:rnd(3.4,6.2),up:1});if(gold)F.g=F.g.filter(o=>!o.up);
 for(let i=0;i<15;i++)F.far.push({a:i/15*TAU+rnd(-.05,.05),s:[34,25,17][i%3]*rnd(.85,1.1),k:i%3});F.far.sort((a,b)=>a.k-b.k);
 if(V.rain>.2&&!gold)for(let i=0;i<14;i++)F.rain.push({x:rnd(-9,9),y:rnd(0,8),z:rnd(-9,11),v:rnd(8,12)});
 if(gold)F.q=[0,0,0];else{F.q=at('B').filter(p=>p.ch=='弩').map(()=>0);const bx=at('B').filter(p=>p.ch=='箱');['F','L','R','B'].forEach((k,i)=>{if(bx[i]){F.side[k]=bx[i];bx[i].hp=4}});
  let b=0,f=0;parts.filter(p=>p.slot&&p.slot[0]=='P').forEach(p=>{const fr=p.slot[1]>3;p.fx=fr?(f++?.8:-.8):[0,-1.35,1.35,.65][b%4];p.fz=T3?(fr?4.1:-3.4-(b>2?1.25:0)):(fr?3.4:-2.7-(b>2?1.3:0));if(!fr)b++;p.mor=1;p.out=true});on().forEach(p=>p.out=true);F.bow=F.q.slice(1,4).map((_,j)=>({x:[-1,1,-1][j],z:[1,1,-1][j]}))}
 stat.nf=0;stat.bow=F.q.length;F.pops=[];$('turn').hidden=false;$('go').hidden=true;if(T3)build3()}
let look=null;
const crew=()=>parts.filter(p=>p.slot&&p.ch=='人');
const QX=i=>W/2+(i-(F.q.length-1)/2)*52,QY=()=>F.gold?112:166,DX=()=>58,DY=()=>H-132;
function spawnF(a,d,o={}){F.foes.push({x:Math.sin(a)*d,z:Math.cos(a)*d,st:'go',v:rnd(8.2,10.5),ph:rnd(6),s:rnd(2.5,3),sw:rnd(-1,1),shot:rnd()<.45,...o})}
function wave(list,d=46){list.forEach((a,i)=>spawnF(a+rnd(-.16,.16),d+i*4))}
function pop(s,bad){F.pops.unshift({s,bad,life:2.1});F.pops.length=Math.min(F.pops.length,2)}
function burst(f){if(f.dead)return;const st=F.gold?'w':'b',im=spr('騎',st,F.gold?0:1);if(!T3)for(let i=0;i<4;i++)for(let j=0;j<4;j++)F.fr.push({im,sx:24+i*32,sy:24+j*32,x:f.x+(i-1.5)*f.s*.25,y:f.s*(1-(j+.5)/4),z:f.z,s:f.s/4,vx:rnd(-3.5,3.5)+f.x*.12,vy:rnd(1,6.5),vz:rnd(-3.5,3.5)+f.z*.12,r:0,vr:rnd(-7,7),life:rnd(1,1.9)});
 if(f.m3)f.m3.fall=0;f.dead=1;stat.kill++;hit(260,.24,.4);if(F.gold)bell(pick([523,587,659,784,880]),.5,.07)}
function blot(n=1,big=1){for(let i=0;i<n;i++)F.blots.push({x:rnd(W*.08,W*.92),y:rnd(H*.12,H*.62),r:rnd(26,70)*big,life:rnd(2.4,4),k:rnd(9)|0})}
function shoot(i,aimx,aimy,f){F.q[i]=F.gold?.5:2.1+(crew().length?0:.6);let tx,ty,tz;if(!f){let bd=95;for(const q of F.foes){const p=P3(q.x,q.s*.5,q.z);if(p.z<1)continue;const d=Math.hypot(p.x-aimx,p.y-aimy)-p.k*q.s*.3;if(d<bd){bd=d;f=q}}}
 if(!f){const a=F.yaw+Math.atan2(aimx-W/2,FL());tx=Math.sin(a)*40;tz=Math.cos(a)*40;ty=clamp(EYE-(aimy-HZ())/FL()*40,0,30)}
 let o={x:F.cx+Math.sin(F.yaw)*.7,y:T3?EYE-.42:1.35,z:F.cz+Math.cos(F.yaw)*.7};
 if(i==0||!T3)F.kick=1;else if(F.gold){const a=f?Math.atan2(f.x,f.z):F.yaw,m=T3.bows.reduce((b,m)=>Math.abs(wrapA(m.g.rotation.y-a))<Math.abs(wrapA(b.g.rotation.y-a))?m:b);m.kick=1;o={x:m.g.position.x,y:1.25,z:m.g.position.z}}
 else{const b=F.bow[(i-1)%F.bow.length];if(b){b.kick=1;b.aim=f?Math.atan2(f.x-b.x,f.z-b.z):F.yaw;o={x:b.x,y:1.95,z:b.z}}else F.kick=1}
 F.arr.push({...o,f,tx,ty,tz,v:44,mine:1});hit(1500,.1,.28,'bandpass');hit(180,.12,.3)}
function hurt(s,f){const c=crew();shake=1;
 if(s=='B'&&c.length||(!F.side[s]&&c.length)){c.forEach(p=>p.mor-=.2);const q=c.reduce((a,p)=>p.mor<a.mor?p:a);stat.hole[s]=(stat.hole[s]||0)+1;pop(s=='B'?'後面沒人守，嚇跑一個人':`${SD[s]}邊沒有箱，嚇跑一個人`,1);runaway(q);if(!F.side[s])blot(3);hit(140,.3,.5);return}
 const w=F.side[s];if(w){w.hp--;pop(`${SD[s]}邊的箱擋住了`);hit(120,.25,.55);blot(1,.7);if(w.hp<=0){delete F.side[s];w.slot=null;w.state='gone';for(let i=0;i<14;i++)F.fr.push({im:spr('箱','b',1),sx:24+(i%4)*32,sy:24+(i>>2)*32,x:f.x*.4+rnd(-.8,.8),y:rnd(.4,1.4),z:f.z*.4+rnd(-.8,.8),s:.35,vx:rnd(-3,3),vy:rnd(1,5),vz:rnd(-3,3),r:0,vr:rnd(-7,7),life:1.5});say('箱破了',2.5)}if(T3)puff(f.x*.35,1.4,f.z*.35,10,{c:1,s:.8,v:2.5,up:2,g:8,a:.8})}
 else{blot(4,1.2);c.forEach(p=>p.mor-=.15)}}
function runaway(p){if(!p||!p.slot)return;p.oldSlot=p.slot;p.slot=null;p.state='run';p.will--;stat.lost++;p.rx=p.fx;p.rz=p.fz;const a=Math.atan2(p.fx||rnd(-.3,.3),p.fz<0?-1:.4)+rnd(-.5,.5);p.va=a;hit(330,.2,.2);if(!stat.sf){stat.sf=1;hint(at('B').some(p=>p.ch=='鼓')?'有人逃走了！點一下他，或敲「鼓」，叫他回來。':'有人逃走了！點一下他，叫他回來。')}}
/* 卷三：兵夫賣掉衣物，租牛來拉車（兩件衣換一頭牛，最多兩頭） */
const oxOK=()=>F.ox.length<2&&crew().filter(p=>!p.sold).length>=2;
function rentOx(){if(vol!=2||!F.oxOK)return;if(F.ox.length>=2){pop('租不到更多牛了',1);return}const c=crew().filter(p=>!p.sold);if(c.length<2){pop('沒有衣物可賣了',1);hit(200,.1,.2);return}
 c.slice(0,2).forEach(p=>{p.sold=1;p.mor=Math.max(.2,p.mor-.2)});F.ox.push({fx:F.ox.length?-1.8:1.8,fz:5.5,ph:rnd(6)});pop('賣了兩件衣，租來一頭牛');hit(140,.3,.4);bell(330,.5,.1);say('典賣衣物自賃牛具',5)}
function rejoin(p){const s=free('人',CX()+160,GY());if(!s)return;p.slot=s;p.state='';p.mor=.65;p.x=slotXY(s)[0];p.y=slotXY(s)[1];hit(420,.12,.35)}
function drum(){if(F.drumCd>0||!at('B').some(p=>p.ch=='鼓'))return;F.drumCd=4.5;F.drumA=1;F.boost=3;hit(85,.5,.9);setTimeout(()=>hit(75,.5,.8),170);crew().forEach(p=>p.mor=Math.min(1,p.mor+.35));const r=parts.find(p=>p.state=='run'&&p.will>=0&&Math.hypot(p.rx,p.rz)<11);if(r)rejoin(r)}
function upFP(dt){F.t+=dt;tp+=dt;F.in=Math.max(0,F.in-dt*1.3);const run=F.run;
 let sp=0;if(!F.gold&&!run){const wet=on().reduce((a,p)=>a+p.wet,0)/Math.max(1,on().length),r=Math.min(1.1,push()/weight());v=V.k*r*(1-.4*wet)*(F.boost>0?1.35:1);if(V.war&&tp>17||F.robe)v*=.15;if(F.jam>0)v=0;li+=v*dt;sp=v*5.5}F.gz+=sp*dt;F.np-=dt;
 F.boost-=dt;F.drumCd-=dt;F.drumA=Math.max(0,F.drumA-dt*2.5);wheelA-=sp*dt*1.4;F.bob=run?Math.abs(Math.sin(t*8))*-16:Math.sin(t*5)*sp*1.1;
 if(F.turn!==undefined){const d=wrapA(F.turn-F.yaw);F.yaw+=d*(1-Math.exp(-9*dt));if(Math.abs(d)<.02)F.turn=undefined}
 for(const o of F.g){o.z-=sp*dt;if(o.z-F.cz<-36)o.z+=80;if(o.z-F.cz>46)o.z-=80}
 for(const o of F.rain){o.y-=o.v*dt;if(o.y<0){o.y=8;o.x=rnd(-9,9)+F.cx;o.z=rnd(-9,11)+F.cz}}
 F.q=F.q.map(q=>Math.max(0,q-dt));F.blots.forEach(b=>b.life-=dt);F.blots=F.blots.filter(b=>b.life>0);F.pops.forEach(b=>b.life-=dt);F.pops=F.pops.filter(b=>b.life>0);CLIP||lessons();
 // 雨
 if(!F.gold&&!run){for(const p of on()){const z={人:.3,輪:.3}[p.ch]||1;p.wet+=dt*V.rain*z/60;if(p.wet>=1&&p.ch!='人'&&p.ch!='輪'){p.slot=null;p.state='gone';hit(500,.4,.3);say(p.ch+'字化了',2.6);if(p.ch=='箱')for(const k in F.side)if(F.side[k]===p)delete F.side[k];if(p.ch=='弩')F.q.pop()}}parts=parts.filter(p=>p.state!='gone')}
 // 推車的人
 for(const p of parts){if(p.state=='run'){p.rx+=Math.sin(p.va)*3.1*dt;p.rz+=Math.cos(p.va)*3.1*dt;if(Math.hypot(p.rx,p.rz)>34)p.state='gone'}else if(p.slot&&p.ch=='人'){p.mor-=dt*(V.war&&tp>17?.03:.006);if(p.mor<=0)runaway(p)}}parts=parts.filter(p=>p.state!='gone');
 // 敵騎
 for(const f of F.foes){f.ph+=dt*11;if(T3&&!F.gold)for(const[mx,mz]of MATES){const ex=f.x-mx,ez=f.z-mz,ed=Math.hypot(ex,ez);if(ed<5.2&&ed>.01){f.x=mx+ex/ed*5.2;f.z=mz+ez/ed*5.2}}const d=Math.hypot(f.x,f.z),a=Math.atan2(f.x,f.z);
  if(f.st=='go'){const w=a+Math.PI+f.sw*.35*Math.sin(f.ph*.12)*clamp((d-6)/12,0,1);f.x+=Math.sin(w)*f.v*dt;f.z+=Math.cos(w)*f.v*dt;
   if(f.shot&&d<27&&d>12&&!F.gold){f.shot=false;F.arr.push({x:f.x,y:2,z:f.z,v:19,s:sector(f.x,f.z)})}
   if(T3&&!F.gold&&!F.robe&&d<7.3){const s=sector(f.x,f.z),sp=s=='F'||s=='B'&&d<5.9?at(s=='F'?'F':'A').filter(p=>p.ch=='槍'):[];if(sp.length){sp[0].hp--;f.rear=1;burst(f);pop('槍刺中了');shake=.7;if(sp[0].hp<=0){sp[0].slot=null;sp[0].state='gone';say('槍折了',2.2)}continue}}
   if(d<(F.gold?(T3?RG+2:4.7):F.robe?7:3.5)){if(F.gold){f.rear=1;burst(f);pop('車擋住了');shake=.5;continue}if(F.robe){f.st='ring';F.nr=(F.nr||0)+1;const w=F.nr*2.4;f.x=lerp(f.x,Math.sin(w)*8,1);f.z=Math.cos(w)*8;continue}
    const s=sector(f.x,f.z),sp=at(s=='F'?'F':s=='B'?'A':'-').filter(p=>p.ch=='槍');if(sp.length){sp[0].hp--;f.rear=1;burst(f);pop('槍刺中了');shake=.7;if(sp[0].hp<=0){sp[0].slot=null;sp[0].state='gone';say('槍折了',2.2)}}
    else{hurt(s,f);f.st='away';f.va=a+pick([-1,1])*rnd(.5,1);f.cd=rnd(2,3)}}}
  else if(f.st=='away'){f.x+=Math.sin(f.va)*f.v*dt;f.z+=Math.cos(f.va)*f.v*dt;f.cd-=dt;if(f.cd<=0){f.st='go';f.shot=rnd()<.4}}
  else if(f.st=='hold'){const tz=22+f.i*2;f.z+=(tz-f.z)*dt*.8}
  else if(f.st=='retreat'){f.z+=f.v*1.15*dt;f.x+=f.sw*dt;if(f.z>70)f.dead=1}
  else if(f.st=='ring'){const w=a+dt*f.v*.09;f.x=Math.sin(w)*d;f.z=Math.cos(w)*d}}
 F.foes=F.foes.filter(f=>!f.dead);
 for(const r of F.arr){if(r.mine){if(r.f&&!r.f.dead){r.tx=r.f.x;r.ty=r.f.s*.55;r.tz=r.f.z}const dx=r.tx-r.x,dy=r.ty-r.y,dz=r.tz-r.z,d=Math.hypot(dx,dy,dz),m=r.v*dt;if(d<m+.6){r.dead=1;if(r.f&&!r.f.dead){burst(r.f);pop('射中')}}else{r.x+=dx/d*m;r.y+=dy/d*m;r.z+=dz/d*m}}
  else{const d=Math.hypot(r.x,r.z);r.x-=r.x/d*r.v*dt;r.z-=r.z/d*r.v*dt;r.y=T3?lerp(1.35,2.7,clamp(d/20,0,1)):lerp(1.5,2.2,clamp(d/20,0,1));if(d<1.7){r.dead=1;if(F.side[r.s]||at('R').length){hit(900,.08,.4,'bandpass');pop(at('R').length?'毛氈擋住了箭':'箱擋住了箭');F.stuck.push({s:r.s,u:rnd(-.8,.8),h:rnd(.6,1.15)});if(F.stuck.length>14)F.stuck.shift()}else{blot(1,.9);pop('敵人放箭，人更害怕了',1);hit(300,.15,.3);crew().forEach(p=>p.mor-=.09)}}}}
 F.arr=F.arr.filter(r=>!r.dead);
 for(const q of F.fr){q.life-=dt;q.vy-=13*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt-(sp*dt);q.r+=q.vr*dt;if(q.y<.05){q.y=.05;q.vy=0;q.vx*=.8;q.vz*=.8;q.vr=0}}F.fr=F.fr.filter(q=>q.life>0);
 if(F.foes.length){const d=Math.min(...F.foes.map(f=>Math.hypot(f.x,f.z)));if(rnd()<dt*13)hit(rnd(80,150),.07,clamp(.5-d/80,.04,.45));if(T3&&d<13&&!F.run)shake=Math.max(shake,(1-d/13)*.3)}
 if(rainG)rainG.gain.value=mute?0:lerp(rainG.gain.value,F.gold?0:.06*V.rain,.05);
 CLIP||script(dt)}
const VH=()=>Math.atan(W/2/FL())*.85;
function lessons(){if(coach||F.robe||F.run||F.in>0)return;const D=f=>Math.hypot(f.x,f.z),A=f=>Math.atan2(f.x,f.z),go=F.foes.filter(f=>f.st=='go');
 const near=go.filter(f=>D(f)<27).sort((a,b)=>D(a)-D(b))[0];
 const run=parts.find(p=>p.state=='run'&&p.will>=0&&Math.hypot(p.rx,p.rz)>2.6);
 if(run&&!seen.has('run')){F.turn=Math.atan2(run.rx,run.rz);teach('run','有人逃走了！點一下紅圈裡的人，叫他回來。',{tap:1,path:()=>run.sx===undefined?null:[[run.sx,run.sy],[run.sx,run.sy]],done:()=>run.state!='run'});return}
 if(near&&F.q.some(q=>q<=0)&&!seen.has('shoot')){const i=F.q.findIndex(q=>q<=0);F.turn=A(near);teach('shoot','騎兵衝過來了！點一下騎兵，就射箭。',{tap:1,path:()=>{const p=P3(near.x,near.s*.5,near.z);return[[p.x,p.y],[p.x,p.y]]},done:()=>near.dead||F.arr.some(r=>r.mine)});return}
 const hid=go.find(f=>D(f)<30&&Math.abs(wrapA(A(f)-F.yaw))>VH());
 if(hid&&seen.has('shoot')||hid&&!F.q.length){const d=wrapA(A(hid)-F.yaw);if(Math.abs(d)>2.1&&!seen.has('back')){teach('back','背後也有騎兵。按「回頭」。',{btn:'turn',done:()=>Math.abs(wrapA(A(hid)-F.yaw))<1.2});return}
  if(Math.abs(d)<=2.1&&!seen.has('look')){teach('look',`${d>0?'右':'左'}邊有騎兵。手指在畫面上往${d>0?'左':'右'}滑，就能轉過去。`,{path:()=>[[W/2+(d>0?130:-130),H*.6],[W/2-(d>0?130:-130),H*.6]],done:()=>Math.abs(wrapA(A(hid)-F.yaw))<VH()});return}}
 if(vol==2&&F.oxOK&&!F.ox.length&&oxOK()&&teach('ox','人拉不動。按「牛」：兵夫賣掉衣物，租牛來拉車。',{tap:1,path:()=>[[DX(),DY()],[DX(),DY()]],done:()=>F.ox.length>0}))return;
 if(!F.gold&&F.drumCd<=0&&at('B').some(p=>p.ch=='鼓')&&crew().some(p=>p.mor<.7))teach('drum','推車的人害怕了。敲「鼓」，讓他們安心。',{tap:1,path:()=>[[DX(),DY()],[DX(),DY()]],done:()=>F.drumCd>0})}
function script(dt){const E=(a,f)=>{if(tp>a&&tp-dt<=a)f()},pi=Math.PI;
 if(F.gold){const W8=[[1.2,[0,.3,-.3]],[4.2,[1.2,-1.2,0]],[7.4,[.5,-.5,2.4,-2.4]],[11,[0,1,2,3,-1,-2]],[15.4,[0,.4,-.4,1.4,-1.4,2.2,-2.2,pi]]];W8.forEach(([a,l])=>E(a,()=>wave(l,40)));E(.4,()=>say('一車當十騎',9));if(tp>18&&!F.foes.length&&!stat.f){stat.f=tp;flash=1;bell(262,2.4,.2)}
  if(stat.f&&tp>stat.f+1.6){res[0]=stat.kill;leaveFP();report('二十四騎，全退',['《武經總要》說，衛青「以武剛車自環為營，縱騎兵出擊，單于於是遁走」。《六韜》算得更乾脆：「一車當十騎」。','不過，《武經總要》自己也承認，車戰久已不行，「世莫得其詳」。宋朝人要用戰車，只能照著書上這幾句話重新想。'],'方震華〈以車抗騎〉頁 5–8',true)}return}
 if(vol==2){E(.5,()=>say('運不合轍牽拽不行',6));E(.7,()=>hint('新車比舊車寬，車輪卡不進路上的轍。有人逃走，就點一下他，叫他回來。'));
  F.rut=(F.rut===undefined?3:F.rut)-dt;if(F.jam>0)F.jam-=dt;
  if(F.rut<=0){F.rut=rnd(4.4,6.2);F.jam=1.7;shake=.9;hit(120,.35,.5);hit(70,.5,.6);pop('車輪對不上舊轍',1);const c=crew();c.forEach(p=>p.mor-=.1);for(let i=0;i<2&&c.length;i++)pick(c).mor-=.3}
  E(7,()=>{F.oxOK=1;hint('人拉不動。按左下的「牛」：兵夫賣掉衣物，租牛來拉車。')});E(24,()=>say('終日方進五七里',6));
  if(tp>V.day||(!crew().length&&!parts.some(p=>p.state=='run'&&p.will>=0)&&!drag)){stat.stop=(stat.stop||0)+dt;if(stat.stop>1.4){leaveFP();endMarch()}}return}
 if(vol==1){E(.5,()=>say('少蒙雨雪則跬步不進',6));[[4.5,[.1,-.25]],[11,[0,1.3,-1.3]],[18,[.4,pi,-1.5]],[26,[0,1.57,-1.57,pi]],[35,[.3,-.7,2.3,-2.4,pi]]].forEach(([a,l])=>E(a,()=>wave(l)));
  E(.6,()=>hint(F.q.length?'守住推車的人。點一下騎兵就射箭，左右滑動轉頭。':'沒有「弩」，射不了箭。只能靠「箱」和「槍」。'));E(17.5,()=>hint('後面也有！按「回頭」看看。'));E(8,()=>{if(at('B').some(p=>p.ch=='鼓'))hint('敲「鼓」：推車的人不怕，車也快一點。')});E(25.5,()=>hint('四面都有騎兵！前後左右都要顧。'));
  if(tp>V.day||(!crew().length&&!parts.some(p=>p.state=='run'&&p.will>=0)&&!drag)){stat.stop=(stat.stop||0)+dt;if(stat.stop>1.4){leaveFP();endMarch()}}return}
 if(vol==3){E(.5,()=>say('至衛南之北逢見金人伏兵',6));E(.6,()=>{for(let i=0;i<5;i++)F.foes.push({x:(i-2)*3.6,z:52+i*2,st:'hold',i,v:rnd(9,11),ph:rnd(6),s:2.8,sw:(i-2)*.5,shot:false})});E(1.5,()=>hint(F.q.length?'點一下騎兵，就射箭。':''));
  E(7.5,()=>{say('接戰金人佯敗',5);F.foes.forEach(f=>f.st='retreat')});E(11,()=>{say('澤追至南華',5);hint('金人退了，車隊追了上去。')});
  E(17,()=>{say('遇金人兩頭掩擊',8);shake=1;bell(98,2,.3);hint('前後夾擊！敲「鼓」，或點一下逃走的人，叫他回來。');wave([0,.3,pi,pi-.3],44);stat.w=5});
  if(tp>17&&!F.robe){stat.hold=(stat.hold||0)+dt;stat.w-=dt;const k=stat.hold;if(stat.w<=0){stat.w=clamp(4.6-k*.05,1.7,5);stat.sd=!stat.sd;wave([stat.sd?rnd(-.5,.5):pi+rnd(-.5,.5)]);if(k>18)wave([stat.sd?pi+rnd(-.6,.6):rnd(-.6,.6)]);if(k>36)wave([rnd(-pi,pi)],50)}
   if(!crew().length&&!parts.some(p=>p.state=='run'&&p.will>=0)&&!drag){stat.sc=Math.floor(k);res[3]=Math.max(res[3]||0,stat.sc);F.robe=1;stat.rb=tp;F.blots.forEach(b=>b.life=Math.min(b.life,1));F.foes.forEach(f=>{if(f.st=='away')f.st='go'});for(let i=0;i<5;i++)spawnF(i/5*TAU,24);say('皆委而走',9);hint('只剩你一個人。點一下身上的「袍」，把它脫掉。')}}
  if(F.run){const a=tp-F.run;F.cz=-Math.min(14,a*3.6);if(a<2.6)F.turn=pi;else if(a<2.7)F.turn=0;if(a>8&&ph=='fp'){leaveFP();report(`守了${num(stat.sc)}息`,[`從金人夾擊算起，你守了${num(stat.sc)}息（一息約一秒），射中和刺倒${num(stat.kill)}騎，但還是守不住推車的人。`,'「戰車大而難運，推駕之者苦之，一旦遇倉卒，皆委而走。澤變易衣服，隨敗兵隊中夜奔走得脫。」','宋軍原本希望，戰車能讓士兵有所依靠，留在戰場上。遇到夾擊時，士兵還是丟下車逃了。金人把戰車全部拉走。'],'《三朝北盟會編》，引自方震華〈以車抗騎〉頁 21–22')}}}}
function leaveFP(){unteach();$('turn').hidden=true;look=null}
/* 畫 */
function bill(ch,x,y,z,s,o={}){const p=P3(x,y,z);if(p.z<(o.near||.9))return null;const fog=o.nofog?1:clamp(1.12-p.z/(o.fog||50),0,1);const a=(o.a===undefined?1:o.a)*fog;if(a<.02)return p;const z2=s*p.k;if(p.x<-z2||p.x>W+z2)return p;G(ch,p.x,p.y-z2*.5*(o.sy||1),z2*1.08,{...o,a});return p}
function poly(P,col){const c=Math.cos(F.yaw),s=Math.sin(F.yaw),Q=P.map(([x,y,z])=>{x-=F.cx;z-=F.cz;return[x*c-z*s,y,x*s+z*c]}),O=[];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],n=.12;if(a[2]>n)O.push(a);if((a[2]>n)!=(b[2]>n)){const t=(n-a[2])/(b[2]-a[2]);O.push(a.map((v,k)=>lerp(v,b[k],t)))}}if(O.length<3)return;g.fillStyle=col;g.beginPath();O.forEach(([X,y,Z])=>{const k=FL()/Z;g.lineTo(W/2+X*k,HZ()+F.bob+(EYE-y)*k)});g.closePath();g.fill()}
const DIR={F:0,R:Math.PI/2,B:Math.PI,L:-Math.PI/2};
const loc=(s,u,h,d)=>{const a=DIR[s];return[Math.sin(a)*d+Math.cos(a)*u,h,Math.cos(a)*d-Math.sin(a)*u]};
let BL=null;function blots(){BL=[0,1,2].map(k=>{const c=mk(160,260),x=c.getContext('2d');sd=31+k*9;x.fillStyle='#0f1315';x.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU,r=44+5*Math.sin(a*3+k)+3*Math.sin(a*5+k*2)+rr(-1,1.5);x.lineTo(80+Math.cos(a)*r,80+Math.sin(a)*r)}x.fill();for(let i=0;i<12;i++){x.beginPath();const a=rr(0,TAU),r=rr(56,76);x.arc(80+Math.cos(a)*r,80+Math.sin(a)*r,rr(1.5,5),0,TAU);x.fill()}for(let i=0;i<5;i++){const X=rr(48,112),l=rr(40,130),q=x.createLinearGradient(0,90,0,110+l);q.addColorStop(0,'#0f1315');q.addColorStop(1,'rgba(15,19,21,0)');x.fillStyle=q;x.fillRect(X,90,rr(3,7),l+20)}return c})}
function drawFP2(){const hz=HZ()+F.bob,go=F.gold,ink=go?'g':'b',away=F.run&&Math.abs(F.cz)>2.2;
 g.imageSmoothingEnabled=true;const T=go?TX.blue:TX.mist,sh=((-F.yaw/TAU*2400)%2400+2400)%2400;for(let i=-2;i<4;i++){const x=sh-2400+i*1200;if(x>W||x<-1200)continue;g.save();if(i&1){g.translate(x+1200,0);g.scale(-1,1)}else g.translate(x,0);g.drawImage(T,0,-20,1201,hz+60);g.restore()}
 const gr=g.createLinearGradient(0,hz,0,H);if(go){gr.addColorStop(0,'#2a4486');gr.addColorStop(1,'#0b1434')}else{gr.addColorStop(0,'#b9beba');gr.addColorStop(.35,'#8d9592');gr.addColorStop(1,'#5b6463')}g.fillStyle=gr;g.fillRect(-9,hz,W+18,H-hz+9);
 // 山
 for(const m of F.far){const d=wrapA(m.a-F.yaw);if(Math.abs(d)>1.2)continue;const k=FL()/(90*Math.cos(d)),s=m.s*k*1.5;G('山',W/2+Math.tan(d)*FL(),hz-s*.36+8,s,{st:go?'g':'y',lv:0,a:go?.24:.17+m.k*.07,sx:1.2})}
 if(!go){const h=g.createLinearGradient(0,hz-90,0,hz+70);h.addColorStop(0,'rgba(200,205,200,0)');h.addColorStop(.6,'rgba(200,205,200,.75)');h.addColorStop(1,'rgba(200,205,200,0)');g.fillStyle=h;g.fillRect(-9,hz-90,W+18,160)}
 if(go){g.strokeStyle='rgba(233,194,100,.35)';g.lineWidth=1.5;for(const r of[7,13,22,36]){g.beginPath();let pen=0;for(let i=0;i<=72;i++){const p=P3(Math.sin(i/72*TAU)*r,0,Math.cos(i/72*TAU)*r);if(p.z<.6){pen=0;continue}pen?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);pen=1}g.stroke()}}
 for(const o of F.g)if(!o.up)bill(o.ch,o.x,0,o.z,o.s,{st:ink,r:o.r,sy:.42,a:go?.5:.62,near:1.6,fog:40});
 // 立著的東西由遠到近
 const L=[];const add3=(z,f)=>L.push([z,f]);
 for(const o of F.g)if(o.up)add3(P3(o.x,0,o.z).z,()=>bill(o.ch,o.x,0,o.z,o.s,{st:'b',lv:1,a:.7,near:3,fog:46}));
 for(const f of F.foes){const p=P3(f.x,0,f.z);add3(p.z,()=>{const j=Math.abs(Math.sin(f.ph))*.35,away=f.st=='away'||f.st=='retreat';const pz=P3(f.x,0,f.z);if(pz.z>1){g.save();g.globalAlpha=clamp(1-pz.z/50,0,1)*.35;g.fillStyle=go?'#0a1230':'#20282a';g.beginPath();g.ellipse(pz.x,pz.y,f.s*pz.k*.5,f.s*pz.k*.09,0,0,TAU);g.fill();g.restore()}
   bill('騎',f.x,j,f.z,f.s,{st:go?'w':'b',lv:go?0:pz.z>26?2:1,fog:62,near:1.2,sk:(away?-1:1)*.13*Math.sin(f.ph*.5),r:Math.sin(f.ph)*.06});
   if(!away&&!go&&pz.z>1&&pz.z<30&&f.st=='go'){g.strokeStyle='rgba(20,26,28,.4)';g.lineWidth=2;for(let i=0;i<4;i++){const u=(f.ph*.7+i*1.7)%3,x=pz.x+(i-1.5)*pz.k*.6;g.globalAlpha=(1-u/3)*.6;g.beginPath();g.arc(x,pz.y-u*pz.k*.12,pz.k*(.08+u*.1),0,TAU);g.stroke()}g.globalAlpha=1}})}
 if(!go)for(const p of parts){if(p.ch!='人'||p===drag?.p)continue;if(p.slot)add3(P3(p.fx,0,p.fz).z,()=>{const m=v>.05;const q=bill('人',p.fx,m?Math.abs(Math.sin(t*6+p.ph))*.07:0,p.fz,1.3,{st:'b',lv:p.mor<.35?2:0,nofog:1,r:Math.sin(t*6+p.ph)*.07+(p.mor<.35?Math.sin(t*30)*.03:0)});if(q&&p.mor<.35){g.fillStyle='#b3261b';g.font='20px S9';g.textAlign='center';g.fillText('怕',q.x,q.y-q.k*1.4)}});
  else if(p.state=='run')add3(P3(p.rx,0,p.rz).z,()=>{const q=bill('人',p.rx,Math.abs(Math.sin(t*11+p.ph))*.2,p.rz,1.6,{st:'b',lv:1,a:p.will<0?.45:1,r:Math.sin(t*11)*.2,near:.8});if(q&&q.z>.8&&p.will>=0){p.sx=q.x;p.sy=q.y-q.k*.8;g.strokeStyle='#d5452f';g.lineWidth=3;g.setLineDash([6,6]);g.beginPath();g.arc(p.sx,p.sy,Math.max(30,q.k*.95),0,TAU);g.stroke();g.setLineDash([])}else p.sx=undefined})}
 for(const r of F.arr)add3(P3(r.x,r.y,r.z).z,()=>{const p=P3(r.x,r.y,r.z);if(p.z<.5)return;G('矢',p.x,p.y,Math.max(16,p.k*(r.mine?.62:.8)),{st:go?'g':r.mine?'r':'b',r:r.mine?0:Math.PI,sy:1.5})});
 for(const q of F.fr)add3(P3(q.x,q.y,q.z).z,()=>{const p=P3(q.x,q.y,q.z);if(p.z<.6)return;const s=q.s*p.k*1.25;g.save();g.translate(p.x,p.y);g.rotate(q.r);g.globalAlpha=clamp(q.life*1.6,0,1);g.drawImage(q.im,q.sx,q.sy,32,32,-s/2,-s/2,s,s);g.restore()});
 for(const o of F.rain)add3(P3(o.x,o.y,o.z).z,()=>bill('雨',o.x,o.y,o.z,.34,{st:'w',a:.55,near:2,fog:18}));
 if(go)for(let i=0;i<6;i++){const a=(i+.5)/6*TAU,x=Math.sin(a)*3.4,z=Math.cos(a)*3.4;add3(P3(x,0,z).z,()=>bill('車',x,0,z,2.15,{st:'g',near:.7,nofog:1,r:shake*Math.sin(t*40+i)*.02}))}
 if(away){const C=[['輪',-.9,0,1.1],['輪',.9,0,1.1],['箱',-1,1,1.05],['箱',0,1,1.05],['箱',1,1,1.05],['弩',-.5,2,1],['鼓',.5,2,1]];add3(P3(0,0,0).z,()=>C.forEach(([c,x,y,s])=>bill(c,x*1.7,y*1.7,0,s*1.8,{st:'b',lv:1,near:1.5,fog:90})))}
 L.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]());
 if(!go&&!away)cartIn();
 fxFP(away)}
function fxFP(away){const go=F.gold;
 // 雨絲
 if(!go&&V.rain&&(!SK||SK.rain)){const n=(at('R').length&&!away?40:95)*V.rain|0;g.strokeStyle='rgba(240,242,238,.5)';g.lineWidth=1.2;g.beginPath();for(let i=0;i<n;i++){const l=34+(i*37%50),x=((i*97.3+t*-70-F.yaw*500)%(W+80)+W*20+80)%(W+80)-20,y=((i*61.7+t*(800+i%7*70))%(H+80))-60;g.moveTo(x,y);g.lineTo(x-l*.13,y+l)}g.stroke()}
 if(F.robe||V.war&&tp>17){g.fillStyle=`rgba(8,11,14,${F.robe?.38:clamp((tp-17)/60,0,.3)})`;g.fillRect(-9,-9,W+18,H+18)}
 if(vol==1){g.fillStyle=`rgba(14,18,22,${clamp(tp/V.day,0,1)*.36})`;g.fillRect(-9,-9,W+18,H+18)}
 for(const b of F.blots){g.globalAlpha=clamp(b.life*.7,0,.88);const s=b.r/44;g.drawImage(BL[b.k%3],b.x-80*s,b.y-80*s,160*s,260*s)}g.globalAlpha=1;
 hud3()}
function drawFP(){if(!T3)return drawFP2();draw3();g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.restore();if(CLIP)return clipHud();
 // 疊在立體畫面上的記號
 if(!F.gold)for(const p of parts){if(p.ch!='人')continue;if(p.slot&&p.mor<.35){const q=P3(p.fx,2,p.fz);if(q.z>.8){g.fillStyle='#b3261b';g.font='22px S9';g.textAlign='center';g.fillText('怕',q.x,q.y)}}
  else if(p.state=='run'){const q=P3(p.rx,.9,p.rz);if(q.z>.8&&p.will>=0&&q.x>-40&&q.x<W+40){p.sx=q.x;p.sy=q.y;g.strokeStyle='#ff5a3c';g.lineWidth=3.5;g.setLineDash([7,6]);g.beginPath();g.arc(p.sx,p.sy,Math.max(30,q.k*1.05),0,TAU);g.stroke();g.setLineDash([])}else p.sx=undefined}}
 if(F.q.some(q=>q<=0)&&!F.robe&&!F.run&&F.in<=0)for(const f of F.foes){if(f.st=='away')continue;const p=P3(f.x,f.s*.52,f.z);if(p.z<2||p.z>36||p.x<0||p.x>W)continue;const r=clamp(p.k*f.s*.46,15,130),c=r*.3;g.strokeStyle=F.gold?'rgba(255,236,170,.95)':'rgba(255,90,60,.95)';g.lineWidth=clamp(r*.045,1.6,3.2);g.beginPath();for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){g.moveTo(p.x+a*r,p.y+b*r-b*c);g.lineTo(p.x+a*r,p.y+b*r);g.lineTo(p.x+a*r-a*c,p.y+b*r)}g.stroke()}
 fxFP(false)}

function cartIn(){const wob=shake*rnd(-.02,.02),D0=1.45;
 for(const s of[-1,1])bill('輪',s*1.75,0,.1,1.25,{st:'b',nofog:1,near:.7,r:wheelA*s});
 const sp=(k,side)=>at(k).filter(p=>p.ch=='槍').forEach((p,i)=>{const u=i?.55:-.55,A=P3(...loc(side,u,1.05,1.2)),B=P3(...loc(side,u*.8,1.5,4.4));if(A.z<.3||B.z<.3)return;const dx=B.x-A.x,dy=B.y-A.y,l=Math.hypot(dx,dy),r=Math.atan2(dy,dx)+Math.PI/2;g.strokeStyle='#14191b';g.lineCap='round';g.lineWidth=clamp(A.k*.035,3,16);g.beginPath();g.moveTo(A.x,A.y);g.lineTo(B.x,B.y);g.stroke();g.save();g.translate(B.x,B.y);g.rotate(r);g.fillStyle='#14191b';const z=clamp(B.k*.09,6,24);g.beginPath();g.moveTo(-z*.6,4);g.lineTo(0,-z*2.2);g.lineTo(z*.6,4);g.fill();g.restore();G('槍',lerp(A.x,B.x,.62),lerp(A.y,B.y,.62),clamp(B.k*.5,44,110),{st:'b',lv:p.hp<2?2:0,r,sy:1.7})});
 sp('F','F');sp('A','B');
 for(const s of['B','L','R','F']){const w=F.side[s],q=(u,h)=>loc(s,u,h+wob,D0);
  if(w){const lv=clamp((w.wet*3|0)+(4-w.hp),0,4);poly([q(-1.42,.1),q(1.42,.1),q(1.42,1.22),q(-1.42,1.22)],'#20272a');poly([q(-1.46,1.16),q(1.46,1.16),q(1.46,1.27),q(-1.46,1.27)],'#0d1112');for(const u of[-.7,0,.7])poly([q(u-.012,.1),q(u+.012,.1),q(u+.012,1.18),q(u-.012,1.18)],'#0d1112');
   const c=P3(...q(0,.68)),a=Math.abs(Math.cos(F.yaw-DIR[s]));if(c.z>.5)G('箱',c.x,c.y,c.k*.95,{st:'w',a:.5-lv*.09,sx:1.7*a});
   for(const k of F.stuck)if(k.s==s){const e=P3(...q(k.u,k.h+.15));if(e.z>.4)G('矢',e.x,e.y,e.k*.36,{st:'b',r:Math.PI+k.u*.4,sy:1.4})}}
  else poly([q(-1.42,.1),q(1.42,.1),q(1.42,.22),q(-1.42,.22)],'#14191b')}
 for(const[x,z]of[[-1.45,1.45],[1.45,1.45],[-1.45,-1.45],[1.45,-1.45]])poly([[x-.05,.1,z],[x+.05,.1,z],[x+.05,at('R').length?2.5:1.3,z],[x-.05,at('R').length?2.5:1.3,z]],'#0d1112');
 if(at('R').length){const p=at('R')[0];for(const s of['F','R','B','L']){const q=(u,h)=>loc(s,u,h,1.6);poly([q(-1.65,2.42),q(1.65,2.42),q(1.65,9),q(-1.65,9)],'#262d30');poly([q(-1.65,2.36),q(1.65,2.36),q(1.65,2.44),q(-1.65,2.44)],'#0d1112');const c=P3(...q(0,2.72)),a=Math.abs(Math.cos(F.yaw-DIR[s]));if(c.z>.5)G('氈',c.x,c.y,c.k*.42,{st:'w',a:.42-p.wet*.3,sx:1.9*a})}}}
function hud3(){// 羅盤
 const cx=W/2,cy=46,r=30;g.fillStyle='rgba(12,15,17,.55)';g.beginPath();g.arc(cx,cy,r+6,0,TAU);g.fill();g.fillStyle='rgba(240,236,220,.28)';g.beginPath();g.moveTo(cx,cy);const hv=Math.atan(W/2/FL());g.arc(cx,cy,r,-Math.PI/2-hv,-Math.PI/2+hv);g.fill();
 for(const f of F.foes){const d=Math.min(1,Math.hypot(f.x-F.cx,f.z-F.cz)/46),a=Math.atan2(f.x-F.cx,f.z-F.cz)-F.yaw-Math.PI/2;g.fillStyle='#ff6a4d';g.beginPath();g.arc(cx+Math.cos(a)*r*d,cy+Math.sin(a)*r*d,4,0,TAU);g.fill()}
 if(!F.gold){const c=Math.PI-F.yaw-Math.PI/2;g.fillStyle='#fff';for(const p of parts)if(p.ch=='人'&&(p.slot||p.state=='run')){const x=p.slot?p.fx:p.rx,z=p.slot?p.fz:p.rz,d=Math.min(1,Math.hypot(x,z)/34+.12),a=Math.atan2(x,z)-F.yaw-Math.PI/2;g.beginPath();g.arc(cx+Math.cos(a)*r*d,cy+Math.sin(a)*r*d,2.6,0,TAU);g.fill()}}
 // 視野外的威脅
 let l=0,q=0;for(const f of F.foes)if(f.st=='go'&&Math.hypot(f.x,f.z)<30){const d=wrapA(Math.atan2(f.x,f.z)-F.yaw);if(Math.abs(d)>hv)d>0?q++:l++}
 if(!F.robe)[[l,34,'◀'],[q,W-34,'▶']].forEach(([n,x,s])=>{if(!n)return;g.fillStyle=`rgba(179,38,27,${.7+.3*Math.sin(t*10)})`;g.beginPath();g.arc(x,H*.5,27,0,TAU);g.fill();g.fillStyle='#fff';g.font='26px S9';g.textAlign='center';g.textBaseline='middle';g.fillText('騎',x,H*.5+1)});
 const T=F.gold?num(stat.kill)+'騎':V.war?(stat.hold?num(stat.hold)+'息':''):num(li)+'里';if(T){g.fillStyle='rgba(12,15,17,.5)';g.fillRect(14,20,46,T.length*40+14);[...T].forEach((c,i)=>G(c,37,47+i*40,38,{st:'w'}))}
 if(!F.gold&&!F.robe){const n=crew().length,x0=W/2-86;g.fillStyle='rgba(12,15,17,.6)';g.fillRect(x0,88,172,V.war?32:46);g.fillStyle=n<2?'#ff8a6e':'#fff';g.font='19px S9';g.textAlign='center';g.textBaseline='middle';g.fillText(F.ox.length?`${num(n)}人、${num(F.ox.length)}牛拉車`:n?`${num(n)}人推車`:'沒有人推車',W/2,105);if(!V.war){g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x0+48,122,114,5);g.fillStyle='#e8b04a';g.fillRect(x0+48,122,114*clamp(1-tp/V.day,0,1),5);g.fillStyle='#fff';g.font='13px S9';g.fillText('天黑',x0+25,125)}}
 if(!coach)F.pops.forEach((p,i)=>{g.globalAlpha=clamp(p.life*2,0,1);g.font='25px S9';g.textAlign='center';g.textBaseline='middle';const w=g.measureText(p.s).width+32,y=H*.27+i*50;g.fillStyle=p.bad?'rgba(179,38,27,.94)':'rgba(239,228,200,.95)';g.fillRect(W/2-w/2,y-21,w,42);g.fillStyle=p.bad?'#fff':'#1c1712';g.fillText(p.s,W/2,y+1)});g.globalAlpha=1;
 texts.forEach(q=>{const n=[...q.s],per=W<720?11:12,cl=Math.ceil(n.length/per);const A=clamp((q.max-q.life)*2,0,1)*clamp(q.life*1.4,0,1);g.fillStyle=`rgba(12,15,17,${.55*A})`;g.fillRect(W-22-cl*48,20,cl*48+8,Math.min(n.length,per)*42+18);n.forEach((c,i)=>{const al=clamp((q.max-q.life)*8-i,0,1)*A;if(al>0)G(c,W-42-(i/per|0)*48,50+(i%per)*42,41,{st:F.gold?'g':'w',a:al})})});
 if(F.run)return;
 if(F.robe){G('袍',W/2,H-250,190,{st:'r',a:drag?0:1,r:Math.sin(t*2)*.03});return}
 F.q.forEach((c,i)=>{const x=QX(i),y=QY(),ok=c<=0;g.fillStyle=ok?'rgba(239,228,200,.92)':'rgba(20,24,26,.6)';g.beginPath();g.arc(x,y,21,0,TAU);g.fill();if(!ok){g.strokeStyle='#e8b04a';g.lineWidth=4;g.beginPath();g.arc(x,y,19,-Math.PI/2,-Math.PI/2+TAU*(1-clamp(c/2.1,0,1)));g.stroke()}G('弩',x,y,28,{st:ok?'r':'w',a:ok?1:.5})});
 if(vol==2&&F.oxOK){const ok=oxOK();g.fillStyle=ok?'rgba(179,38,27,.92)':'rgba(120,110,95,.8)';g.beginPath();g.arc(DX(),DY(),38,0,TAU);g.fill();G('牛',DX(),DY()-1,50,{st:'w',a:ok?1:.5});g.fillStyle='rgba(12,15,17,.62)';g.fillRect(DX()-42,DY()+43,84,24);g.fillStyle='#fff';g.font='15px S9';g.textAlign='center';g.textBaseline='middle';g.fillText('賣衣租牛',DX(),DY()+55)}
 if(!F.gold&&at('B').some(p=>p.ch=='鼓')){const k=1+F.drumA*.25;g.fillStyle=F.drumCd>0?'rgba(120,110,95,.8)':'rgba(179,38,27,.92)';g.beginPath();g.arc(DX(),DY(),38*k,0,TAU);g.fill();G('鼓',DX(),DY(),50*k,{st:'w',a:F.drumCd>0?.5:1});if(F.drumA>0){g.strokeStyle=`rgba(255,240,210,${F.drumA})`;g.lineWidth=4;g.beginPath();g.arc(DX(),DY(),40+(1-F.drumA)*90,0,TAU);g.stroke()}}}
const edge=()=>{const hv=Math.atan(W/2/FL()),D=f=>Math.hypot(f.x,f.z);let l=null,r=null;for(const f of F.foes)if(f.st=='go'&&D(f)<30){const d=wrapA(Math.atan2(f.x,f.z)-F.yaw);if(Math.abs(d)>hv){if(d>0){if(!r||D(f)<D(r))r=f}else if(!l||D(f)<D(l))l=f}}return[l,r]};
function aim(x,y){let b=null,bd=1e9;for(const f of F.foes){const p=P3(f.x,f.s*.5,f.z);if(p.z<1.5||p.z>70||p.x<-10||p.x>W+10)continue;const d=Math.hypot(p.x-x,p.y-y)-p.k*f.s*.4+(f.st=='go'?0:f.st=='away'?90:40);if(d<bd){bd=d;b=f}}return b}
function tap(x,y){const m=parts.find(p=>p.state=='run'&&p.will>=0&&p.sx!==undefined&&Math.hypot(x-p.sx,y-p.sy)<66);if(m){rejoin(m);pop('叫回來了');return}
 if(!F.q.length)return;const i=F.q.findIndex(q=>q<=0),f=aim(x,y);if(!f){if(F.foes.some(f=>f.st=='go')&&!(F.np>0)){F.np=3.5;pop('畫面裡沒有騎兵，左右滑動找一找',1)}return}
 if(i<0){hit(900,.04,.1);return}shoot(i,x,y,f)}
function fpDown(x,y){if(F.run)return false;
 if(F.robe){if(Math.hypot(x-W/2,y-H+250)<130){drag={p:{ch:'袍',x,y,r:0,wet:0,size:150},robe:1};return true}look={x,yaw:F.yaw};return true}
 if(!F.gold&&Math.hypot(x-DX(),y-DY())<52){vol==2?rentOx():drum();return false}
 if(Math.abs(y-H*.5)<46&&(x<76||x>W-76)){const[l,r]=edge(),f=x<76?l:r;if(f){F.turn=Math.atan2(f.x,f.z);hit(700,.05,.15);return false}}
 look={x,x0:x,y0:y,yaw:F.yaw,m:0};F.turn=undefined;return true}
function fpMove(x,y){if(drag){drag.p.x=x;drag.p.y=y-20;return}if(look){F.yaw=look.yaw-(x-look.x)/FL()*1.5;look.m=Math.max(look.m||0,Math.abs(x-look.x))}}
function fpUp(){const d=drag;drag=null;if(d){if(d.robe){F.run=tp;say('中夜奔走得脫',7);hint('');$('turn').hidden=true;hit(600,.4,.3)}}
 else if(look&&look.x0!==undefined&&look.m<10)tap(look.x0,look.y0);
 look=null}
