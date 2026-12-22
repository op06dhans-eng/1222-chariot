/* ---------- 畫風：同一個立體場景，換七種畫法（遠山、日月、雲、樹、地面、紙絹質感都依畫風重畫） ---------- */
const hx=c=>[c>>16&255,c>>8&255,c&255],xh=a=>(clamp(Math.round(a[0]),0,255)<<16)|(clamp(Math.round(a[1]),0,255)<<8)|clamp(Math.round(a[2]),0,255),mixC=(a,b,k)=>{a=hx(a);b=hx(b);return xh(a.map((v,i)=>v+(b[i]-v)*k))},lumC=c=>{c=hx(c);return .3*c[0]+.59*c[1]+.11*c[2]},satC=(c,k)=>{const l=lumC(c);return xh(hx(c).map(v=>l+(v-l)*k))},mulC=(c,k)=>xh(hx(c).map(v=>v*k)),ca=(c,a=1)=>`rgba(${hx(c).join()},${a})`;
const NAT={wood:0x9a7650,woodD:0x6a4c33,plank:0xb08a5e,felt:0x8f8a78,cover:0xa89674,iron:0x5c676c,armor:0x7e8b90,steel:0xd9dde0,red:0xb5301f,hemp:[0xcfc5a6,0xb5a37c,0x8fa0a6,0xc2ae88],hempD:0x6f7468,wrap:0xe6dfc8,scarf:0x2b2f33,skin:0xd2a983,armorR:0x8f3324,bowc:0x5e4127,rock:0x80878a,tree:0x4a3b2c,leaf:0x4b6650,
 horse:[0x5a4031,0x8a6444,0x2e2927,0xa98b68,0xc9c1b4],robe:[0x4f6584,0x8f6a45,0x4d6b58,0x7d4f66],mane:0x1e1b1a,fur:0x5d4733,hoof:0x1a1a1a,harm:0x717d82,hscale:0x7b878c,hwoodD:0x5a4330,hwood:0x7a5d42,hiron:0xa58e58,trim:0xc9a24a,strap:0x5a2a1e,sad:0x8a5a2a,farmor:0x3c4150,fharm:0x434856,fhscale:0x393e4b,firon:0x2b2e36,ftrim:0xc8bfa6,mask:0xd9cfb4};
const GW=['wood','woodD','plank','bowc','hwood','hwoodD','tree','cover'],GI=['iron','armor','harm','hscale','steel','rock'],GD=['scarf','mane','hoof'],DNP=[0xc59a6e,0x8a3b2a,0x3f8c84,0x2c5560,0xe6dcc6,0x3a2a22,0x73904f,0xb9683a,0x9db0a0];
const nearC=(c,P)=>{const a=hx(c);let b=P[0],m=1e9;for(const p of P){const q=hx(p),d=(a[0]-q[0])**2+(a[1]-q[1])**2+(a[2]-q[2])**2;if(d<m){m=d;b=p}}return b};
const QOV={mask:0xe6dcbc,trim:0xe2bf62,strap:0x7a2a1c,sad:0x9a6a2a,farmor:0x343b55,fharm:0x3b425c,fhscale:0x30374f,firon:0x242a3c,ftrim:0xd8cdaa,armor:0x3f9a8c,harm:0x2f6f9a,hscale:0x357fa0,iron:0x3d7f8c,steel:0xe6ead8,leaf:0x2f8a62,rock:0x4a9488,felt:0x6f9a86,cover:0xc9a86a,wood:0xb98a52,woodD:0x8a5f38,plank:0xcfa56a,red:0xc23a22,armorR:0xb5482f,robe:[0x8a5a34,0x6f3a2e,0x5a5370,0x9a7a3a],hemp:[0xe6dcc0,0xd2b98a,0x9fc0b8,0xdcc8a0]};
const STY={
 wood:{name:'木刻版畫',ink:0x1b1613,paper:0xe9dcc0,shK:1,sA:[.85,0,.05,1],sB:[.37,.43,0,0],L:[-.55,1,-.25],sun:[.09,.16,-1],sunC:0xe9dcc0,rimC:0,px:1.25,pa:1,
  tf:(c,k)=>k=='red'?0xb3301e:k=='armorR'?0xc04a35:GD.includes(k)?0x241e1a:GW.includes(k)?mixC(0xe9dcc0,0xb98a45,k=='woodD'||k=='hwoodD'?.62:.4):GI.includes(k)?mixC(0xe9dcc0,0x5f7f8c,k=='steel'?.12:.42):mixC(0xe9dcc0,satC(c,.7),lumC(c)<70?.82:.34),
  fog:[0xe9dcc0,26,130],sky:[[0,0xe0d0ae],[.6,0xe7d9bb],[1,0xe9dcc0]],blob:[],mk:'cut',sunP:{col:0xb3301e,line:0x1b1613,r:58},cl:{k:'line',fill:0xe9dcc0,line:0x1b1613,lw:2.6},
  gnd:{base:0xe6d8ba,b1:0xd6c5a0,b2:0xf0e6cf,speck:0x1b1613,sa:.5,stroke:0x1b1613,road:0xdccba8,rut:0x1b1613},tuft:0x1b1613,sh:[0x1b1613,.24],dust:[0xcdbf9f,0x1b1613],tree:{trunk:0xe2d2b0,line:0x1b1613,wash:0xb9c0a0,washA:.55,needle:0x1b1613,leaf:[0xb3301e,0xc79a52]},
  ptex:'xuan',vig:[0x8a6a3a,.5],edge:[0xe9dcc0,0,1],flag:[0xb3301e,0xf1e7cf],pen:0x241e1a,horde:[0x1b1613,.62]},
 silk:{name:'絹本設色',ink:0x2a1e15,paper:0xcfb083,shK:.78,sA:[0,0,.16,.9],sB:[.3,.7,0,0],L:[-.5,1,-.35],sun:[.09,.16,-1],sunC:0xd9bf92,rimC:0,px:1,pa:.9,
  tf:(c,k)=>k=='red'?0xa83a26:mixC(0xcfb083,satC(c,.9),.8),
  fog:[0xcdb087,22,120],sky:[[0,0xb5966a],[.55,0xc9ac80],[1,0xd0b58a]],blob:[[0xe8d6ae,.22],[0xa2845a,.16]],mk:'wash',mc:[0x4f6672,0x7f8a70],sunP:{col:0xc2583a,a:.8,r:50},cl:{k:'wash',col:0xecdfbc},
  gnd:{base:0xbfa274,b1:0x93895e,b2:0xd6bd8e,speck:0x5a4a32,sa:.4,stroke:0x4f5a3c,road:0xcbb082,rut:0x6a553a},tuft:0x56603c,sh:[0x3a2a1a,.28],dust:[0xdcc79c,0x2a1e15],tree:{trunk:0x7a5c3c,line:0x2a1e15,wash:0x5f7350,washA:.8,needle:0x2c3a26,leaf:[0xa8522e,0xb98a3a]},
  ptex:'silk',vig:[0x5a3a18,.55],edge:[0xcfb083,0,0],flag:[0x8f2b1f,0xf1e7cf],pen:0x2a2622,horde:[0x3a2c20,.5]},
 qing:{name:'青綠山水',ink:0x2a2018,paper:0xdcc38a,shK:.74,sA:[0,0,.12,.95],sB:[.3,.7,0,0],L:[-.5,1,-.35],sun:[.09,.16,-1],sunC:0xe6d2a0,rimC:0,px:1,pa:.9,
  tf:(c,k,i)=>QOV[k]!==undefined?(i===undefined?QOV[k]:QOV[k][i]):satC(c,1.15),
  fog:[0xdcc692,26,135],sky:[[0,0xcaa862],[.55,0xdcc288],[1,0xe2cc98]],blob:[[0xf3e8c8,.26]],mk:'qing',sunP:{col:0xc8371f,ring:0xe2bf62,r:54},cl:{k:'line',fill:0xf4ecd6,line:0x2a2018,lw:2},
  gnd:{base:0xc2b06e,b1:0x7fa06a,b2:0xd9c388,speck:0x3f6f5a,sa:.4,stroke:0x3f6f4a,road:0xd4bb80,rut:0x7a6038},tuft:0x2f7a55,sh:[0x2a3a2a,.3],dust:[0xe6d6a6,0x2a2018],tree:{trunk:0x8a5f38,line:0x2a2018,wash:0x2f8a62,washA:.95,needle:0x1a4f3e,leaf:[0xc8371f,0xe2bf62]},
  ptex:'silk',vig:[0x6a4a18,.45],edge:[0xdcc38a,0,0],flag:[0xb5371f,0xf3dc9a],pen:0x2e2a40,horde:[0x2a3a4a,.5]},
 ink:{name:'水墨煙雨',ink:0x101416,paper:0xe6e4dc,shK:.68,sA:[0,0,.3,1],sB:[.28,.7,0,0],L:[-.5,1,-.35],sun:[.09,.16,-1],sunC:0xe6e6e0,rimC:0,px:1.1,pa:1,rain:1,
  tf:(c,k)=>{if(k=='red')return 0xa3301f;if(k=='armorR')return 0x8f4a3c;const l=lumC(c);return mixC(0xe9e8e1,xh([l*.97,l,l*1.02]),GW.includes(k)?.5:.74)},
  fog:[0xd7d9d4,12,88],sky:[[0,0x8a9395],[.5,0xb7bdbb],[1,0xd7d9d4]],blob:[[0x566064,.22],[0xeef0ec,.3]],mk:'wash',mc:[0x1e2628,0x4a5456],sunP:{col:0xf4f2ea,a:.6,r:44,halo:0xf4f2ea},cl:{k:'wash',col:0xf0f1ec},
  gnd:{base:0xa9afab,b1:0x6f797a,b2:0xd3d7d2,speck:0x2a3032,sa:.45,stroke:0x30383a,road:0xbabeb7,rut:0x4a5254},tuft:0x2f3a38,sh:[0x1c2224,.3],dust:[0xd4d6cc,0x141a1c],tree:{trunk:0x3a3f40,line:0x101416,wash:0x2f3a3a,washA:.5,needle:0x101416,leaf:[0x3a4244,0x6a7274]},
  ptex:'xuan',vig:[0x30383a,.5],edge:[0xe6e4dc,.9,0],flag:[0x9a2a1c,0xf1e7cf],pen:0x1c2022,horde:[0x1e2628,.42]},
 gold:{name:'紺紙金泥',ink:0xf2d27e,paper:0x0c1638,shK:.66,sA:[0,.35,.1,1],sB:[.3,.72,.35,0],L:[.45,1,-.3],sun:[.25,.2,-1],sunC:0x2a4488,rimC:0xf2d27e,px:1,pa:1,gold:1,
  fog:[0x1f3572,30,150],sky:[[0,0x070d2a],[.7,0x13245e],[1,0x1f3572]],blob:[[0x0a1236,.24],[0x3a5496,.2]],mk:'gold',sunP:{col:0xf3dc9a,halo:0xf3dc9a,r:50,az:14},cl:{k:'line',fill:0x15265e,line:0xe9c264,lw:2.2},stars:1,
  gnd:{base:0x1a2c68,b1:0x0c153e,b2:0x3f5aa6,speck:0xe9c264,sa:.55,stroke:0xc9a352,road:0x22367a,rut:0xc9a352},tuft:0xc9a352,sh:[0x060c26,.3],dust:[0x4a66b8,0xf3d583],tree:{trunk:0x14224f,line:0xe9c264,wash:0x16265c,washA:.96,needle:0xe9c264,leaf:[0xe9c264,0xfff1c4]},
  ptex:'fleck',vig:[0x04081c,.6],edge:[0x0c1638,0,0],flag:[0xe9c264,0x14244c],pen:0xdfe5f0,horde:[0xdfe5f0,.5]},
 dun:{name:'敦煌壁畫',ink:0x3a2219,paper:0xd8bf96,shK:.8,sA:[0,0,.22,1],sB:[.37,.45,0,0],L:[-.5,1,-.35],sun:[.09,.16,-1],sunC:0xdcc49c,rimC:0,px:1.35,pa:.9,
  tf:(c,k)=>k=='skin'?0xdcb48c:k=='red'?0x9c3a26:mixC(c,nearC(c,DNP),.72),
  fog:[0xd6bd94,24,125],sky:[[0,0xc6a474],[1,0xd8c098]],blob:[[0xe8dcc0,.2],[0xb08a5a,.15]],mk:'dun',sunP:{col:0xeee4cc,line:0x8a3b2a,r:50},cl:{k:'line',fill:0xe9e1cf,line:0x3f8c84,lw:2.6,fill2:0x9fc4b8},
  gnd:{base:0xc7a377,b1:0xa9805a,b2:0xdcc69c,speck:0x6a4a36,sa:.4,stroke:0x4f7a5a,road:0xd4b88e,rut:0x7a4a34},tuft:0x4f7f5f,sh:[0x4a2a1c,.3],dust:[0xe2cfa8,0x3a2219],tree:{trunk:0x8a4a32,line:0x3a2219,wash:0x3f8c74,washA:1,needle:0x1f4f48,leaf:[0x8a3b2a,0xe6dcc6]},
  ptex:'plaster',vig:[0x5a3a22,.5],edge:[0xd8bf96,0,0],flag:[0x8a3b2a,0xefe6d0],pen:0x2c5560,horde:[0x3a2219,.5]},
 qh:{name:'青花瓷',ink:0x1b3a8a,paper:0xf1f3f0,shK:.8,sA:[0,0,.18,1],sB:[.3,.7,0,0],L:[-.5,1,-.35],sun:[.09,.16,-1],sunC:0xf1f3f0,rimC:0,px:1.15,pa:1,
  tf:(c,k)=>k=='red'?0xa8412f:mixC(0xf3f5f3,0x1f4296,clamp((1-lumC(c)/255)*.9,.04,.85)),
  fog:[0xe9eef0,20,120],sky:[[0,0xdbe3ee],[1,0xeef2f2]],blob:[[0xbfcde6,.22]],mk:'wash',mc:[0x1f4296,0x5f7fc0],sunP:{col:0xf7f8f6,line:0x1b3a8a,r:52},cl:{k:'line',fill:0xf5f7f5,line:0x1b3a8a,lw:2.4,fill2:0xa9bde0},
  gnd:{base:0xe4e9ee,b1:0xa9bbdc,b2:0xf6f8f7,speck:0x1f4296,sa:.4,stroke:0x1f4296,road:0xeef1f1,rut:0x1f4296},tuft:0x1f4296,sh:[0x1b3a8a,.25],dust:[0xc9d6ea,0x1b3a8a],tree:{trunk:0xdfe6f0,line:0x1b3a8a,wash:0x5f7fc0,washA:.6,needle:0x1b3a8a,leaf:[0x1f4296,0x7f9ad0]},
  ptex:'grain',vig:[0x6f88bc,.5],edge:[0xf1f3f0,0,0],flag:[0x1f4296,0xf5f7f5],pen:0x1b3a8a,horde:[0x1b3a8a,.5]},
 cine:{name:'落日鐵騎',ink:0x1a1216,paper:0x1a1216,shK:.4,sA:[0,.95,.14,0],sB:[.34,.8,.25,.95],L:[-.3,.34,-1],sun:[.09,.15,-1],sunC:0xffd08a,rimC:0xffa860,px:1,pa:.7,long:1,
  tf:c=>mulC(satC(c,1.1),.92),inkF:f=>mulC(f,.5),shF:f=>mulC(mixC(f,0x3a3566,.5),.5),
  fog:[0xdc9462,16,140],sky:[[0,0x232a55],[.4,0x6f4668],[.72,0xd96e48],[.93,0xf7b06a],[1,0xf0a468]],blob:[[0x3a2f55,.3],[0xff9a5a,.22]],mk:'cine',sunP:{col:0xfff0c0,glow:0xff9a40,r:64},cl:{k:'wash',col:0xffb878,dark:0x4a3450},
  gnd:{base:0x6e4d3c,b1:0x3c2b27,b2:0xb07850,speck:0x2a1e1a,sa:.35,stroke:0x2f2a20,road:0x80593f,rut:0x2f211c},tuft:0x33291e,sh:[0x160c12,.5],dust:[0xf2b87e,0x1a1216],tree:{trunk:0x1e1620,line:0x1e1620,wash:0x241a28,washA:1,needle:0x17111c,leaf:[0x2a1a20,0x3a2026]},
  ptex:'grain',vig:[0x14060e,.8],edge:[0,0,0],flag:[0x7a1a14,0xf0c080],pen:0x1a1216,horde:[0x2a1a26,.75]}};
for(const k in STY)STY[k].id=k;
let SK=null;const styOf=go=>STY[window.__sty]||STY.qing;
/* 共用的小雜訊貼圖（顏料濃淡不勻用） */
function nzTex(){if(T3.nz)return T3.nz;const z=128,c=mk(z,z),x=c.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,z,z);sd=5;for(let i=0;i<150;i++){const X=rr(0,z),Y=rr(0,z),R=rr(8,34),v=i%2?255:0;for(const dx of[-z,0,z])for(const dy of[-z,0,z]){const q=x.createRadialGradient(X+dx,Y+dy,0,X+dx,Y+dy,R);q.addColorStop(0,`rgba(${v},${v},${v},.3)`);q.addColorStop(1,`rgba(${v},${v},${v},0)`);x.fillStyle=q;x.fillRect(X+dx-R,Y+dy-R,2*R,2*R)}}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return T3.nz=t}
/* 遠景長卷：寬 8192（一圈）、高 512，地平線在第 474 列；分左右兩張貼圖 */
const PW=8192,PH=512,HR=474,AZ=a=>PW/2+a/360*PW;
function pano(fn){return[0,1].map(i=>{const c=mk(PW/2,PH),x=c.getContext('2d');x.translate(-i*PW/2,0);x.lineCap='round';x.lineJoin='round';fn(x);return c})}
function ridge(seed,base,amp,pk=1){sd=seed;const fr=[2,3,5,9,17,31,57,113],am=[.28,.24,.2,.13,.08,.05,.03,.018],ph=fr.map(()=>rr(0,TAU));return X=>{const a=X/PW*TAU;let s=0;for(let i=0;i<8;i++)s+=am[i]*Math.sin(a*fr[i]+ph[i]);return base-amp*Math.pow(clamp(.5+s*.95,0,1.5),pk)}}
// 祥雲：一朵橫雲，上緣幾個雲頭，兩端收成捲鬚
function yun(x,cx,cy,w,fill,line,lw,fill2){const h=w*.15,B=[[.34,.62],[.1,.95],[-.16,.74],[-.38,.5]];x.save();x.translate(cx,cy);
 const body=()=>{x.beginPath();x.moveTo(-w*.72,h*.34);x.quadraticCurveTo(-w*.3,h*.62,0,h*.46);x.quadraticCurveTo(w*.3,h*.3,w*.52,h*.42);x.bezierCurveTo(w*.66,h*.46,w*.66,-h*.3,w*.5,-h*.14);for(const[bx,br]of B)x.arc(bx*w,-h*.1,br*h,0,Math.PI,true);x.quadraticCurveTo(-w*.6,h*.05,-w*.72,h*.34);x.closePath()};
 body();x.fillStyle=ca(fill,1);x.fill();if(fill2!==undefined){x.save();body();x.clip();const g=x.createLinearGradient(0,-h,0,h*.6);g.addColorStop(0,ca(fill2,0));g.addColorStop(1,ca(fill2,.9));x.fillStyle=g;x.fillRect(-w,-h*1.2,2*w,h*2)}if(fill2!==undefined)x.restore();
 x.strokeStyle=ca(line,1);x.lineWidth=lw;body();x.stroke();x.lineWidth=lw*.7;
 for(const[bx,br]of B){x.beginPath();x.arc(bx*w+br*h*.12,-h*.06,br*h*.58,Math.PI*1.05,Math.PI*.15,false);x.stroke();x.beginPath();x.arc(bx*w+br*h*.2,-h*.02,br*h*.26,Math.PI*1.2,Math.PI*.5,false);x.stroke()}
 x.beginPath();x.moveTo(-w*.86,h*.62);x.quadraticCurveTo(-w*.4,h*.86,w*.05,h*.72);x.moveTo(-w*.3,h*1.02);x.quadraticCurveTo(w*.1,h*1.1,w*.42,h*.86);x.stroke();x.restore()}
function mist(x,cx,cy,w,h,col,a){for(let i=0;i<9;i++){const X=cx+rr(-.5,.5)*w,Y=cy+rr(-.5,.5)*h,R=rr(.25,.5)*w;x.save();x.translate(X,Y);x.scale(1,h/w*1.6);const q=x.createRadialGradient(0,0,0,0,0,R);q.addColorStop(0,ca(col,a));q.addColorStop(1,ca(col,0));x.fillStyle=q;x.fillRect(-R,-R,2*R,2*R);x.restore()}}
function geese(x,X0,Y0,col,k=1){x.strokeStyle=ca(col,.85);x.lineWidth=2*k;for(let i=-5;i<=6;i++){const X=X0+i*19*k+rr(-3,3),Y=Y0+Math.abs(i)*8*k+rr(-2,2),w=rr(7,10)*k;x.beginPath();x.moveTo(X-w,Y-w*.25);x.quadraticCurveTo(X-w*.45,Y-w*.75,X,Y);x.quadraticCurveTo(X+w*.5,Y-w*.8,X+w,Y-w*.2);x.stroke()}}
// 烽燧：土臺、女牆、望亭、一道狼煙
function beacon(x,X,Y,s,k=1){const f=s.id=='cine'?0x2b1f33:s.id=='gold'?0x15265e:s.id=='ink'?0x8a9092:s.id=='wood'?s.paper:mixC(s.fog[0],0x8a6a4a,.6),l=s.id=='gold'?0xe9c264:s.ink,lw=s.id=='cine'?0:1.8*k;x.save();x.translate(X,Y);x.scale(k,k);
 const sm=s.id=='gold'?0xe9c264:s.id=='cine'?0x3a2430:s.ink;x.strokeStyle=ca(sm,.5);x.lineWidth=2;for(let j=0;j<3;j++){x.beginPath();x.moveTo(-3+j*3,-66);x.bezierCurveTo(-18+j*8,-110,26+j*8,-140,40+j*14,-200-j*12);x.stroke()}x.fillStyle=ca(sm,s.id=='wood'?.0:.13);x.beginPath();x.moveTo(-4,-66);x.bezierCurveTo(-26,-120,10,-150,34,-215);x.lineTo(92,-232);x.bezierCurveTo(50,-150,30,-110,5,-66);x.fill();
 x.fillStyle=ca(f,1);x.strokeStyle=ca(l,1);x.lineWidth=lw/k;x.beginPath();x.moveTo(-20,6);x.lineTo(-14,-44);x.lineTo(14,-44);x.lineTo(20,6);x.closePath();x.fill();if(lw)x.stroke();
 x.beginPath();x.rect(-17,-50,34,7);x.fill();if(lw)x.stroke();for(let i=-2;i<=2;i++){x.beginPath();x.rect(i*7.4-2.6,-55,5.2,5);x.fill();if(lw)x.stroke()}
 x.beginPath();x.rect(-7,-64,14,10);x.fill();if(lw)x.stroke();x.beginPath();x.moveTo(-14,-63);x.quadraticCurveTo(-6,-66,0,-73);x.quadraticCurveTo(6,-66,14,-63);x.quadraticCurveTo(0,-66,-14,-63);x.fill();if(lw)x.stroke();
 if(lw){x.lineWidth=1/k;for(const y of[-10,-22,-34]){x.beginPath();x.moveTo(-18-y*.12,y);x.lineTo(18+y*.12,y);x.stroke()}}x.restore()}
// 關城：一段城牆、女牆、城樓（重檐）
function fort(x,X,Y,s){const f=s.id=='cine'?0x2b1f33:s.id=='gold'?0x15265e:s.id=='ink'?0x8a9092:s.id=='wood'?s.paper:mixC(s.fog[0],0x8a6a4a,.6),l=s.id=='gold'?0xe9c264:s.ink,lw=s.id=='cine'?0:1.8;x.save();x.translate(X,Y);x.fillStyle=ca(f,1);x.strokeStyle=ca(l,1);x.lineWidth=lw;const st=()=>{x.fill();if(lw)x.stroke()};
 x.beginPath();x.rect(-260,-30,520,40);st();for(let i=-25;i<=25;i++){x.beginPath();x.rect(i*10-3.5,-37,7,7);st()}
 x.beginPath();x.moveTo(-46,10);x.lineTo(-40,-52);x.lineTo(40,-52);x.lineTo(46,10);x.closePath();st();x.beginPath();x.moveTo(-9,10);x.lineTo(-9,-12);x.arc(0,-12,9,Math.PI,0);x.lineTo(9,10);x.fillStyle=ca(l,lw?.85:.0);x.fill();x.fillStyle=ca(f,1);
 const roof=(y,w,h)=>{x.beginPath();x.moveTo(-w,y);x.quadraticCurveTo(-w*.55,y-h*.25,-w*.4,y-h);x.lineTo(w*.4,y-h);x.quadraticCurveTo(w*.55,y-h*.25,w,y);x.quadraticCurveTo(0,y-h*.22,-w,y);x.closePath();st()};
 x.beginPath();x.rect(-30,-70,60,18);st();roof(-68,48,14);x.beginPath();x.rect(-22,-94,44,14);st();roof(-92,38,16);for(const u of[-20,-7,7,20]){x.beginPath();x.moveTo(u,-70);x.lineTo(u,-53);if(lw)x.stroke()}
 x.restore()}
function ringTex(s){return pano(x=>{const fogc=s.fog[0],P=s.sunP,sx=AZ(P.az===undefined?5:P.az),sy=250;
 // 星
 if(s.stars){sd=3;x.fillStyle='#f3d583';for(let i=0;i<900;i++){x.globalAlpha=rr(.25,.95);x.beginPath();x.arc(rr(0,PW),rr(0,420)**1.0,rr(.6,2),0,TAU);x.fill()}x.globalAlpha=1}
 // 日／月
 if(P.glow!==undefined){for(const[R,a]of[[700,.55],[300,.8],[130,1]]){const q=x.createRadialGradient(sx,sy+60,0,sx,sy+60,R);q.addColorStop(0,ca(R<200?P.col:P.glow,a));q.addColorStop(1,ca(P.glow,0));x.fillStyle=q;x.fillRect(sx-R,sy+60-R,2*R,2*R)}x.fillStyle=ca(P.col,1);x.beginPath();x.arc(sx,sy+60,P.r,0,TAU);x.fill()}
 else{if(P.halo!==undefined){const R=P.r*3.4,q=x.createRadialGradient(sx,sy,P.r*.6,sx,sy,R);q.addColorStop(0,ca(P.halo,.4));q.addColorStop(1,ca(P.halo,0));x.fillStyle=q;x.fillRect(sx-R,sy-R,2*R,2*R)}
  x.fillStyle=ca(P.col,P.a||1);x.beginPath();x.arc(sx,sy,P.r,0,TAU);x.fill();if(P.line!==undefined){x.strokeStyle=ca(P.line,1);x.lineWidth=2.6;x.stroke()}if(P.ring!==undefined){x.strokeStyle=ca(P.ring,1);x.lineWidth=5;x.beginPath();x.arc(sx,sy,P.r+2,0,TAU);x.stroke()}
  if(s.id=='gold'){x.strokeStyle=ca(0xc9a352,.55);x.lineWidth=1.5;x.beginPath();x.arc(sx-12,sy+6,P.r*.5,2.2,4.6);x.stroke();x.beginPath();x.arc(sx+14,sy-12,P.r*.3,.3,2.6);x.stroke()}}
 // 山後的雲
 sd=31;const C=s.cl;if(C.k=='line'){for(let i=0;i<17;i++){const X=380+i*450+rr(-90,90),Y=rr(120,330),w=rr(190,330);if(Math.abs(X-sx)<P.r+w*.55&&Math.abs(Y-sy)<P.r*.9)continue;yun(x,X,Y,w,C.fill,C.line,C.lw,C.fill2)}yun(x,sx+P.r*1.25,sy+P.r*.62,250,C.fill,C.line,C.lw,C.fill2)}
 else{for(let i=0;i<26;i++){const X=rr(200,PW-200),Y=rr(150,380),w=rr(240,520);if(C.dark!==undefined)mist(x,X,Y-12,w,w*.09,C.dark,.34);mist(x,X,Y,w,w*.08,C.col,s.id=='cine'?.36:.3)}}
 // 山
 const LY=s.mk=='dun'?[]:[[11,452,250,1.7],[23,462,170,1.35],[37,470,96,1.1]];
 LY.forEach((l,i)=>{const yy=ridge(l[0],l[1],l[2],l[3]),path=()=>{x.beginPath();x.moveTo(0,PH);for(let X=0;X<=PW;X+=3)x.lineTo(X,yy(X));x.lineTo(PW,PH);x.closePath()},line=(o=0)=>{x.beginPath();for(let X=0;X<=PW;X+=3)x.lineTo(X,yy(X)+o)},top=l[1]-l[2]*1.2;sd=l[0]*7;
  if(s.mk=='wash'){const a=[.3,.46,.66][i]*(s.id=='silk'?.85:1),g=x.createLinearGradient(0,top+l[2]*.3,0,l[1]+4);path();x.fillStyle=ca(fogc,i?.92:.6);x.fill();g.addColorStop(0,ca(s.mc[0],a));g.addColorStop(.55,ca(s.mc[1],a*.5));g.addColorStop(1,ca(s.mc[1],0));x.fillStyle=g;path();x.fill();
   for(let X=0;X<PW;X+=5){const y=yy(X),len=rr(6,l[2]*.42);x.strokeStyle=ca(s.mc[0],rr(.04,.16)*a*2.2);x.lineWidth=rr(1,3.4);x.beginPath();x.moveTo(X,y+1);x.quadraticCurveTo(X+rr(-5,5),y+len*.5,X+rr(-12,12),y+len);x.stroke()}
   x.strokeStyle=ca(s.mc[0],a*.9);x.lineWidth=1.5;line();x.stroke();
   if(i>0)for(let X=0;X<PW;X+=rr(9,46)){const y=yy(X),h=rr(7,13)*(i==2?1.5:1);x.strokeStyle=ca(s.mc[0],.3+i*.2);x.lineWidth=1.2;x.beginPath();x.moveTo(X,y+2);x.lineTo(X,y-h);for(let j=1;j<4;j++){x.moveTo(X-h*.38*(1-j/5),y-h*j/4);x.lineTo(X+h*.38*(1-j/5),y-h*j/4+1)}x.stroke()}}
  else if(s.mk=='cut'){path();x.fillStyle=ca(s.paper,1);x.fill();x.strokeStyle=ca(s.ink,.72+i*.14);x.lineWidth=1.7+i*.5;line();x.stroke();x.lineWidth=1+i*.2;
   for(let X=0;X<PW;X+=5.5){const y=yy(X),sl=yy(X+5)-yy(X-5),len=(sl>0?rr(12,40):rr(0,9))*(.6+i*.25);if(len<3)continue;x.beginPath();x.moveTo(X,y+3);x.quadraticCurveTo(X-len*.12,y+len*.6,X-len*.3,y+len);x.stroke()}
   x.fillStyle=ca(s.ink,.8);for(let X=0;X<PW;X+=rr(14,60)){const y=yy(X);for(let j=0;j<3;j++){x.beginPath();x.ellipse(X+rr(-7,7),y-rr(1,5),2.4,1.5,0,0,TAU);x.fill()}}}
  else if(s.mk=='qing'){const k=[.5,.25,0][i],g=x.createLinearGradient(0,top+l[2]*.35,0,l[1]+6);g.addColorStop(0,ca(mixC(0x24558f,fogc,k),1));g.addColorStop(.4,ca(mixC(0x3a9070,fogc,k),1));g.addColorStop(.85,ca(mixC(0xc9aa6c,fogc,k*.6),1));g.addColorStop(1,ca(fogc,1));path();x.fillStyle=g;x.fill();
   x.strokeStyle=ca(mixC(0x173f66,fogc,k),.55);x.lineWidth=1.4;for(let X=24;X<PW;X+=8){const y=yy(X);if(y<yy(X-24)&&y<=yy(X+24)){for(let j=-3;j<=3;j++){const len=rr(.25,.6)*l[2];x.beginPath();x.moveTo(X+j*3,y+3);x.bezierCurveTo(X+j*10,y+len*.3,X+j*20+rr(-8,8),y+len*.7,X+j*30,y+len);x.stroke()}}}
   x.strokeStyle=ca(0xe6c466,.5-k*.3);x.lineWidth=1.3;line(7);x.stroke();x.strokeStyle=ca(0xe9c86a,1-k*.5);x.lineWidth=2.3;line();x.stroke();
   if(i>0){x.fillStyle=ca(0x1a4f3e,.8);for(let X=0;X<PW;X+=rr(10,50)){const y=yy(X);x.beginPath();x.ellipse(X,y-2,rr(2,4.5),rr(3,6),0,0,TAU);x.fill()}}}
  else if(s.mk=='gold'){const g=x.createLinearGradient(0,top,0,l[1]);g.addColorStop(0,ca([0x24397e,0x1c2f6e,0x15255c][i],1));g.addColorStop(1,ca(fogc,1));path();x.fillStyle=g;x.fill();
   for(let k=1;k<=5;k++){x.strokeStyle=ca(0xe9c264,(.3+i*.12)/k);x.lineWidth=1.2;x.setLineDash([rr(30,90),rr(8,30)]);line(k*k*2.6+k*5);x.stroke()}x.setLineDash([]);x.strokeStyle=ca(0xf2d27e,.5+i*.22);x.lineWidth=2.2;line();x.stroke()}
  else if(s.mk=='cine'){const c=[mixC(0x8a5068,fogc,.42),mixC(0x5a3550,fogc,.18),0x2c1e34][i],g=x.createLinearGradient(0,top,0,l[1]+4);g.addColorStop(0,ca(c,1));g.addColorStop(.7,ca(mixC(c,fogc,.35),1));g.addColorStop(1,ca(fogc,1));path();x.fillStyle=g;x.fill();if(i<2){x.strokeStyle=ca(0xffc27a,.42);x.lineWidth=1.4;line();x.stroke()}}
  if(i==1){beacon(x,AZ(27),yy(AZ(27))+4,s,1.25);beacon(x,AZ(-74),yy(AZ(-74))+4,s,1);beacon(x,AZ(96),yy(AZ(96))+4,s,.9)}});if(s.mk!='dun')fort(x,AZ(163),HR-24,s);
 if(s.mk=='dun'){const DC=[0xb98a5e,0x5f8f7a,0x8b4a34,0x3f7f86,0xd8c49a,0x6f8f4f];for(let r=0;r<4;r++){sd=70+r;const n=[46,54,64,80][r],base=[440,452,464,476][r],hm=[200,140,92,56][r];for(let i=0;i<n;i++){const X=(i+rr(.15,.85))*PW/n,w=PW/n*rr(.9,1.5),h=hm*rr(.45,1)*(.75+.25*Math.sin(i*.7+r)),c=DC[(i*3+r*2+(rr(0,1)<.3?1:0))%6],sh=()=>{x.beginPath();x.moveTo(X-w,base+8);x.bezierCurveTo(X-w*.5,base,X-w*.3,base-h,X,base-h);x.bezierCurveTo(X+w*.3,base-h,X+w*.5,base,X+w,base+8);x.closePath()};
    const g=x.createLinearGradient(0,base-h,0,base);g.addColorStop(0,ca(mulC(c,.78),1));g.addColorStop(.35,ca(c,1));g.addColorStop(1,ca(mixC(c,fogc,.55),1));sh();x.fillStyle=g;x.fill();x.strokeStyle=ca(0xefe6d0,.9);x.lineWidth=2.4;sh();x.stroke();x.strokeStyle=ca(0x3a2219,.5);x.lineWidth=1.1;x.beginPath();x.moveTo(X-w*.55,base-h*.3);x.bezierCurveTo(X-w*.3,base-h*.82,X-w*.1,base-h*.86,X,base-h*.86);x.bezierCurveTo(X+w*.1,base-h*.86,X+w*.3,base-h*.82,X+w*.55,base-h*.3);x.stroke()}
   if(r==1){beacon(x,AZ(27),base-70,s,1.25);beacon(x,AZ(-74),base-60,s,1);fort(x,AZ(163),base-50,s)}}}
 // 山前的雲、雁
 sd=47;if(C.k=='line'){for(let i=0;i<9;i++)yun(x,500+i*860+rr(-150,150),rr(395,440),rr(260,420),C.fill,C.line,C.lw,C.fill2)}else for(let i=0;i<22;i++)mist(x,rr(200,PW-200),rr(400,455),rr(300,700),30,s.id=='cine'?0xf7b47a:fogc,.5);
 sd=53;geese(x,AZ(17),200,s.id=='gold'?0xe9c264:s.ink,1.15);geese(x,AZ(-58),170,s.id=='gold'?0xe9c264:s.ink,.8);geese(x,AZ(118),190,s.id=='gold'?0xe9c264:s.ink,.9);
 const h=x.createLinearGradient(0,HR-34,0,HR+2);h.addColorStop(0,ca(fogc,0));h.addColorStop(1,ca(fogc,1));x.fillStyle=h;x.fillRect(0,HR-34,PW,PH)})}
function skyTex2(s){const c=mk(2048,1024),x=c.getContext('2d'),gr=x.createLinearGradient(0,330,0,985);for(const[t,col]of s.sky)gr.addColorStop(t,ca(col,1));x.fillStyle=gr;x.fillRect(0,0,2048,1024);sd=77;
 s.blob.forEach(([col,a],bi)=>{for(let i=0;i<46;i++){const X=rr(0,2048),Y=rr(380,930),R=rr(60,210);for(const dx of[-2048,0,2048]){x.setTransform(1,0,0,.36,dx,Y*.64);const q=x.createRadialGradient(X,Y,0,X,Y,R);q.addColorStop(0,ca(col,a));q.addColorStop(1,ca(col,0));x.fillStyle=q;x.fillRect(X-R,Y-R,2*R,2*R)}}});x.setTransform(1,0,0,1,0,0);
 if(s.stars){x.fillStyle='#f3d583';for(let i=0;i<260;i++){x.globalAlpha=rr(.3,.9);x.beginPath();x.arc(rr(0,2048),rr(0,700),rr(.8,1.8),0,TAU);x.fill()}x.globalAlpha=1}return c}
/* 地面：細紋貼圖（每 5.6 公尺一格）＋大塊濃淡，路面的車轍在著色器裡畫 */
function gndTex2(s){const z=1024,c=mk(z,z),x=c.getContext('2d'),G=s.gnd;x.fillStyle=ca(G.base,1);x.fillRect(0,0,z,z);sd=41;x.lineCap='round';
 for(let i=0;i<300;i++){const X=rr(0,z),Y=rr(0,z),R=rr(20,120),col=i%3?G.b1:G.b2;for(const dx of[-z,0,z])for(const dy of[-z,0,z]){if(X+dx+R<0||X+dx-R>z||Y+dy+R<0||Y+dy-R>z)continue;const q=x.createRadialGradient(X+dx,Y+dy,0,X+dx,Y+dy,R);q.addColorStop(0,ca(col,.24));q.addColorStop(1,ca(col,0));x.fillStyle=q;x.fillRect(X+dx-R,Y+dy-R,2*R,2*R)}}
 x.fillStyle=ca(G.speck,G.sa);for(let i=0;i<2600;i++){const r=rr(.8,2.6);x.beginPath();x.ellipse(rr(0,z),rr(0,z),r*1.5,r,0,0,TAU);x.fill()}
 // 小石
 for(let i=0;i<70;i++){const X=rr(20,z-20),Y=rr(20,z-20),r=rr(4,10);x.fillStyle=ca(mixC(G.base,G.b2,.6),1);x.strokeStyle=ca(G.stroke,.7);x.lineWidth=1.5;x.beginPath();x.ellipse(X,Y,r*1.4,r*.8,rr(-.3,.3),0,TAU);x.fill();x.stroke()}
 // 草葉、短皴
 x.strokeStyle=ca(G.stroke,.55);x.lineWidth=1.6;for(let i=0;i<420;i++){const X=rr(8,z-8),Y=rr(16,z-8);x.beginPath();for(let j=-1;j<=1;j++){x.moveTo(X+j*3,Y);x.quadraticCurveTo(X+j*5,Y-rr(6,10),X+j*9+rr(-2,2),Y-rr(10,20))}x.stroke()}
 x.strokeStyle=ca(G.stroke,.3);x.lineWidth=1.2;for(let i=0;i<300;i++){const X=rr(10,z-30),Y=rr(4,z-4),l=rr(10,34);x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+l*.5,Y+rr(-2,2),X+l,Y);x.stroke()}return c}
function blotTex(){const c=mk(128,128),x=c.getContext('2d');sd=19;for(let i=0;i<26;i++){const a=rr(0,TAU),d=rr(0,26),R=rr(16,36),X=64+Math.cos(a)*d,Y=64+Math.sin(a)*d,q=x.createRadialGradient(X,Y,0,X,Y,R);q.addColorStop(0,'rgba(255,255,255,.5)');q.addColorStop(.6,'rgba(255,255,255,.28)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(X-R,Y-R,2*R,2*R)}return c}
const GV=`varying vec3 vW;varying vec3 vV;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 mv=viewMatrix*w;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`;
const GF=`uniform sampler2D map;uniform sampler2D nz;uniform float gz;uniform float road;uniform vec3 roadC;uniform vec3 rutC;uniform vec3 fogC;uniform vec2 fogR;uniform vec4 sB;uniform vec3 sunC;uniform vec3 sunV;uniform vec3 lit;varying vec3 vW;varying vec3 vV;
void main(){vec2 p=vec2(vW.x,-vW.z+gz);vec3 c=texture2D(map,p/5.6).rgb;float n1=texture2D(nz,p/43.).r,n2=texture2D(nz,p/11.+.31).r;c*=.74+.34*n1+.2*n2;
if(road>0.){float e=3.1+1.1*(n2-.5)+.5*sin(p.y*.21),m=1.-smoothstep(e-.7,e,abs(vW.x));c=mix(c,roadC*(.86+.28*n2),m*.72);float r=0.;for(int i=0;i<2;i++){float o=abs(abs(vW.x)-(i==0?1.78:1.2))-(.02+.05*n1);r=max(r,(1.-smoothstep(.0,.07,o))*(i==0?1.:.45));}c=mix(c,rutC,r*m*.62*(.5+.5*texture2D(nz,p/2.3).r));}
vec3 v=normalize(vV);c+=lit*pow(max(0.,dot(-v,sunV)),3.)*(.5+.8*n2);
gl_FragColor=vec4(mix(c,mix(fogC,sunC,sB.w*pow(max(0.,dot(-v,sunV)),5.)),smoothstep(fogR.x,fogR.y,length(vV))),1.);}`;
/* 樹：畫在貼圖上的松與秋樹，立成永遠朝鏡頭的畫片 */
function treeTex(s){const c=mk(1024,1024),x=c.getContext('2d'),t=s.tree;sd=23;x.lineCap='round';x.lineJoin='round';
 {const bx=250,by=1012,P=[],lean=.18;for(let i=0;i<=20;i++){const u=i/20;P.push([bx+Math.sin(u*2.7+.8)*40*u+lean*u*130,by-u*870,27*(1-u)*(1-u*.3)+5])}
  const pads=[];for(let i=0;i<7;i++){const u=.33+i*.1,p=P[Math.round(u*20)],sdr=i%2?1:-1;pads.push([p[0],p[1]+rr(-14,14),sdr,rr(130,215)*(1.18-u*.8)])}pads.push([P[20][0],P[20][1]+14,0,96]);
  for(const[ax,ay,sdr,len]of pads){const ex=ax+sdr*len,ey=ay-rr(10,38);if(sdr){x.strokeStyle=ca(t.line,1);x.lineWidth=10;x.beginPath();x.moveTo(ax,ay);x.quadraticCurveTo(ax+sdr*len*.5,ay+rr(4,20),ex,ey);x.stroke();x.strokeStyle=ca(t.trunk,1);x.lineWidth=5;x.stroke()}
   const cx=sdr?ax+sdr*len*.6:ax,cy=ey-16,rw=sdr?len*.64:len,rh=rw*.3;if(t.washA>0){x.fillStyle=ca(t.wash,t.washA);for(let j=0;j<5;j++){x.beginPath();x.ellipse(cx+rr(-.5,.5)*rw,cy+rr(-.3,.3)*rh,rw*rr(.4,.62),rh*rr(.6,.9),0,0,TAU);x.fill()}}
   const n=Math.round(rw/7);for(let j=0;j<n;j++){const fx=cx+rr(-1,1)*rw*.92,fy=cy+rr(-.7,.6)*rh,R=rr(16,27);x.strokeStyle=ca(t.needle,rr(.65,1));x.lineWidth=1.8;x.beginPath();for(let k=0;k<9;k++){const a=Math.PI+(k+.5)/9*Math.PI;x.moveTo(fx,fy);x.lineTo(fx+Math.cos(a)*R,fy+Math.sin(a)*R*.78)}x.stroke()}}
  x.beginPath();for(let i=0;i<=20;i++)x.lineTo(P[i][0]-P[i][2],P[i][1]);for(let i=20;i>=0;i--)x.lineTo(P[i][0]+P[i][2],P[i][1]);x.closePath();x.fillStyle=ca(t.trunk,1);x.fill();x.strokeStyle=ca(t.line,1);x.lineWidth=4;x.stroke();
  x.lineWidth=2;for(let i=1;i<18;i++)for(let j=0;j<3;j++){const p=P[i];x.beginPath();x.arc(p[0]+rr(-.6,.6)*p[2],p[1]+rr(-20,20),rr(4,9),.2,2.5);x.stroke()}
  for(const sdr of[-1,1]){x.lineWidth=4;x.beginPath();x.moveTo(bx+sdr*24,by-26);x.quadraticCurveTo(bx+sdr*40,by-4,bx+sdr*74,by+2);x.stroke()}}
 {const seg=[],br=(x0,y0,a,len,w,d)=>{const x1=x0+Math.cos(a)*len,y1=y0+Math.sin(a)*len;seg.push([x0,y0,(x0+x1)/2+rr(-.14,.14)*len,(y0+y1)/2+rr(-.14,.14)*len,x1,y1,w,d]);if(d>0&&len>18){const n=d>4?2:rr(0,1)<.55?2:3;for(let i=0;i<n;i++)br(x1,y1,a+rr(-.8,.8)+(a+Math.PI/2)*-.18,len*rr(.62,.8),w*.62,d-1)}};br(770,1012,-Math.PI/2+.06,235,24,7);
  for(const pass of[0,1])for(const q of seg){x.strokeStyle=ca(pass?t.trunk:t.line,1);x.lineWidth=pass?Math.max(.6,q[6]):q[6]+(q[6]>2?4:2.2);x.beginPath();x.moveTo(q[0],q[1]);x.quadraticCurveTo(q[2],q[3],q[4],q[5]);x.stroke()}
  for(const q of seg)if(q[7]<3)for(let j=0;j<3;j++){const X=q[4]+rr(-16,16),Y=q[5]+rr(-16,16);x.fillStyle=ca(t.leaf[(j+q[7])%2],rr(.6,.95));x.beginPath();x.ellipse(X,Y,rr(3.5,6.5),rr(2.5,4.5),rr(0,3),0,TAU);x.fill()}}
 return c}
/* 遠處壓境的騎隊：一圈剪影，離得遠，只作氣勢 */
function hordeTex(s){const c=mk(2048,128),x=c.getContext('2d');sd=61;x.lineCap='round';
 const rider=(cx,yb,k,ban)=>{x.beginPath();x.ellipse(cx,yb-15*k,5.6*k,9*k,0,0,TAU);x.fill();x.beginPath();x.ellipse(cx+1.6*k,yb-25*k,3*k,5*k,.2,0,TAU);x.fill();x.lineWidth=2.2*k;x.beginPath();for(const u of[-3.6,3.6]){x.moveTo(cx+u*k,yb-9*k);x.lineTo(cx+u*k+rr(-1.5,1.5)*k,yb)}x.stroke();x.beginPath();x.ellipse(cx-.6*k,yb-31*k,4.4*k,7*k,0,0,TAU);x.fill();x.beginPath();x.arc(cx-.6*k,yb-40.5*k,2.9*k,0,TAU);x.fill();
  x.lineWidth=1.3*k;x.beginPath();x.moveTo(cx+5*k,yb-24*k);x.lineTo(cx+(ban?6:8)*k,yb-(ban?80:60)*k);x.stroke();if(ban){x.beginPath();x.moveTo(cx+6*k,yb-80*k);x.lineTo(cx+24*k,yb-74*k);x.lineTo(cx+6.4*k,yb-66*k);x.closePath();x.fill()}};
 for(let r=0;r<3;r++){const n=[46,34,24][r],sc=[.58,.76,1][r],yb=[98,108,122][r];x.fillStyle=x.strokeStyle=ca(mixC(s.fog[0],s.horde[0],s.horde[1]*(.5+r*.25)),1);for(let i=0;i<n;i++){const cx=(i+rr(.1,.9))*2048/n,k=sc*rr(.9,1.1),b=rr(0,1)<.13,y=yb+rr(-3,3);for(const dx of[-2048,0,2048])if(cx+dx>-60&&cx+dx<2108){const s0=sd;rider(cx+dx,y,k,b);sd=s0}rr(0,1)}
  const g=x.createLinearGradient(0,yb-16,0,yb+6);g.addColorStop(0,ca(s.fog[0],0));g.addColorStop(1,ca(mixC(s.fog[0],s.dust[0],.5),.75));x.fillStyle=g;x.fillRect(0,yb-16,2048,22)}return c}
/* 紙、絹、泥壁的質感：最後整張畫面乘上去 */
function paperTex(k){const z=512,c=mk(z,z),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,z,z);sd=91;
 const blot=(n,col,a,r0,r1)=>{for(let i=0;i<n;i++){const X=rr(0,z),Y=rr(0,z),R=rr(r0,r1);for(const dx of[-z,0,z])for(const dy of[-z,0,z]){if(X+dx+R<0||X+dx-R>z||Y+dy+R<0||Y+dy-R>z)continue;const q=x.createRadialGradient(X+dx,Y+dy,0,X+dx,Y+dy,R);q.addColorStop(0,ca(col,a));q.addColorStop(1,ca(col,0));x.fillStyle=q;x.fillRect(X+dx-R,Y+dy-R,2*R,2*R)}}};
 if(k=='xuan'){blot(26,0x8a8676,.1,40,130);x.strokeStyle='rgba(90,84,70,.17)';x.lineWidth=.8;for(let i=0;i<560;i++){const X=rr(0,z),Y=rr(0,z),a=rr(0,TAU),l=rr(6,26);x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a)*l*.5+rr(-4,4),Y+Math.sin(a)*l*.5+rr(-4,4),X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke()}x.fillStyle='rgba(70,64,54,.2)';for(let i=0;i<800;i++)x.fillRect(rr(0,z),rr(0,z),1,1)}
 else if(k=='silk'){blot(22,0x7a5a2e,.13,50,150);x.fillStyle='rgba(70,48,22,.085)';for(let i=0;i<z;i+=4){x.fillRect(i,0,1,z);x.fillRect(0,i,z,1)}x.fillStyle='rgba(60,40,18,.15)';for(let i=0;i<1500;i++)x.fillRect(rr(0,z),rr(0,z),rr(1,3),1)}
 else if(k=='plaster'){blot(34,0x6a4a2e,.15,30,120);x.strokeStyle='rgba(60,38,24,.3)';x.lineWidth=1;for(let i=0;i<14;i++){let X=rr(0,z),Y=rr(0,z),a=rr(0,TAU);x.beginPath();x.moveTo(X,Y);for(let j=0;j<rr(8,26);j++){a+=rr(-.7,.7);X+=Math.cos(a)*rr(5,13);Y+=Math.sin(a)*rr(5,13);x.lineTo(X,Y)}x.stroke()}x.fillStyle='rgba(80,56,36,.2)';for(let i=0;i<1700;i++)x.fillRect(rr(0,z),rr(0,z),rr(1,2.4),rr(1,2.4))}
 else if(k=='fleck'){blot(26,0x0a1030,.2,40,140);x.fillStyle='rgba(20,30,80,.2)';for(let i=0;i<900;i++)x.fillRect(rr(0,z),rr(0,z),1,rr(1,3))}
 else{x.fillStyle='rgba(0,0,0,.06)';for(let i=0;i<6000;i++)x.fillRect(rr(0,z),rr(0,z),1,1)}return c}
const OV='void main(){gl_Position=vec4(position.xy,0.,1.);}';
function overlay3(s){const T=THREE,tx=c=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t},g=new T.PlaneGeometry(2,2),o={};
 o.u={pt:{value:tx(paperTex(s.ptex))},nz:{value:nzTex()},res:{value:new T.Vector2(1,1)},sc:{value:512},vigC:{value:new T.Color(s.vig[0])},vigK:{value:s.vig[1]},edC:{value:new T.Color(s.edge[0])},ed:{value:new T.Vector3(s.edge[1],s.edge[2],1)},inkC:{value:new T.Color(s.ink)}};
 const m1=new T.ShaderMaterial({uniforms:o.u,vertexShader:OV,fragmentShader:'uniform sampler2D pt;uniform vec2 res;uniform float sc;uniform vec3 vigC;uniform float vigK;void main(){vec2 p=gl_FragCoord.xy;vec3 t=texture2D(pt,p/sc).rgb;float d=length(p/res-.5)*1.36;gl_FragColor=vec4(t*mix(vec3(1.),vigC,smoothstep(.42,1.,d)*vigK),1.);}',transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.DstColorFactor,blendDst:T.ZeroFactor});
 const m2=new T.ShaderMaterial({uniforms:o.u,vertexShader:OV,fragmentShader:'uniform sampler2D nz;uniform vec2 res;uniform vec3 edC;uniform vec3 ed;uniform vec3 inkC;void main(){vec2 p=gl_FragCoord.xy,q=min(p,res-p);float z=ed.z,m=min(q.x,q.y),n=texture2D(nz,p/(300.*z)).r,a=ed.x*(1.-smoothstep(0.,(40.+150.*n)*z,m)),l=0.;if(ed.y>0.){a=max(a,1.-smoothstep(7.*z,8.*z,m));l=(smoothstep(8.*z,9.*z,m)-smoothstep(12.*z,13.*z,m))+(smoothstep(16.5*z,17.*z,m)-smoothstep(18.*z,18.6*z,m));a=max(a,l);}gl_FragColor=vec4(mix(edC,inkC,l),a);}',transparent:true,depthTest:false,depthWrite:false});
 o.g=new T.Group();const a=new T.Mesh(g,m1),b=new T.Mesh(g,m2);a.renderOrder=90;b.renderOrder=91;a.frustumCulled=b.frustumCulled=false;o.g.add(a);if(s.edge[1]>0||s.edge[2]>0)o.g.add(b);return o}
/* 友軍的車（依郭固「兩車之間，用人五十」排成斜行）：不會動的整組，合成少數網格 */
function mate3(th,flag,fr){const g=new THREE.Group();B(g,th.plank,3,.1,3,0,.75,0);for(const s of[-1,1]){B(g,th.woodD,.12,.14,3.1,s*1.44,.72,0);B(g,th.woodD,3.1,.14,.12,0,.72,s*1.44)}Cy(g,th.woodD,.07,3.9,0,.8,.1,0,Math.PI/2);for(const s of[-1,1])wheel3(g,th,s*1.78,.1,.8).rotation.x=fr*Math.PI/9;
 for(const s of[-1,1]){Rod(g,th.wood,[s*.8,.72,1.45],[s*.8,1.02,4.75],.055,'cyl');Rod(g,th.wood,[s*1.25,.72,-1.45],[s*1.25,1.05,-3.05],.055,'cyl')}Rod(g,th.wood,[-1.3,1.0,4.6],[1.3,1.0,4.6],.05,'cyl');Rod(g,th.wood,[-1.75,1.05,-3],[1.75,1.05,-3],.05,'cyl');
 for(const s of['F','R','B','L']){const w=Pv(g);w.rotation.y=DIR[s];B(w,th.plank,2.9,.42,.05,0,1.03,1.46);B(w,th.woodD,2.98,.07,.1,0,1.66,1.46);B(w,th.woodD,2.94,.05,.08,0,1.27,1.46);for(let i=0;i<7;i++)B(w,th.wood,.045,.36,.045,(i-3)*.42,1.465,1.46)}
 for(const[x,z]of[[-1.46,1.46],[1.46,1.46],[-1.46,-1.46],[1.46,-1.46]])B(g,th.woodD,.09,2.6,.09,x,2.07,z);B(g,th.felt,3.5,.07,3.5,0,3.37,0);for(const s of['F','R','B','L']){const v=Pv(g);v.rotation.y=DIR[s];B(v,th.felt,3.5,.3,.05,0,3.21,1.73);B(v,th.red,3.5,.035,.055,0,3.07,1.73)}
 Rod(g,th.woodD,[-1.46,.8,-1.46],[-1.46,5,-1.46],.035);if(flag){const f=new THREE.Mesh(geo('plane'),th.flag);f.scale.set(1.1,.88,1);f.position.set(-.9,4.5,-1.46);g.add(f)}
 for(const u of[-.75,-.25,.25,.75])Spear(g,th,[u*1.3,1.5,1.25],[u*1.15,1.95,6],1.4);
 for(const[x,z,k]of[[-1.3,4.1,'push'],[0,4.1,'push'],[1.3,4.1,'push'],[-1.75,-3.4,'push'],[1.75,-3.4,'push'],[0,-3.5,'push']]){const m=man3(th,'crew',1);pose(m,k,rr(0,6)+fr*Math.PI,1);m.g.position.set(x,0,z);g.add(m.g)}
 for(const[x,z]of[[-.8,.9],[.8,.9]]){const m=man3(th,'sold',1);pose(m,'kneel');m.g.scale.setScalar(.88);m.g.position.set(x,.8,z);g.add(m.g)}return g}
const MATES=[[10.5,6.5,1],[21,13,0],[31.5,19.5,1],[-10.5,-6.5,1],[-21,-13,0]];
function mates3(root,th){return[0,1].map(fr=>{const g=Pv(root);sd=83;for(const[x,z,f]of MATES){const c=mate3(th,f,fr);c.position.set(x,0,z);g.add(c);
  for(let i=0;i<3;i++){const m=spearman3(th,'walk',rr(0,6)+fr*Math.PI);m.g.position.set(x-Math.sign(x)*(3.6+i*1.5),0,z-Math.sign(x)*(2.2+i*.95)+rr(-.3,.3));g.add(m.g)}}
 return bake(g)})}
window.__s={seen,unteach,STY,ringTex,treeTex,gndTex2,hordeTex,skyTex2,paperTex,qual3,get QL(){return QL},set QL(v){QL=v}};

function puffTex(){const c=mk(128,128),x=c.getContext('2d'),B=[[64,72,36],[38,78,25],[90,78,26],[50,50,25],[80,50,23]];for(const[X,Y,R]of B){const q=x.createRadialGradient(X,Y,R*.3,X,Y,R);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(X-R,Y-R,2*R,2*R)}
 x.strokeStyle='rgba(70,70,70,.75)';x.lineWidth=2.6;x.lineCap='round';for(const[X,Y,R]of B){x.beginPath();x.arc(X,Y,R*.62,Math.PI*1.05,Math.PI*1.92);x.stroke();x.beginPath();x.arc(X+R*.12,Y+R*.06,R*.3,Math.PI*1.1,Math.PI*.3);x.stroke()}return c}
