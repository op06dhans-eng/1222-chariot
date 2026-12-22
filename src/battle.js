/* ---------- 第二段說明動畫：仿版畫的想像圖。平行投影，x＝車頭方向，單位約為公尺 ---------- */
const INKC='#1c1712',FELT=['#cdb88a','#b9a274','#dccaa0'],RED='#b3261b';
const spc=new Map;let FS=1.4;// 小人貼圖的精細度
const BOX={horse:[134,152,236,168],p:[70,156,140,170]};
// 小人與騎兵：高 1.65 公尺畫成 100 單位，臉朝左。衣著依宋代樣式：民夫裹頭巾、交領短衣、綁腿；兵士兜鍪、札甲
function fig(kind,fr,dir,tone,v){const key=[kind,fr,dir,tone,v,FS].join();let c=spc.get(key);if(c)return c;const B=BOX[kind]||BOX.p;c=mk(Math.ceil(B[2]*FS),Math.ceil(B[3]*FS));const x=c.getContext('2d');x.scale(FS,FS);x.translate(B[0],B[1]);if(dir>0){x.translate(B[2]-2*B[0],0);x.scale(-1,1)}x.lineCap=x.lineJoin='round';
 const ph=fr/8*TAU,SK='#e6c49c',HR='#1f1a17',path=(d,col,w=1.3,ink=INKC)=>{const p=new Path2D(d);if(col){x.fillStyle=col;x.fill(p)}if(w){x.lineWidth=w;x.strokeStyle=ink;x.stroke(p)}return p};
 const limb=(P,w,col)=>{for(const[a,b]of[[w+2.4,INKC],[w,col]]){x.lineWidth=a;x.strokeStyle=b;x.beginPath();x.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=2)x.lineTo(P[i],P[i+1]);x.stroke()}};
 const L=(P,w,col=INKC)=>{x.lineWidth=w;x.strokeStyle=col;x.beginPath();x.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=2)x.lineTo(P[i],P[i+1]);x.stroke()};
 const dot=(a,b,r,col,w=1)=>{x.beginPath();x.arc(a,b,r,0,TAU);x.fillStyle=col;x.fill();if(w){x.lineWidth=w;x.strokeStyle=INKC;x.stroke()}};
 const blade=(a,b,l)=>{path(`M${a} ${b-l} Q${a+3.6} ${b-l*.45} ${a+1.6} ${b} L${a-1.6} ${b} Q${a-3.6} ${b-l*.45} ${a} ${b-l}Z`,'#e9e6da',1);L([a,b-l+2,a,b-1],.7);path(`M${a-2} ${b+1} Q${a-7} ${b+7} ${a-4} ${b+13} L${a} ${b+9} L${a+4} ${b+13} Q${a+7} ${b+7} ${a+2} ${b+1}Z`,'#b8352a',.8)};
 // 頭：臉在左前方
 const head=(a,b,hat)=>{x.save();x.translate(a,b);path('M-7 -5 Q-8.6 -1 -8 2 Q-7 7 -3 8.4 Q3 8.6 5.6 4 L6.4 -5Z',SK,1.2);path('M1 -7 L7.4 -7 Q8.6 0 5.6 5 Q3.4 4.4 3.4 0 L1.2 -1Z',HR,0);dot(3.2,.6,1.7,SK,.8);
  L([-7,-2.6,-4.4,-3],1.1);L([-6.7,-.4,-4.6,-.2],1.5);L([-1.6,-3,-.2,-2.6],1);L([-1.8,-.3,-.2,0],1.3);L([-8.2,1.8,-6.8,2.6],.9);if(v!=1){L([-6.8,4,-8.4,6.2],.9);L([-4,4,-2.4,6.4],.9);path('M-5.6 7 Q-6.6 11 -5 13 Q-3.6 11 -3.4 8Z',HR,0)}else L([-6.6,4.6,-4,4.8],.9);
  if(hat=='jin'){const q=['#5b6d78','#8a6a44','#3f4b45'][v%3];path('M-8 -4 Q-9 -12 -2 -13 Q-1 -19 4 -17.6 Q8.6 -16 6.6 -11 Q9.6 -8 8.2 -3.4 Q0 -6 -8 -4Z',q,1.2);L([-7.6,-6.6,0,-8.6,8,-6],.9);path('M7.4 -6 Q14 -5 15 2 Q12 0 8 -3Z M7 -5 Q11 1 9.6 7 Q7 3 6 -2Z',q,1)}
  else if(hat=='li'){path('M-17 -3.6 Q-9 -8 0 -8 Q10 -8 17 -2.6 Q8 -1 0 -1.8 Q-9 -2.4 -17 -3.6Z','#d8c69c',1.3);path('M-7.6 -7 Q-6 -15 0 -15.4 Q6.6 -15 8 -7 Q0 -9.6 -7.6 -7Z','#e4d5ae',1.2);path('M-1 -15 Q3 -23 9 -20 Q7 -17 9.6 -14 Q4 -13 1 -15Z','#b8352a',.9);L([5,-2,-1,8],.8)}
  else if(hat=='kui'){path('M-8.6 -3.6 Q-9 -14 0 -15 Q9 -14 9 -3.6 Q0 -7 -8.6 -3.6Z','#7c8288',1.3);path('M-9.8 -3 Q0 -7.4 9.6 -3 L9.2 -5.4 Q0 -9.6 -9.4 -5.4Z','#c49a4a',1);path('M1.6 -4 L9.6 -4 Q12 5 10.4 11 Q5 12 2 8.6 Q4 2 1.6 -4Z','#6a7177',1.2);for(let i=0;i<4;i++)L([3,-1+i*3,10.4,-.6+i*3],.6);L([0,-15,0,-19],1.4);path('M0 -17 Q5 -26 12 -21 Q8 -18 10 -14 Q4 -15 0 -17Z','#b8352a',.9)}
  else if(hat=='hu'){path('M-8.6 -5 Q-7 -15 1 -15.6 Q8 -15 9 -5Z',dark2,1.2);path('M-10.6 -3 Q-11.6 -8.6 -7 -8.6 Q0 -10.4 8 -8.4 Q12.4 -7 10.6 -2.6 Q0 -6 -10.6 -3Z','#9b7a52',1.1);for(let i=0;i<7;i++)L([-9+i*3,-7.8,-9.6+i*3.2,-3.8],.6);path('M4 -3 Q9 4 6.4 13 Q3.4 8 3 0Z',HR,.8)}
  x.restore()};
 const dark2='#4b3b2c',cloth=['#d9c49a','#8fa0a5','#b08d62'][v%3],arm=['#b5483c','#a8503c','#9c4434'][v%3];
 if(kind=='horse'){const s=Math.sin(ph),by=-Math.abs(s)*4,hc=tone=='d'?['#6b5138','#8d6d49','#4f4438'][v%3]:['#b98a55','#d8c8a6','#96693d'][v%3],mane=tone=='r'&&v==1?'#6d5a42':'#2a211a';x.translate(0,by);
  const leg=(hx,hy,o,back,far)=>{const a=Math.sin(ph+o)*.8,k1=[hx+Math.sin(a)*20,hy+Math.cos(a)*20],b=a+(back?.75:-.7)*Math.max(0,Math.cos(ph+o))+(back?.12:0),k2=[k1[0]+Math.sin(b)*21,k1[1]+Math.cos(b)*21];const col=far?'#00000000':hc;limb([hx,hy,...k1],7,far?mane:hc);limb([...k1,...k2],4.2,far?mane:hc);L([k2[0],k2[1],k2[0]-3.4,k2[1]+3],5)};
  leg(38,-54,.7,1,1);leg(-26,-50,2.9,0,1);
  path(`M52 -70 Q66 -78 78 ${-66+s*6} Q90 ${-54+s*8} 86 ${-34+s*8} Q78 -46 70 -48 Q58 -52 52 -60Z`,mane,1);
  path('M-26 -80 Q-8 -71 8 -73 Q24 -82 38 -80 Q55 -76 55 -62 Q54 -50 44 -46 Q24 -40 6 -41 Q-14 -39 -30 -44 Q-43 -52 -43 -64 Q-50 -76 -59 -84 Q-66 -84 -72 -79 Q-84 -70 -90 -73 Q-94 -79 -88 -86 Q-80 -96 -72 -103 L-70 -111 L-65 -104 Q-50 -104 -40 -92 Q-32 -84 -26 -80Z',hc,1.5);
  path('M-68 -106 Q-48 -108 -35 -92 Q-26 -82 -24 -76 Q-34 -80 -42 -88 Q-52 -97 -66 -101Z',mane,.8);dot(-76,-92,1.4,INKC,0);L([-89,-79,-85,-77],1);
  L([-74,-101,-70,-82],1.4,'#8f2d22');L([-87,-86,-80,-76],1.4,'#8f2d22');L([-83,-81,-40,-84,-6,-88],1.3,'#6b2a1e');path('M-42 -66 Q-34 -54 -22 -56',null,2.4,'#a5352a');for(const[a,b]of[[-39,-59],[-33,-55],[-26,-55]])L([a,b,a-1,b+7],2.4,'#b8352a');path('M26 -60 Q40 -60 53 -66',null,2,'#a5352a');
  leg(44,-54,0,1,0);leg(-32,-50,2.2,0,0);
  path('M-14 -74 Q4 -68 24 -75 L26 -50 Q6 -44 -12 -50Z',tone=='d'?'#7d3b2a':'#3f6470',1.3);path('M-10 -70 Q4 -65 20 -71 L21 -54 Q6 -49 -8 -54Z',null,.8,'#e0c98e');path('M-16 -78 Q-10 -84 -8 -76 Q6 -72 18 -77 Q24 -84 26 -76 Q6 -66 -16 -78Z','#3a2a1c',1.1);
  const rb=tone=='d'?['#4f5f4c','#5b5a50','#46566a'][v%3]:arm;
  if(tone=='r'){limb([12,-118,20,-104],7,arm)}
  path('M-9 -112 Q2 -119 13 -112 Q18 -96 18 -78 Q24 -70 18 -60 Q6 -56 -8 -62 Q-12 -76 -8 -92Z',rb,1.4);
  if(tone=='d'){path('M-7 -113 Q0 -108 6 -114',null,1.8,'#d9c49a');L([-10,-88,17,-87],3,'#2a211a');for(let i=0;i<4;i++)dot(-6+i*6.4,-87.6,1.3,'#c9a24e',.5);limb([4,-76,-6,-62,-4,-48],8,rb);limb([-6,-58,-4,-44,-10,-41],5.4,'#2b2420');path('M14 -92 L26 -96 L30 -72 L20 -70Z','#7a4a2a',1.1);for(let i=0;i<4;i++)L([16+i*3,-94,14+i*3.4,-106],1.1,'#cbb88c')}
  else{path('M-9 -111 Q2 -117 13 -111 L17 -86 L-10 -86Z','#7c8288',1.2);for(let j=0;j<5;j++)L([-9,-107+j*4.6,15,-107+j*4.6],.6);for(let i=0;i<7;i++)L([-7+i*3.4,-111,-8+i*3.8,-87],.4);L([-10,-87,17,-87],3,'#8f2d22');limb([4,-76,-6,-62,-4,-48],8,'#cdbb92');limb([-6,-58,-4,-44,-10,-41],5.4,'#2b2420')}
  head(1,-122,tone=='d'?'hu':'kui');
  if(tone=='d'&&v==1){limb([2,-106,-14,-104,-28,-106],5.4,rb);dot(-29,-106,2.6,SK,.8);path('M-26 -130 Q-31 -128 -30 -121 Q-40 -112 -31 -106 Q-40 -100 -30 -91 Q-31 -84 -26 -82',null,2.6);L([-26,-130,-8,-106,-26,-82],.7);L([-6,-106,-44,-106],1.2);limb([8,-106,0,-101,-7,-106],5.4,rb)}
  else{const y0=-90;L([40,-78,-112,-104],2.6,'#5b3d20');x.save();x.translate(-112,-104);x.rotate(-1.4);blade(0,0,16);x.restore();limb([0,-108,-10,-96,-22,-91],5.8,rb);dot(-23,-90,2.8,SK,.8)}}
 else{const walk=kind=='pull'||kind=='push'||kind=='run'||kind=='walk',s=walk?Math.sin(ph):.42,co=walk?Math.cos(ph):0,ln={pull:-.3,push:-.42,run:-.24}[kind]||0,sol=kind=='spear'||kind=='xbow'||kind=='bow',up=sol?arm:cloth;
  const leg=(q,far)=>{const hx=q>0?2:-2,k=[hx-q*11-3,-24],f=[-q*17+(q<0?3:0),-3-(q<0?Math.max(0,co*Math.sign(s))*6:0)];limb([hx,-46,...k],8.4,far?'#a99a78':'#cdbf9b');limb([...k,...f],5.4,far?'#7d6a4c':'#a58a5e');for(let i=1;i<4;i++){const u=i/4,a=k[0]+(f[0]-k[0])*u,b=k[1]+(f[1]-k[1])*u;L([a-2.6,b+1.2,a+2.6,b-1.4],.7)}path(`M${f[0]+3.6} ${f[1]-2} L${f[0]+3.8} ${f[1]+3} L${f[0]-8} ${f[1]+3} Q${f[0]-10.4} ${f[1]+.4} ${f[0]-7.4} ${f[1]+.2} Q${f[0]-3} ${f[1]-.6} ${f[0]-3} ${f[1]-3}Z`,'#2b2420',1)};
  leg(-s,1);leg(s,0);x.save();x.translate(0,-44);x.rotate(ln);
  const far=(P)=>{limb(P,5.6,up);dot(P[P.length-2]-1,P[P.length-1],2.6,SK,.9)},S=[4,-32],ax={pull:[-9,-24,-24,-24],push:[-12,-24,-27,-30],xbow:[-10,-28,-22,-33],bow:[-12,-32,-29,-33],run:[-9,-24+s*5,-20,-34+s*5]}[kind];
  if(kind=='push')far([0,-31,-13,-29,-27,-35]);if(kind=='run')far([4,-31,14,-22-s*5,20,-12]);
  // 下襬
  path(`M-9.6 -7 Q0 -4 10 -7 Q14 4 ${15+s*2} 16 Q8 19 3 16.6 Q-3 20 -8 17 Q-12 19 ${-15+s*2} 15 Q-12 3 -9.6 -7Z`,up,1.4);L([-4,-3,-6,15],.8);L([5,-3,7,16],.8);
  if(sol)path('M-10 -8 Q0 -5 10.4 -8 L14.6 10 Q7 13 1 11 L0 -4 L-2 11 Q-9 13 -13.6 9Z','#7c8288',1.2);
  if(sol)for(let j=0;j<4;j++){L([-10.6-j*.9,-3+j*3.8,-1.4,-1.6+j*3.6],.6);L([1,-1.6+j*3.6,11.4+j,-3+j*3.8],.6)}
  // 上身：交領右衽
  path('M-9 -33 Q-6 -38 0 -39 Q8 -39 11 -33 Q12.6 -20 10.6 -6 Q0 -3 -10 -6 Q-11.6 -20 -9 -33Z',up,1.4);
  if(sol){path('M-8.6 -31 Q1 -36 10.6 -31 L11 -8 Q0 -5 -10 -8Z','#868c91',1.2);for(let j=0;j<5;j++){L([-9.2,-27.4+j*4.8,10.8,-27.4+j*4.8],.9);for(let i=0;i<7;i++){const a=-7.6+i*2.9+(j%2)*1.4;if(a<10)L([a,-27.4+j*4.8,a,-31.6+j*4.8],.45)}}L([-6,-35,-5,-26],2.2,'#8f2d22');L([6,-36,7,-26],2.2,'#8f2d22')}
  else{L([-5.4,-37,4,-22,8.6,-10],2.6,'#efe6cf');L([-6.6,-36.6,2.6,-21.6,7.2,-9.4],.8);L([4.6,-38,-3,-27],2.6,'#efe6cf');L([5.8,-37.6,-2,-26],.8)}
  L([-10,-7.4,10.6,-7.4],3.6,sol?'#8f2d22':'#5a4632');path('M-5 -6 Q-9 2 -7 10 L-3.6 9 Q-4 2 -2 -6Z',sol?'#b8352a':'#5a4632',.9);
  head(-1,-46,kind=='beat'?'li':sol?'kui':'jin');
  if(kind=='pull'){L([14,-32,2,-24,-30,-20],2.6,'#8a6a3c');L([-30,-20,-44,-8],2,'#8a6a3c');limb([...S,-9,-23,-23,-22],5.8,up);dot(-24,-22,2.7,SK,.9)}
  else if(kind=='push'){limb([...S,-11,-20,-26,-24],5.8,up);dot(-27,-24,2.7,SK,.9)}
  else if(kind=='run'){limb([...S,...ax],5.8,up);dot(ax[2]-1,ax[3]-1,2.7,SK,.9)}
  else if(kind=='spear'){L([-17,44,-17,-82],2.6,'#5b3d20');blade(-17,-82,17);limb([...S,-6,-18,-16,-20],6,'#7c8288');dot(-17,-20,2.8,SK,.9)}
  else if(kind=='xbow'){limb([-2,-31,-12,-25,-24,-31],5.4,up);dot(-25,-31,2.5,SK,.8);path('M10 -34 L-38 -37 L-38 -34 L8 -29 L12 -25 L15 -28Z','#7a5230',1.1);path('M-38 -36 L-46 -40 L-46 -32Z',null,1.6);path('M-28 -55 Q-37 -54 -36 -44 Q-41 -36 -36 -27 Q-37 -17 -28 -16',null,2.8);L([-28,-55,-6,-35.4,-28,-16],.8);limb([...S,-2,-22,-1,-30],6,'#7c8288');dot(-1,-31,2.6,SK,.8)}
  else if(kind=='bow'){limb([-2,-32,-15,-33,-30,-34],5.4,up);dot(-31,-34,2.6,SK,.8);path('M-22 -66 Q-30 -66 -28 -57 Q-26 -50 -33 -44 Q-36 -34 -33 -25 Q-26 -19 -28 -11 Q-30 -3 -22 -3',null,3,'#3a2415');L([-22,-66,-3,-34.6,-22,-3],.8);L([0,-34.4,-46,-34.4],1.3);path('M-46 -34.4 L-41 -36.6 L-41 -32.2Z','#e9e6da',.8);limb([...S,12,-28,-2,-34],6,'#7c8288');dot(-3,-34.4,2.6,SK,.8)}
  else if(kind=='beat'){const u=Math.max(0,Math.sin(ph));limb([-3,-31,-13,-30-u*8,-20,-26-u*20],5.4,up);L([-20,-26-u*20,-31,-20-u*24],2);dot(-31,-20-u*24,2.6,'#b8352a',.9);limb([...S,-6,-20,-19,-22+u*4],5.8,up);L([-19,-22+u*4,-29,-16+u*2],2);dot(-29,-16+u*2,2.6,'#b8352a',.9)}
  else{limb([...S,2,-20,-6,-11],5.8,up);dot(-7,-10,2.7,SK,.9)}x.restore()}
 spc.set(key,c);return c}
// 貼在車板上的圖：毛氈、虎面擋板、後門
const texs={};
function ctex(n){if(texs[n])return texs[n];const c=texs[n]=mk(320,n=='tiger'?320:220),x=c.getContext('2d'),w=320,h=c.height,L=(P,q,col=INKC)=>{x.lineWidth=q;x.strokeStyle=col;x.beginPath();x.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=2)x.lineTo(P[i],P[i+1]);x.stroke()};x.lineCap=x.lineJoin='round';
 if(n=='tiger'){x.fillStyle='#8f2d22';x.fillRect(0,0,w,h);x.lineWidth=16;x.strokeStyle='#3a1d14';x.strokeRect(8,8,w-16,h-16);x.lineWidth=4;x.strokeStyle='#d9a941';x.strokeRect(24,24,w-48,h-48);const P=(d,f,q=6)=>{const p=new Path2D(d);if(f){x.fillStyle=f;x.fill(p)}if(q){x.lineWidth=q;x.strokeStyle='#1c1712';x.stroke(p)}};
  P('M62 96 Q44 44 86 50 Q104 54 112 74 Q160 52 208 74 Q216 54 234 50 Q276 44 258 96 Q284 150 262 206 Q236 272 160 280 Q84 272 58 206 Q36 150 62 96Z','#d99a3c');for(const m of[1,-1]){x.save();if(m<0){x.translate(w,0);x.scale(-1,1)}P('M66 118 Q86 116 98 128 M56 150 Q80 146 92 158 M62 184 Q82 178 94 186','',9);P('M92 116 Q112 92 144 112','',11);P('M96 140 Q118 116 142 140 Q118 160 96 140Z','#f6eed8',5);x.fillStyle='#1c1712';x.beginPath();x.arc(122,139,9,0,TAU);x.fill();P('M140 206 Q104 196 92 222 M140 214 Q108 212 100 238','',3);P('M112 236 L122 264 L134 240Z','#f6eed8',4);x.restore()}
  P('M142 74 L178 74 M136 90 L184 90 M160 62 L160 108','',9);P('M138 176 Q160 166 182 176 Q178 198 160 200 Q142 198 138 176Z','#5c2a1c',5);P('M160 200 L160 216 M104 232 Q132 206 160 216 Q188 206 216 232 Q160 252 104 232Z','#b8352a',5)}
 else if(n=='door'){x.fillStyle='#7a4a2c';x.fillRect(0,0,w,h);for(let i=1;i<8;i++)L([i*40,0,i*40,h],2,'rgba(30,18,8,.6)');x.fillStyle='#9a3a2b';x.fillRect(84,22,152,198);x.lineWidth=6;x.strokeStyle=INKC;x.strokeRect(84,22,152,198);L([160,22,160,220],5);for(const a of[100,176])for(let j=0;j<4;j++)for(let i=0;i<3;i++){x.fillStyle='#d9a941';x.beginPath();x.arc(a+6+i*18,46+j*44,5,0,TAU);x.fill()}}
 else{x.fillStyle=n=='felt2'?'#b7a37d':'#c8b48b';x.fillRect(0,0,w,h);sd=n=='felt2'?5:9;for(let i=0;i<900;i++){x.strokeStyle=`rgba(${R()<.5?'80,60,34':'240,228,198'},.28)`;x.lineWidth=1.3;const a=R()*w,b=R()*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+R()*12-6,b+R()*8-4);x.stroke()}
  // 毛氈一塊塊縫在紅漆木框上
  x.setLineDash([9,8]);for(const a of[107,213]){L([a-4,16,a-4,h-16],2.6,'#6b4e2c');L([a+4,16,a+4,h-16],2.6,'#6b4e2c')}L([10,118,w-10,118],2.6,'#6b4e2c');x.setLineDash([]);x.fillStyle='#8f2d22';x.fillRect(0,0,w,17);x.fillRect(0,h-13,w,13);x.fillRect(0,0,11,h);x.fillRect(w-11,0,11,h);x.lineWidth=2.4;x.strokeStyle=INKC;x.strokeRect(11,17,w-22,h-30);for(let i=0;i<10;i++){const a=22+i*31;L([a,9,a+7,30],3.4,'#e8dcb8');L([a+7,9,a,30],3.4,'#e8dcb8')}}
 return c}
let SC=null;// 目前投影 {cx,cy,k,th,ph,list}
const setCam=(cx,cy,k,th,pi)=>SC={cx,cy,k,ct:Math.cos(th),st:Math.sin(th),sp:Math.sin(pi),cp:Math.cos(pi),q:[]};
const PJ=(x,y,z)=>[SC.cx-(x*SC.ct-z*SC.st)*SC.k,SC.cy+(x*SC.st+z*SC.ct)*SC.sp*SC.k-y*SC.cp*SC.k],DP=(x,z)=>x*SC.st+z*SC.ct;
const put3=(d,f)=>SC.q.push([d,f]),flush3=()=>{SC.q.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());SC.q=[]};
function man(kind,x,z,o={}){const y=o.y||0,h=o.h===undefined?0:o.h,dx=-Math.cos(h)*SC.ct+Math.sin(h)*SC.st,dir=o.dir||(dx<=.001?-1:1),mv=kind=='horse'||kind=='pull'||kind=='push'||kind=='run'||kind=='beat',fr=mv?((Math.floor((o.t||0)*(kind=='horse'?13:8))%8)+8)%8:0,s=SC.k*1.65/100,v=o.v===undefined?Math.abs(Math.round(x*3.1+z*5.3))%3:o.v,B=BOX[kind]||BOX.p;put3(o.D0===undefined?DP(x,z):o.D0+.02+DP(x,z)*1e-4,()=>{const[X,Y]=PJ(x,y,z);g.globalAlpha=o.a===undefined?1:o.a;if(!y){g.fillStyle='rgba(60,45,25,.16)';g.beginPath();g.ellipse(X,Y,(kind=='horse'?56:18)*s,(kind=='horse'?14:7)*s,0,0,TAU);g.fill()}g.drawImage(fig(kind,fr,dir,o.tone||'l',v),X-B[0]*s-(dir>0?(B[2]-2*B[0])*s*0:0),Y-B[1]*s,B[2]*s,B[3]*s);g.globalAlpha=1})}
// 一輛車。x,z 位置；h 車頭方向；o:{roll,crew,fire,beat,pull,push,t,plain}
function cart(x0,z0,h,o={}){const c=Math.cos(h),s=Math.sin(h),W3=(x,y,z)=>[x0+x*c-z*s,y,z0+x*s+z*c],Q=(p,f)=>{const a=p.reduce((r,q)=>r+DP(q[0],q[2]),0)/p.length;put3(f.rk===undefined?a+(f.dd||0):D0+f.rk*1e-2+a*1e-4,()=>f(p.map(q=>PJ(...q))))},D0=DP(x0,z0),A=o.a===undefined?1:o.a,lw=Math.max(.8,SC.k*.026);
 const quad=(P,col,ex,dd,rk)=>{const f=p=>{g.globalAlpha=A;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=col;g.fill();g.lineWidth=lw;g.lineJoin='round';g.strokeStyle=INKC;g.stroke();if(typeof ex=='string'){const T=ctex(ex);g.save();g.transform((p[1][0]-p[0][0])/T.width,(p[1][1]-p[0][1])/T.width,(p[3][0]-p[0][0])/T.height,(p[3][1]-p[0][1])/T.height,p[0][0],p[0][1]);g.drawImage(T,0,0);g.restore()}else ex&&ex(p);g.lineWidth=lw;g.strokeStyle=INKC;g.stroke();g.globalAlpha=1};f.dd=dd;f.rk=rk;Q(P.map(q=>W3(...q)),f)};
 const line=(a,b,w,col,n=1,dd=0,rk)=>{for(let i=0;i<n;i++){const L=(u,j)=>a[j]+(b[j]-a[j])*u,P=[0,1].map(e=>W3(...[0,1,2].map(j=>L((i+e)/n,j)))),f=p=>{g.globalAlpha=A;g.lineWidth=w*SC.k;g.lineCap='round';g.strokeStyle=col;g.beginPath();g.moveTo(...p[0]);g.lineTo(...p[1]);g.stroke();g.globalAlpha=1};f.dd=dd;f.rk=rk;Q(P,f)}};
 const y0=.72,y1=2.05,V3=[[1.95,0],[1,.8],[-1.3,.8],[-1.3,-.8],[1,-.8]];
 quad(V3.map(([a,b])=>[a,y0,b]),'#4c3d28',null,0,0);
 V3.forEach(([a,b],i)=>{const[d,e]=V3[(i+1)%5];const back=i==2,m=W3((a+d)/2,0,(b+e)/2),mc=W3(.1,0,0),near=DP(m[0],m[2])>DP(mc[0],mc[2]);quad([[a,y1,b],[d,y1,e],[d,y0-.12,e],[a,y0-.12,b]],FELT[i%3],back?'door':i==0||i==4?'felt':'felt2',0,near?3:1)});
 for(const z of[-1,1]){const R=1.02,n=36,P=[];for(let i=0;i<n;i++){const a=i/n*TAU;P.push([-.15+Math.cos(a)*R,R+Math.sin(a)*R,z])}quad(P,'#5f4327',p=>{const C=[p.reduce((a,q)=>a+q[0],0)/n,p.reduce((a,q)=>a+q[1],0)/n],I=u=>p.map(q=>[C[0]+(q[0]-C[0])*u,C[1]+(q[1]-C[1])*u]),pl=r=>{g.beginPath();r.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath()},off=((o.roll||0)/TAU*n%n+n)%n,at2=(e,u)=>{const j=e|0,f=e-j,a=p[j%n],b=p[(j+1)%n];return[C[0]+(a[0]+(b[0]-a[0])*f-C[0])*u,C[1]+(a[1]+(b[1]-a[1])*f-C[1])*u]};
  pl(I(.83));g.fillStyle='#cfbb8e';g.fill();g.lineWidth=lw;g.stroke();for(let i=0;i<18;i++){const e=(off+i*2)%n;for(const[w,c]of[[SC.k*.062,INKC],[SC.k*.034,'#8a6234']]){g.beginPath();g.moveTo(...at2(e,.2));g.lineTo(...at2(e,.83));g.lineWidth=w;g.strokeStyle=c;g.stroke()}g.fillStyle='#d9c594';const q=at2((e+1)%n,.915);g.beginPath();g.arc(q[0],q[1],SC.k*.026,0,TAU);g.fill()}
  for(const[u,c]of[[.27,'#6b4a2a'],[.18,'#b8893f'],[.09,'#2b2420']]){pl(I(u));g.fillStyle=c;g.fill();g.lineWidth=lw;g.strokeStyle=INKC;g.stroke()}pl(p)},.25)}
 // 車轅與擋板
 const sl=o.camp?2.4:5.5;for(const z of[-.36,.36])line([1.5,.8,z],[sl,.8,z],.1,'#5d4526',o.camp?2:7);line([sl-.2,.8,-.7],[sl-.2,.8,.7],.1,'#5d4526');
 if(!o.camp)quad([[5.7,1.95,-1],[5.7,1.95,1],[5.7,.25,1],[5.7,.25,-1]],'#8f2d22','tiger');
 // 七支槍，裝在車上緣，朝前朝後
 const sp=(a,b)=>{const col=o.hot=='spear'?'#d5452f':'#3c2d1a';line(a,b,.085,INKC,3,.3);line(a,b,.05,col=='#3c2d1a'?'#7a4a2a':col,3,.301);const e=a.map((q,j)=>q+(b[j]-q)*1.16),f=p=>{const[m,n]=p,dx=n[0]-m[0],dy=n[1]-m[1],l=Math.hypot(dx,dy)||1,u=[dx/l,dy/l],nx=-u[1]*SC.k*.075,ny=u[0]*SC.k*.075;g.globalAlpha=A;g.fillStyle='#b8352a';g.strokeStyle=INKC;g.lineWidth=lw*.7;g.beginPath();const d=u[0]<0?1:-1,T=(a,b)=>[m[0]+a*d*SC.k,m[1]+b*SC.k];g.moveTo(...T(-.04,-.02));g.quadraticCurveTo(...T(-.1,.14),...T(-.04,.27));g.lineTo(...T(.05,.2));g.lineTo(...T(.12,.3));g.lineTo(...T(.17,.2));g.quadraticCurveTo(...T(.2,.06),...T(.1,0));g.closePath();g.fill();g.stroke();g.fillStyle=o.hot=='spear'?'#ffd0c2':'#e9e6da';g.beginPath();g.moveTo(...m);g.quadraticCurveTo(m[0]+dx*.4+nx,m[1]+dy*.4+ny,...n);g.quadraticCurveTo(m[0]+dx*.4-nx,m[1]+dy*.4-ny,...m);g.fill();g.stroke();g.globalAlpha=1};f.dd=.32;Q([W3(...b),W3(...e)],f)};
 for(const z of[-.62,-.22,.22,.62])sp([1.1-Math.abs(z)*.3,2.12,z],[3.5,2.42,z*1.5]);for(const z of[-.5,0,.5])sp([-1,2.12,z],[-2.9,2.42,z*1.4]);
 if(SC.k>14||o.camp!==1){const F=W3(-1.2,0,-.72);put3(D0+.0205,()=>{const a=PJ(F[0],1,F[2]),b=PJ(F[0],3.95,F[2]),w=SC.k*1.15,h=SC.k*.95,t0=(o.t||0)*3,wv=u=>Math.sin(u*5-t0)*SC.k*.06*u;g.globalAlpha=A;g.lineWidth=SC.k*.075;g.strokeStyle=INKC;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.fillStyle='#b8352a';g.beginPath();g.moveTo(b[0],b[1]+SC.k*.1);const N=8;for(let i=0;i<=N;i++)g.lineTo(b[0]+w*i/N,b[1]+SC.k*.1+wv(i/N));for(let i=0;i<5;i++){const y=b[1]+SC.k*.1+wv(1)+h*(i+.5)/5;g.lineTo(b[0]+w+SC.k*.22,y);g.lineTo(b[0]+w,b[1]+SC.k*.1+wv(1)+h*(i+1)/5)}for(let i=N;i>=0;i--)g.lineTo(b[0]+w*i/N,b[1]+SC.k*.1+h+wv(i/N));g.closePath();g.fill();g.lineWidth=lw;g.stroke();if(SC.k>16){g.fillStyle='#f3e2b8';g.font=`${SC.k*.72}px S9`;g.textAlign='center';g.textBaseline='middle';g.fillText('宋',b[0]+w*.5,b[1]+SC.k*.1+h*.54+wv(.5))}g.globalAlpha=1})}
 const P=(kind,x,z,q={})=>{const w=W3(x,0,z);man(kind,w[0],w[2],{h:q.back?h+Math.PI:h,t:(o.t||0)+x*.7+z,a:A,...q})};
 if(o.crew!==0){const y=1.12;// 車上五人：弓二、弩二、擊鼓一，加一張牀子弩
  if(!o.camp||SC.k>22){line([-.1,2.05,0],[1.6,2.2,0],.12,'#6b4a25',2,0,2);const n=8;for(let i=0;i<n;i++){const f=e=>{const z=-1.05+2.1*e/n;return[1.42-z*z*.55+(Math.abs(z)>.85?(Math.abs(z)-.85)*1.4:0),2.18,z]};line(f(i),f(i+1),.08,INKC,1,0,2)}line([1.08,2.18,-1.05],[.3,2.16,0],.022,INKC,1,0,2);line([1.08,2.18,1.05],[.3,2.16,0],.022,INKC,1,0,2)}
  P('xbow',.55,-.5,{y,D0});P('xbow',.6,.5,{y,D0});P('bow',-.3,-.52,{y,D0});P('bow',-.25,.52,{y,D0});P('beat',-.85,.05,{y:y+.05,D0,t:o.beat?o.beat:0});
  const w=W3(-1.16+.72,0,.02);put3(D0+.02+(DP(w[0],w[2])+.01)*1e-4,()=>{const[X,Y]=PJ(w[0],2.12,w[2]),r=SC.k*.27;g.globalAlpha=A;g.lineWidth=lw;g.strokeStyle=INKC;g.fillStyle='#9a3a2b';g.beginPath();g.moveTo(X-r*.8,Y-r*.5);g.quadraticCurveTo(X-r*1.2,Y+r*.1,X-r*.8,Y+r*.8);g.lineTo(X+r*.8,Y+r*.8);g.quadraticCurveTo(X+r*1.2,Y+r*.1,X+r*.8,Y-r*.5);g.closePath();g.fill();g.stroke();g.fillStyle='#ecdcb4';g.beginPath();g.ellipse(X,Y-r*.5,r*.82,r*.36,0,0,TAU);g.fill();g.stroke();g.fillStyle='#d9a941';for(let i=0;i<7;i++){g.beginPath();g.arc(X-r*.8+i*r*.267,Y-r*.16+Math.sin(i/6*Math.PI)*r*.2,r*.06,0,TAU);g.fill()}g.globalAlpha=1})}
 return{P,W3}}
const pullPos=[[5,-.75],[5,.75],[4.1,-.78],[4.1,.78],[3.2,-.8],[3.2,.8],[4.55,0]],pushPos=[[-1.95,-.55],[-1.95,0],[-1.95,.55],[-2.7,-.6],[-2.7,0],[-2.7,.6],[-3.4,0]],backPos=[[-2.1,-.9],[-2.1,-.3],[-2.1,.3],[-2.1,.9],[-2.8,-.6],[-2.8,0],[-2.8,.6]],armPos=[[1.6,1.9],[0,1.95],[-1.6,1.9],[1.6,-1.9],[0,-1.95],[-1.6,-1.9]];
const mix=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
function gun(x,z,x2,z2,u,col=INKC,y0=2.3){if(u<=0||u>=1)return;const p=e=>{const q=clamp(e,0,1);return PJ(lerp(x,x2,q),lerp(y0,1.1,q)+Math.sin(q*Math.PI)*1.1,lerp(z,z2,q))};const a=p(u-.06),b=p(u);g.lineCap='round';g.lineWidth=Math.max(1.6,SC.k*.06);g.strokeStyle=col;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}
function ground(x,y,w,h){for(let i=0;i<46;i++){const a=(i*137.5)%w,b=(i*89.3)%h;g.strokeStyle='rgba(90,75,40,.33)';g.lineWidth=1.6;g.beginPath();for(const d of[-5,0,5]){g.moveTo(x+a,y+b);g.lineTo(x+a+d,y+b-8+Math.abs(d)*.4)}g.stroke()}}
/* 場景：n 名稱，u 場內秒數，(cx,cy) 中心，w,h 可用範圍 */
function scene(n,u,cx,cy,w,h,o={}){const ch=Math.min(h,w*1.25);
 if(n=='one'){const k=Math.min(w/10.6,h/(o.big||7.4)),go=o.go?u*.9:0,st=clamp(o.stop||0,0,1);setCam(cx+k*(1.05-.55*eo(st)),cy+k*.35,k,lerp(.38,.5,o.turn||0),.5);const C=cart(0,0,0,{roll:-go/.78,hot:o.hot,t:u,beat:o.beat||0});
  pullPos.forEach((p,i)=>{const q=mix(p,[-2.2-(i%3)*.75,1.5+(i/3|0)*.6-(i%2)*.1],eo(st));C.P(st>0&&st<1?'run':st>=1?'stand':'pull',...q,{v:i%3,t:o.go||st>0&&st<1?u+i*.13:0,back:st>0&&st<1})});
  pushPos.forEach((p,i)=>C.P(st>=1?'stand':'push',...p,{v:(i+1)%3,t:o.go?u+i*.17:0}));armPos.forEach((p,i)=>C.P('spear',...p,{t:0}));flush3();return}
 if(n=='line'){// 三輛並列，每道縫隙五十人
  const k=Math.min(w/16.5,h/18.5);setCam(cx-k*2.2,cy+k*1.1,k,1.02,.62);const sp=3.25,go=o.charge,beat=o.beat;
  for(let i=-1;i<=1;i++){const C=cart(0,i*sp,0,{t:u,beat:beat?u+i:0,camp:1});backPos.forEach(p=>C.P('stand',p[0]-.1,p[1]*.8))}
  const f=o.fill===undefined?1:o.fill;for(const gp of[-1.5,-.5,.5,1.5]){const wide=Math.abs(gp)>1,z=gp*sp;for(let i=0;i<50;i++){const r=i/3|0,c=i%3;if(i/50>f)break;man(r<2?'spear':i%4==1?'xbow':'spear',1.3-r*.72,z+(c-1)*.5,{a:wide?.92:1})}}
  if(go!==undefined)for(let i=0;i<9;i++){const row=i%3,z=(i-4)*1.25,st=i*.12,a=go-st,hit=2.6+row*.25;let x=13-Math.min(a,hit)*3.0+row*1.2,back=a>hit+.3;if(back)x+=(a-hit-.3)*4.2;if(a<0)x=13+row*1.2-a*3;const fall=o.shot&&i%4==1&&a>1.7;if(fall){const v=a-1.7,p=PJ(13-1.7*3+row*1.2,0,z);if(v<4){put3(DP(8+row,z)-.2,()=>{g.save();g.globalAlpha=1-v/4;g.translate(p[0],p[1]);g.rotate(Math.min(1.4,v*4));const s=k*1.65/100;g.drawImage(fig('horse',2,1,'d',0),-BOX.horse[0]*s,-BOX.horse[1]*s,BOX.horse[2]*s,BOX.horse[3]*s);g.restore()})}}else man('horse',x,z,{v:i%3,h:back?0:Math.PI,t:u+i*.3,tone:'d',a:clamp((22-x)/5,0,1)})}
  if(o.out)for(let i=0;i<5;i++){const x=-13+Math.max(0,o.out-i*.15)*3.3;man('horse',x,(i<3?-2.45*sp-(i%3)*1.4:2.45*sp+(i%2)*1.4),{t:u+i*.2,tone:'r',v:i%3,a:clamp(o.out*2,0,1)*clamp((10-x)/3,0,1)})}
  flush3();if(o.shot){const cy2=1.5;for(let i=0;i<14;i++){const s=((u*.9+i*.07)%cy2)/.75;gun(1,(i%3-1)*sp+((i*7%5)-2)*.25,9+i%4,(i-7)*.75,s,i%2?INKC:RED)}}return}
 if(n=='camp'){const k=Math.min(w/24,h/22);setCam(cx,cy,k,.5,.72);const R=5.6,cl=eo((o.close===undefined?9:o.close)/2.2);
  for(let s=0;s<4;s++){const a=s*Math.PI/2;for(let i=-1;i<=1;i++){const d=lerp(11,R,cl),x=Math.cos(a)*d-Math.sin(a)*i*3.1,z=Math.sin(a)*d+Math.cos(a)*i*3.1;cart(x,z,a,{camp:1,a:clamp(cl*1.6,0,1),t:u,beat:u})}for(let i=0;i<7;i++){const d=R-2.2,q=(i-3)*.8;man(i%2?'spear':'xbow',Math.cos(a)*d-Math.sin(a)*q,Math.sin(a)*d+Math.cos(a)*q,{h:a,a:cl})}}
  for(let i=0;i<20;i++){man('stand',(i%5-2)*.8,((i/5|0)-1.5)*.8,{dir:i%2?1:-1,a:cl})}for(let i=0;i<2;i++)man('horse',-.6+i*1.6,2.3,{tone:'r',v:i%3,a:cl,dir:-1});
  for(let i=0;i<9;i++){const a=u*.42+i/9*TAU;man('horse',Math.cos(a)*10.8,Math.sin(a)*10.4,{v:i%3,h:a+Math.PI/2,t:u+i,tone:'d',a:clamp((o.close??9)-1.8,0,1)})}flush3();return}
 if(n=='rout'){const k=Math.min(w/31,h/17);setCam(cx,cy,k,.24,.62);const hit=o.hit||0,mv=Math.min(u,2.2)*.8;
  for(let i=-1;i<=1;i++){const x=i*8.6+mv-1.5,C=cart(x,0,0,{roll:-mv/.78,t:u,crew:hit>1.6?0:1});const f=Math.max(0,hit-.7-Math.abs(i)*-.15);pullPos.concat(pushPos).forEach((p,j)=>{if(f<=0){C.P(j<7?'pull':'push',...p,{v:j%3,t:hit>0?0:u+j*.2});return}const s=j%2?1:-1,sp=2.1+(j*37%10)/9;C.P('run',p[0]+(j%3-1)*f*.8,p[1]+s*f*sp,{v:j%3,t:u+j*.3,dir:j%3?1:-1,a:clamp(1.4-f*.24,0,1)})})}
  for(let e=0;e<2;e++)for(let i=0;i<6;i++){const s=e?-1:1,d=20-Math.min(hit*5.2,8.2)+(i%3)*1.7;if(hit>0)man('horse',s*d+(e?-1:.6),((i/3|0)-.5)*3.4+(i%3-1)*.9,{v:i%3?0:2,h:e?0:Math.PI,t:u+i*.3,tone:'d',a:clamp(hit*2,0,1)})}
  flush3()}}
/* ---------- 時間表 ---------- */
const CAP2=[[0,'','','推車、拉車的人，\n會不會被自己的槍刺到？'],
[5,'上置七槍，以為前後二拒','郭固，頁 15（槍的高度是推想）','槍裝在車上，槍頭朝外，\n從推車的人頭上伸出去。'],
[12,'前轅置蒙□一，以障牽車者','郭固，頁 15','車前的長木上立一面擋板，\n護住前面拉車的人。'],
[18.5,'前挽後推十四人','郭固，頁 15','推車的人在車後面，\n有車身替他們擋。'],
[24.5,'行止挾轅以為駐隊','郭固，頁 15（退到車後是推想）','騎兵來了就停車列隊。\n拉車的人放手，退到車後。'],
[31.5,'兩車之間，用人五十','郭固，頁 15','車和車相隔不到五尺，\n每道縫隙有五十人守著。'],
[39,'賊至，擊鼓為節以射之','吳淑，頁 11','騎兵衝過來，\n車上的人聽鼓聲一起放箭。'],
[47,'敵不能犯，必當散去，乃出騎兵擊之','吳淑，頁 11','敵人衝不進來，退走了，\n再放自己的騎兵去追。'],
[54,'布為方陣，四面皆然','吳淑，頁 10（躲在中間是推想）','怕敵人繞到背後，就四面圍起來。\n推車的人躲在中間。'],
[62.5,'一旦遇倉卒，皆委而走','宗澤的軍隊，頁 21','真的打仗時，車還在路上就被夾擊。\n推車的人沒地方躲，丟下車逃了。'],
[71,'','','戰車要停好、圍好才有用。\n還在路上走的時候，最危險。']],END2=77;
const EV2=[[5.4,()=>hit(190,.12,.35)],[12.4,()=>hit(160,.15,.4)],[24.8,()=>bell(330,.8,.14)],...[31.8,32.6,33.4].map(a=>[a,()=>hit(200,.12,.3)]),...[39.4,40.2,41,41.8,42.6,43.4,44.2,45].map(a=>[a,()=>hit(85,.4,.8)]),...[40.4,41.6,42.8,44].map(a=>[a,()=>hit(1500,.12,.25,'bandpass')]),[47.6,()=>hit(330,.5,.3)],[55.8,()=>hit(180,.3,.4)],[65,()=>hit(140,.8,.5)],[66,()=>hit(260,.4,.35)],[71.3,()=>bell(196,2,.16)]];
function drawFilm2(){FS=FILM.T<31.5?2.6:1.3;const T=FILM.T,ci=CAP2.reduce((a,c,i)=>T>=c[0]?i:a,0),C=CAP2[ci],ce=CAP2[ci+1]?CAP2[ci+1][0]:END2+9,u=T-C[0],top=128,bot=H-200,cx=W/2,cy=(top+bot)/2,w=Math.min(W,1160),h=bot-top;
 g.setTransform(S*D,0,0,S*D,0,0);g.globalAlpha=1;g.drawImage(TX.cream,-2,-2,W+4,H+4);const wet=seg(T,62.5,63.3);if(wet){g.globalAlpha=wet*.6;g.drawImage(TX.mist,-2,-2,W+4,H+4);g.globalAlpha=1}
 g.globalAlpha=.5;hills.forEach((m,i)=>g.drawImage(m,-120+i*80,top-40+i*26,W+240,150));g.globalAlpha=1;ground(0,top+30,W,h-20);
 if(ci<=3)scene('one',T,cx,cy+h*.1,w,h,{go:1,hot:ci==1?'spear':ci==2?'board':'',turn:seg(T,5,20)});
 else if(ci==4)scene('one',T,cx,cy+h*.1,w,h,{go:u<.6,turn:1,stop:seg(u,.9,3)});
 else if(ci==5)scene('line',T,cx,cy,w,h,{fill:seg(u,.6,5)});
 else if(ci==6)scene('line',T,cx,cy,w,h,{charge:u*.72,shot:u>1.2,beat:1});
 else if(ci==7)scene('line',T,cx,cy,w,h,{charge:5.76+u,out:Math.max(.01,u-.6)});
 else if(ci==8)scene('camp',T,cx,cy,w,h,{close:u});
 else scene('rout',ci==9?u:8.5+u*0,cx,cy,w,h,{hit:ci==9?Math.max(0,u-2.2):6.3});
 // 指出人在哪裡
 const ring=(x,z,r)=>{const p=PJ(x,.8,z);g.strokeStyle=RED;g.lineWidth=4;g.setLineDash([9,8]);g.beginPath();g.ellipse(p[0],p[1],r*SC.k,r*SC.k*.62,0,0,TAU);g.stroke();g.setLineDash([])};
 if(ci==2)ring(4.3,0,2);if(ci==3)ring(-2.6,0,1.6);if(ci==4&&u>3.2)ring(-2.7,1.3,2);
 const a=seg(T,C[0],C[0]+.5)*(1-seg(T,ce-.3,ce)),q=C[1],z=Math.min(36,(W-30)/Math.max(1,q.length));g.textAlign='center';g.textBaseline='middle';g.globalAlpha=a;g.fillStyle='#3a3125';g.font=`${z}px S9`;g.fillText(q,cx,62);g.fillStyle='#6d5a3c';g.font='19px S6';g.fillText(C[2],cx,100);
 const L=C[3].split('\n'),zz=Math.min(33,(W-24)/Math.max(...L.map(s=>s.length)));g.fillStyle='#1a1510';g.font=`${zz}px S9`;L.forEach((s,i)=>g.fillText(s,cx,H-142+(i-.5*(L.length-1))*zz*1.4));g.globalAlpha=1}
/* ---------- 圖版（輸出成圖片用） ---------- */
function plate(n){FS=n==1?3.4:2.6;const cw=cv.width,ch=cv.height;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(TX.cream,0,0,cw,ch);const k=cw/1600;g.scale(k,k);const h=ch/k;g.strokeStyle=INKC;g.lineWidth=5;g.strokeRect(22,22,1556,h-44);g.lineWidth=1.4;g.strokeRect(32,32,1536,h-64);
 const tx=(s,x,y,z,col=INKC,f='S9',al='center')=>{g.font=`${z}px ${f}`;g.fillStyle=col;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)};
 if(n==1){tx('想像中的郭固戰車',800,84,50);tx('一車二十五人',800,136,28,'#5b4d38');ground(60,300,1480,650);scene('one',0,800,605,1330,900,{turn:.4,big:6.6});
  const lab=(x,y,t,s,X,Y,Z,al='left')=>{const p=PJ(X,Y,Z);g.strokeStyle=RED;g.lineWidth=2.4;g.beginPath();Math.abs(p[1]-y)<75?g.moveTo(x-128,y+14):g.moveTo(x,y+(p[1]>y?44:-26));g.lineTo(...p);g.stroke();g.fillStyle=RED;g.beginPath();g.arc(...p,6,0,TAU);g.fill();tx(t,x,y,30,INKC,'S9','center');tx(s,x,y+32,20,'#5b4d38','S6','center')};
  lab(230,230,'前面四支槍','「上置七槍，以為前後二拒」',3.5,2.42,-.3);lab(680,220,'牀子弩一張','「箱置牀子弩一」',1.35,2.2,-.4);lab(1362,200,'車上五人','兩人用弓、兩人用弩、一人敲鼓',-.75,2.75,.05);lab(1452,318,'後面三支槍','從推車的人頭上伸出去',-2.62,2.375,.68);
  lab(200,930,'擋板','「前轅置蒙□一，以障牽車者」',5.7,.9,.5);lab(500,930,'前面拉車的人','躲在擋板後面',4.1,.6,.8);lab(790,930,'毛氈','「以備矢石火箭」',1.5,1.15,.4);lab(1080,930,'拿兵器的六人','走在車的兩旁',0,.7,1.95);lab(1380,930,'後面推車的人','有車身替他們擋',-2.6,.7,.5);
  tx('「」裡是方震華〈以車抗騎〉頁 15 引郭固〈車陣法〉的原文，□是缺字。',800,h-88,21,'#5b4d38','S6');tx('七槍分成前四後三、槍比人高、前後各七人、六人走在兩旁、虎面和旗子都是推想，衣甲、車輪仿宋代樣式。',800,h-56,21,'#5b4d38','S6')}
 else{tx('戰車怎麼打仗',800,82,50);[['一、行軍','十四人拉車、推車，六人拿兵器走在旁邊。','郭固，頁 15','one',{turn:.4},0],['二、停車、列陣、放箭','車隔五尺，縫隙站五十人。聽鼓聲放箭。','郭固，頁 15；吳淑，頁 11','line',{charge:2.5,shot:1,beat:1},41],['三、圍成四面','推車的人和馬在中間。敵人退了，才放騎兵去追。','吳淑，頁 10–11','camp',{},6],['四、最怕走在路上被夾擊','宗澤的車來不及圍好，推車的人丟下車逃了。','《三朝北盟會編》，頁 21','rout',{hit:1.9},5]].forEach(([a,b,c,s,o,u],i)=>{const x=56+(i%2)*750,y=128+(i>>1)*((h-190)/2),w=738,hh=(h-190)/2-14;g.save();g.beginPath();g.rect(x,y,w,hh);g.clip();if(i==3){g.globalAlpha=.55;g.drawImage(TX.mist,x,y,w,hh);g.globalAlpha=1}ground(x,y+120,w,hh-120);scene(s,u,x+w/2,y+hh/2+(i==0?84:52),w,hh-128,o);g.restore();g.strokeStyle=INKC;g.lineWidth=3;g.strokeRect(x,y,w,hh);g.fillStyle='rgba(239,228,200,.9)';g.fillRect(x+2,y+2,w-4,104);tx(a,x+20,y+32,33,i==3?RED:INKC,'S9','left');tx(c,x+w-18,y+32,18,'#6d5a3c','S6','right');tx(b,x+20,y+77,25,INKC,'S6','left')});
  tx('根據方震華〈以車抗騎〉引文畫的想像圖。郭固和吳淑說的都是計畫，沒有真正用過；第四格是真的發生過的敗仗。',800,h-44,21,'#5b4d38','S6')}}
