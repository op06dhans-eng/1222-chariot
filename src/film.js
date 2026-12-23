/* ---------- 開場說明動畫：畫面只由時間 T 決定，所以可以任意拉時間軸 ---------- */
let FILM=null;
const CAPS=[
[0,'虜多騎，吾多步','','敵人多是騎兵，我們多是步兵。'],
[4.6,'虜以萬騎蹂吾陳','','在平地上，騎兵一衝，\n步兵的隊伍就散了。'],
[10,'唯車可以當之','車','宋神宗認為：\n只有車，擋得住騎兵。'],
[15.5,'','','一輛戰車，要做到三件事。'],
[21,'以民車之箱，增為重箱','箱','把車箱加高加大，\n變成一面會走的牆。'],
[26.4,'上置七槍，以為前後二拒','槍','前後裝上七支槍，\n擋住衝過來的騎兵。'],
[32.4,'悉覆以氈，以備矢石火箭','氈','車外蓋上毛氈，\n擋箭、擋石頭、擋火。'],
[38,'箱置牀子弩一','弩','車上架弩，\n躲在車裡射騎兵。'],
[43.6,'一人擊金鼓，以為一車進止','鼓','一個人敲鼓，指揮全車\n什麼時候走、什麼時候停。'],
[48.8,'前挽後推十四人','人','車不會自己走，\n前面拉、後面推，要十四個人。'],
[55,'凡一車二十五人','','一車二十五人，\n真正拿兵器作戰的只有十人。'],
[61,'少蒙雨雪，則跬步不進','','大車本來就慢，\n下一點雨就走不動了。'],
[67,'','','裝得越多，擋得越牢，\n車也越重，越推不動。'],
[73.6,'以武剛車自環為營','車','一輛擋一面。很多輛圍起來，\n就是一座營。'],
[79.6,'','','現在，換你來拼一輛車。']],FL_END=84;
const FEV=[[5.9,()=>hit(160,.5,.5)],[11.6,()=>hit(120,.6,.5)],[16.4,()=>bell(330,.8,.12)],[17.6,()=>bell(392,.8,.12)],[18.8,()=>bell(494,.9,.12)],...[22.4,22.7,23,27.7,27.9,28.1,28.3,33.7,39.3,39.6,44.9,50.2].map(a=>[a,()=>hit(190,.12,.35)]),[30,()=>hit(700,.25,.4)],[35.4,()=>hit(900,.1,.4)],[35.8,()=>hit(900,.1,.4)],[40.7,()=>hit(1500,.12,.3,'bandpass')],[41.3,()=>hit(500,.35,.4)],...[45.8,46.6,47.4].map(a=>[a,()=>hit(85,.5,.9)]),[62.6,()=>hit(140,.5,.3)],[74.8,()=>bell(262,1.6,.14)],[80,()=>bell(196,2,.16)]];
const eo=q=>1-Math.pow(1-clamp(q,0,1),3),seg=(T,a,b)=>clamp((T-a)/(b-a),0,1);
function film(k,done){unteach();if(k)seen.add('film2');FILM={k,T:0,play:true,done,end:k?END2:FL_END,ev:k?EV2:FEV};document.body.classList.add('film');$('film').hidden=false;$('fpl').textContent='暫停';$('fr').value=0}
function endFilm(){if(!FILM)return;const d=FILM.done;FILM=null;document.body.classList.remove('film');$('film').hidden=true;if(rainG)rainG.gain.value=0;d&&d()}
function upFilm(dt){if(!FILM.play)return;const a=FILM.T,b=FILM.T=Math.min(FILM.end,a+dt);for(const[e,f]of FILM.ev)if(e>a&&e<=b)f();if(rainG&&!mute&&!FILM.k)rainG.gain.value=.05*seg(b,61,62.5)*(1-seg(b,72.6,73.6));$('fr').value=b/FILM.end*1000;if(b>=FILM.end)endFilm()}
// 車上每個字：[字, x, y, 大小, 旋轉, 飛入時間]
const CAR=[['箱',-60,-112,60,0,22.4],['箱',0,-112,60,0,22.7],['箱',60,-112,60,0,23],
 ...[-238,-207,-176,-145].map((y,i)=>['槍',-146,y,34,-1.62,27.7+i*.2]),...[-228,-192,-156].map((y,i)=>['槍',146,y,34,1.62,28+i*.2]),
 ['氈',0,-228,60,0,33.7],['弩',-60,-172,60,0,39.3],['弩',60,-172,60,0,39.6],['鼓',0,-172,60,0,44.9]];
const MEN=[];for(let i=0;i<14;i++){const f=i<7,k=i%7,r=k<4?0:1,c=r?k-4+.5:k;MEN.push([(f?-1:1)*(222+c*42),-22-r*30,50.2+k*.12,r])}
MEN.sort((a,b)=>b[3]-a[3]);
function drawFilm(){const T=FILM.T,gy=H*.635,cx=W/2,fade=(a,b)=>seg(T,a,a+.7)*(1-seg(T,b-.7,b));
 g.setTransform(S*D,0,0,S*D,0,0);g.globalAlpha=1;g.drawImage(TX.cream,-2,-2,W+4,H+4);
 const wet=seg(T,61,62.2)*(1-seg(T,72.8,73.6)),blue=seg(T,73.2,74.2);
 if(wet>0){g.globalAlpha=wet;g.drawImage(TX.mist,-2,-2,W+4,H+4);hills.forEach((h,k)=>g.drawImage(h,-60,gy-310+k*90,W+120,360));g.globalAlpha=1}
 if(blue>0){g.globalAlpha=blue;g.drawImage(TX.blue,-2,-2,W+4,H+4);g.globalAlpha=1}
 const lite=blue>.5,ink=lite?'#f0d38a':'#1a1510',st=wet>.5?'b':'p';
 if(blue<1){g.globalAlpha=1-blue;g.fillStyle='#1c1712';g.fillRect(0,gy+2,W,3);g.fillRect(0,gy+10,W,1.2);g.globalAlpha=1}
 const horse=(x,y,s,d,o={})=>{const a=Math.sin(T*9+(o.p||0));G('騎',x,y-Math.abs(a)*(o.still?0:10),s,{st:o.st||st,sk:-d*(.16+.07*a),r:a*.05*d,a:o.a===undefined?1:o.a})};
 const shards=(x,y,s,u)=>{if(u<=0||u>=1)return;const im=spr('騎',st);for(let i=0;i<16;i++){const a=i%4,b=i>>2,vx=(a-1.5)*90+Math.sin(i*7.3)*60,vy=-120-Math.abs(Math.sin(i*3.1))*170,z=s/128*32;g.save();g.translate(x+(a-1.5)*z+vx*u,y+(b-1.5)*z+vy*u+420*u*u);g.rotate(Math.sin(i*5)*4*u);g.globalAlpha=1-u;g.drawImage(im,24+a*32,24+b*32,32,32,-z/2,-z/2,z,z);g.restore()}};
 // 一、騎兵衝散步兵
 if(T<15.6){const k=T<10?1:0,sc=Math.min(1,W/540);
  const men=[];for(let i=0;i<9;i++)men.push([cx+50+(i%3)*56+(i/3|0)*14,gy-28-(i/3|0)*34,i]);
  if(k){men.sort((a,b)=>a[1]-b[1]).forEach(([x,y,i])=>{const h=clamp(T-5.9-(i%3)*.16,0,9),a=eo(T*1.4-i*.12);const dx=h*(70+Math.sin(i*4)*60+i*8),dy=-Math.max(0,150*h-230*h*h)*(.6+.4*Math.sin(i*2));G('人',x+dx,y+dy,52,{st,a:a*(1-seg(T,8.9,9.9)),r:h?Math.sin(i*3)*Math.min(1.5,h*3):0})});
   for(let i=0;i<3;i++){const wait=cx-250+i*66+eo(T/1.4)*20-20,x=T<5?wait:wait+(T-5)*(T-5)*190+(T-5)*40;if(x<W+90)horse(x,gy-52-(i%2)*26,100,1,{p:i,a:seg(T,.3+i*.2,1+i*.2)})}}
  else{// 二、車擋在中間
   const a=seg(T,10,10.6),f=1-seg(T,15,15.6),y=lerp(gy-420,gy-96,Math.pow(seg(T,10.9,11.6),2)),sh=T>11.6&&T<11.9?Math.sin(T*90)*4:0;
   men.forEach(([x,yy,i])=>{if(i%3<2||W>720)G('人',x+90,yy,52,{st,a:a*f})});G('車',cx+20+sh,y,220,{st,a:a*f});
   for(let i=0;i<3;i++){const q=T-11.9-i*.35,x=q<0?cx-290+i*30+(T-10)*30*(i+1)/3:q<.5?lerp(cx-200,cx-118,q*2):cx-118-Math.min(1.8,q-.5)*(120+i*20);horse(x,gy-52-(i%2)*26,96,q>.5?-1:1,{p:i,a:a*f})}}}
 // 三件事
 const N=['擋得住','打得到','推得動'],on=T<38?0:T<48.8?1:T<55?2:T<61?2:T<67?2:T<73.6?3:9;
 if(T>=15.5&&T<21)N.forEach((s,i)=>{const q=seg(T,16.4+i*1.2,16.7+i*1.2),f=1-seg(T,20.4,21);if(q<=0)return;const z=lerp(1.7,1,eo(q)),x=cx,y=gy-300+i*116;g.save();g.translate(x,y);g.scale(z,z);g.globalAlpha=q*f;g.fillStyle='#b3261b';g.fillRect(-112,-44,224,88);g.fillStyle='#fbf3e2';g.font='54px S9';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,3);g.restore()});
 if(T>=21&&T<73.4){const a=fade(21,73.4);N.forEach((s,i)=>{const act=i==on||on==3,x=cx+(i-1)*158;g.globalAlpha=a*(act?1:.4);g.fillStyle=act?'#b3261b':'#6d6250';g.fillRect(x-70,34,140,50);g.fillStyle='#fbf3e2';g.font='32px S9';g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,61)});g.globalAlpha=1}
 // 引文
 const ci=CAPS.reduce((a,c,i)=>T>=c[0]?i:a,0),C=CAPS[ci],ce=CAPS[ci+1]?CAPS[ci+1][0]:FL_END+9,ca=seg(T,C[0],C[0]+.5)*(1-seg(T,ce-.35,ce));
 const q=[...C[1]],qz=Math.min(37,(W-36)/Math.max(1,q.length)),qy=T<21||T>73.5?74:140,qx=i=>cx+(i-(q.length-1)/2)*qz;
 g.font=`${qz*.94}px S9`;g.textAlign='center';g.textBaseline='middle';q.forEach((c,i)=>{const hot=c==C[2];g.globalAlpha=ca;g.fillStyle=lite?'#f0d38a':hot?'#b3261b':wet>.3?'#0f1315':'#3a3125';g.fillText(c,qx(i),qy);if(hot){g.strokeStyle=lite?'#f0d38a':'#b3261b';g.lineWidth=2.4;g.beginPath();g.arc(qx(i),qy-1,qz*.62,0,TAU);g.stroke()}});g.globalAlpha=1;
 const from=ch=>{const i=q.indexOf(ch);return i<0?[cx,qy]:[qx(i),qy]};
 // 車
 if(T>=20.4&&T<73.8){const A=seg(T,20.4,21.2)*(1-seg(T,73,73.7)),lim=Math.min(1,W/560),big=Math.min(1.15,W/540),Z=lerp(big,Math.min(.95,W/2/440),eo(seg(T,48.8,50))),mv=T<51.6?0:T<55?(T-51.6)*42:T<61.4?143+(T-55)*30:335+Math.min(1,Math.max(0,T-61.4))*14,go=T>51.6&&T<61.6,strain=T>=61.6&&T<67;
  const roll=mv/39,bob=go?Math.sin(T*9)*2:strain?Math.sin(T*26)*1.2:0,down=strain||T>=67?Math.min(1,(T-61.6)/2)*9:0;
  g.save();g.globalAlpha=A;g.translate(cx,gy);g.scale(Z,Z);
  // 地面往後退
  if(T>48.8)for(let i=0;i<9;i++){const x=((i*173+mv*1.0)%1560)-780;G('草',x,-6,26,{st,a:A*.35})}
  const P=(ch,x,y,s,r,a0,o={})=>{const u=seg(T,a0-.75,a0);if(u<=0)return;const e=u*u*(3-2*u),[fx,fy]=from(ch),X=(fx-cx)/Z,Y=(fy-gy)/Z;G(ch,lerp(X,x,e),lerp(Y,y+bob+down,e)-Math.sin(e*Math.PI)*36,lerp(37/Z,s,e),{st:u<1?'r':st,r:r*e,a:A,sx:lerp(1,o.sx||1,e),sy:lerp(1,o.sy||1,e)})};
  for(const x of[-55,55]){g.globalAlpha=A;g.lineWidth=5;g.strokeStyle='#1a1510';g.beginPath();g.arc(x,-42+down,39,0,TAU);g.stroke();G('輪',x,-42+down,56,{st,r:-roll,a:A})}
  const foe=(a,b,s0,yy,fn)=>{if(T>a&&T<b)fn(T-a)};
  // 箱：騎兵撞牆
  if(T>24.1&&T<26.4){const u=T-24.1,x=u<.7?lerp(-350,-158,u/.7):-158-(u-.7)*130;horse(x,-60,100,u<.7?1:-1,{a:A*(1-seg(T,26,26.4))})}
  CAR.forEach(c=>P(c[0],c[1],c[2],c[3],c[4],c[5],c[0]=='槍'?{sy:2.1}:c[0]=='氈'?{sx:2,sy:.78}:{}));
  if(T>33.7){g.globalAlpha=A*.16;g.fillStyle='#1a1510';g.beginPath();g.moveTo(-108,-200+down);g.lineTo(-78,-254+down);g.lineTo(78,-254+down);g.lineTo(108,-200+down);g.fill();g.globalAlpha=A}
  // 槍：左右各一騎被擋
  if(T>29.2&&T<32.3){const u=T-29.2;[[-1,0],[1,.35]].forEach(([d,w])=>{const v=u-w;if(v<0)return;if(v<.8)horse(d*lerp(330,208,v/.8),-90,100,-d,{a:A*seg(v,0,.25)});else shards(d*208,-90,100,(v-.8)/1.3)})}
  // 氈：箭扎在車頂
  if(T>34.7&&T<43)for(let i=0;i<6;i++){const v=seg(T,34.7+i*.16,35.4+i*.16),x=-80+i*31,y=-250+Math.abs(i-2.5)*5;if(v>0)G('矢',lerp(x-190,x,v),lerp(y-230,y,v*v),32,{st,r:2.45,sy:1.4,a:A*(1-seg(T,37.6,38.4))})}
  // 弩：射騎兵
  if(T>40&&T<43.6){[[-1,40.7],[1,41.5]].forEach(([d,s])=>{const v=seg(T,s,s+.5),hx=d*(W/2/Z-60);if(T<s+.5)horse(lerp(d*(W/2/Z+60),hx,seg(T,40,s+.5)),-70,96,-d,{a:A});else shards(hx,-70,96,(T-s-.5)/1.2);if(v>0&&v<1)G('矢',lerp(d*70,hx,v),lerp(-172,-80,v),40,{st:'r',r:d*1.75,sy:1.5,a:A})})}
  // 鼓：一圈圈聲音
  if(T>45.8&&T<48.8)[45.8,46.6,47.4].forEach(s=>{const u=(T-s)/1.1;if(u>0&&u<1){g.globalAlpha=A*(1-u);g.strokeStyle='#b3261b';g.lineWidth=5;g.beginPath();g.arc(0,-172,36+u*130,0,TAU);g.stroke();g.globalAlpha=A}});
  // 人
  {const u=seg(T,50.6,51.4);if(u>0){g.globalAlpha=A*u;g.fillStyle='#a8483a';g.fillRect(-424,-92,30,90);g.strokeStyle='#1a1510';g.lineWidth=3;g.strokeRect(-424,-92,30,90);g.fillStyle='#fbf3e2';g.font='23px S9';g.textAlign='center';g.textBaseline='middle';g.fillText('擋',-409,-62);g.fillText('板',-409,-34);g.globalAlpha=A}}
  const count=T>55.6&&T<61;MEN.forEach(([x,y,a0,r],i)=>{const u=seg(T,a0-.75,a0);if(u<=0)return;const sl=strain?Math.sin(T*8+i)*.1-.3*Math.sign(1):go?-.12+Math.sin(T*7+i)*.12:0;const[fx,fy]=from('人'),e=u*u*(3-2*u);G('人',lerp((fx-cx)/Z,x,e),lerp((fy-gy)/Z,y+(go?-Math.abs(Math.sin(T*7+i))*6:0),e),lerp(37/Z,54,e),{st:u<1?'r':st,r:sl,a:A*(count?.38:1)})});
  g.restore();
  // 二十五人裡的十人
  if(T>55.4&&T<61){const f=fade(55.4,61),n=25,w=Math.min(34,(W-50)/13);for(let i=0;i<n;i++){const row=i<13?0:1,k=row?i-13:i,m=row?12:13,arm=i>=15,a=seg(T,55.6+i*.05,55.9+i*.05);G('人',cx+(k-(m-1)/2)*w,gy-(W<720?430:300)+row*42+(W<720?70:0),36,{st:arm&&T>57.4?'r':st,a:f*a*(arm||T<57.4?1:.33)})}}
 }
 // 雨
 if(wet>0){g.strokeStyle=`rgba(238,240,236,${.6*wet})`;g.lineWidth=1.1;g.beginPath();for(let i=0;i<90;i++){const l=30+(i*37%40),x=((i*97.3+T*-60)%(W+80)+W+80)%(W+80)-20,y=((i*61.7+T*(620+i%7*60))%(H+80))-60;g.moveTo(x,y);g.lineTo(x-l*.16,y+l)}g.stroke()}
 // 取捨：天平
 if(T>67&&T<73.2){const f=fade(67,73.2),u=eo(seg(T,68.2,71)),a=lerp(0,-.24,u),by=gy-(W<720?395:330)+(W<720?20:10),L=Math.min(190,W*.34);g.save();g.globalAlpha=f;g.strokeStyle='#1a1510';g.lineWidth=5;g.beginPath();g.moveTo(cx,by);g.lineTo(cx,by+58);g.stroke();g.beginPath();g.moveTo(cx-Math.cos(a)*L,by-Math.sin(a)*L);g.lineTo(cx+Math.cos(a)*L,by+Math.sin(a)*L);g.stroke();[['擋得住',-1],['推得動',1]].forEach(([s,d])=>{const x=cx+d*Math.cos(a)*L,y=by+d*Math.sin(a)*L+30;g.fillStyle=d<0?'#b3261b':'#1a1510';g.fillRect(x-60,y-24,120,48);g.fillStyle='#fbf3e2';g.font='29px S9';g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y+2)});g.restore()}
 // 圍成營
 if(T>73.6){const f=seg(T,73.8,74.6)*(1-seg(T,79.3,79.9)),r=W<720?146:112,y0=gy-(W<720?200:176);if(f>0){for(let i=0;i<6;i++){const a=i/6*TAU-Math.PI/2,e=eo(seg(T,74+i*.18,74.9+i*.18));G('車',cx+Math.cos(a)*lerp(r*2.4,r,e),y0+Math.sin(a)*lerp(r*2.4,r,e),78,{st:'g',a:f*e})}[[0,-26],[-28,22],[28,22]].forEach(([x,y])=>G('士',cx+x,y0+y,42,{st:'g',a:f}));for(let i=0;i<4;i++){const a=T*.55+i/4*TAU,R=r*1.62;horse(cx+Math.cos(a)*R,y0+Math.sin(a)*R*.92,58,-Math.sign(Math.sin(a))||1,{st:'w',p:i,a:f*.85*seg(T,75.6,76.4)})}}
  const k=seg(T,80,80.8);if(k>0){G('墨',cx-84,gy-230,190,{st:'g',a:k});G('兵',cx+84,gy-230,190,{st:'g',a:k});g.globalAlpha=k*.85;g.fillStyle='#cdb680';g.font='17px S6';g.textAlign='center';g.fillText('原文見方震華〈以車抗騎〉頁 5–6、13–16',cx,gy-90);g.globalAlpha=1}}
 // 白話字幕
 const L=C[3].split('\n'),z=Math.min(33,(W-30)/Math.max(...L.map(s=>s.length))),yc=(gy+30+H-96)/2;g.globalAlpha=ca;if(wet>.3){g.fillStyle='rgba(18,20,22,.78)';const w=Math.max(...L.map(s=>s.length))*z+40;g.fillRect(cx-w/2,yc-L.length*z*.78-8,w,L.length*z*1.56+16)}g.fillStyle=lite?'#ffe7a6':wet>.3?'#fff':ink;g.font=`${z}px S9`;g.textAlign='center';g.textBaseline='middle';L.forEach((s,i)=>g.fillText(s,cx,yc+(i-(L.length-1)/2)*z*1.45));g.globalAlpha=1}
$('fpl').onclick=()=>{if(CLIP&&CLIPS[CLIP.i].long){CLIP.pause=!CLIP.pause;$('fpl').textContent=CLIP.pause?'播放':'暫停';return}if(!FILM)return;FILM.play=!FILM.play;$('fpl').textContent=FILM.play?'暫停':'播放';if(!FILM.play&&rainG)rainG.gain.value=0};
$('fr').oninput=()=>{if(FILM)FILM.T=Math.min(FILM.end-.05,$('fr').value/1000*FILM.end)};
$('fsk').onclick=()=>{if(CLIP)return endClip();endFilm()};
