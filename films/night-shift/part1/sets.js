// ---------- sets: bright cartoon night shop. Coordinates are shared with shots.js (doors 520-1420 x 170-710, floor line 708) ----------
const C={wall:'#ffd77a',wall2:'#ffcf66',mint:'#35a883',mint2:'#1f7f60',peach:'#ff8f4a',floor:'#ffeec2',floor2:'#f7dc9c',metal:'#dfe6f5',glass:'#d2f0fb',night0:'#1a1650',night1:'#332a7a',night2:'#6a4ea0',wood:'#d9974f',wood2:'#b5703f'};
const GOODS=['#f2545b','#ffb52e','#3fb57f','#3f8fe6','#ff7eb6','#9a6be8','#ffe14a'];
// LT = time since the cut, RT = time at 24 fps (the drawings step on 12s). The camera never stands still: slow drift and a small punch on each cut.
let LT=9,RT=0;
function cam(x,cx=960,cy=540,z=1,r=0,sh=0){const s=shake(RT,sh?sh*.8:3,sh?2:.22),p=1+.055*Math.exp(-LT*8)*Math.cos(LT*16)+.012*Math.sin(RT*.5);x.translate(960+s[0],540+s[1]);x.rotate(r+Math.sin(RT*.4)*.004);x.scale(z*p*1.01,z*p*1.01);x.translate(-cx,-cy);}
const RR=(x,X,Y,w,h,r,f,lw=5,st)=>{x.beginPath();x.roundRect(X,Y,w,h,r);fillStroke(x,f,lw,st);};
const glow=(x,X,Y,r,col,a)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2);};
function nightSky(x,x0,y0,w,h){const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,C.night0);g.addColorStop(.6,C.night1);g.addColorStop(1,C.night2);x.fillStyle=g;x.fillRect(x0,y0,w,h);}
const twinkle=(x,X,Y,r,i)=>{const a=.35+.45*Math.sin(GT*1.3+i*1.9)**2;if(i%5==0){x.save();x.globalAlpha=a;x.beginPath();x.moveTo(X,Y-r*2.6);x.quadraticCurveTo(X,Y,X+r*2.6,Y);x.quadraticCurveTo(X,Y,X,Y+r*2.6);x.quadraticCurveTo(X,Y,X-r*2.6,Y);x.quadraticCurveTo(X,Y,X,Y-r*2.6);x.fillStyle='#fff6d8';x.fill();x.restore();}else{circle(x,X,Y,r*.8);x.fillStyle=`rgba(255,250,230,${a})`;x.fill();}};
// soft round-topped buildings with warm windows
function building(x,X,Y,w,h,col,i,win=1){const R=rng(i*13+5);x.beginPath();x.roundRect(X,Y-h,w,h+40,[i%3==0?w*.3:14,i%3==1?w*.3:14,0,0]);x.fillStyle=col;x.fill();if(i%4==2){x.fillRect(X+w*.45,Y-h-34,6,40);circle(x,X+w*.45+3,Y-h-36,6);x.fillStyle=Math.sin(GT*2+i)>.2?'#ff9fae':'#a0728f';x.fill();}for(let r=0;r<Math.floor(h/46);r++)for(let k=0;k<3;k++)if(R()<.34*win){x.beginPath();x.roundRect(X+w*.18+k*w*.24,Y-h+30+r*46,w*.13,22,5);x.fillStyle=R()<.7?'rgba(255,224,160,.75)':'rgba(255,190,200,.6)';x.fill();}}
function outside(x,o={}){nightSky(x,510,160,920,420);const S=rng(77);for(let i=0;i<34;i++)twinkle(x,520+S()*900,180+S()*210,1.6+S()*1.6,i);
 for(let i=0;i<9;i++){const R=rng(i*7+3);building(x,500+i*108,690,92+R()*34,190+R()*170,'#2b2570',i,.7);}for(let i=0;i<8;i++){const R=rng(i*11+8);building(x,520+i*122,700,80+R()*40,90+R()*90,'#3f3688',i+20,1);}
 x.fillStyle='#4a4290';x.fillRect(510,640,920,90);x.fillStyle='#6a5cb0';x.fillRect(510,640,920,8);
 if(o.lamp!==0){x.fillStyle='#1d1a3c';x.beginPath();x.roundRect(1290,300,11,350,5);x.fill();x.beginPath();x.arc(1276,302,20,Math.PI,0);x.lineWidth=9;x.strokeStyle='#1d1a3c';x.stroke();glow(x,1256,322,190,'255,226,160',.55);circle(x,1256,318,17);x.fillStyle='#fff3c8';x.fill();ellipse(x,1256,660,130,18);x.fillStyle='rgba(255,226,160,.28)';x.fill();}
 const n=Math.round((o.crowd||0)*13),q=rng(5);for(let i=0;i<n;i++){const a=(i*5)%13;sil(x,540+a*72,770+q()*20,330+q()*60,i,i%2?'#1d1850':'#161240');}
 (o.front||[]).forEach(z=>Z(x,z[0],z[1]||830,Object.assign({s:520,v:z[2]||0},z[3]||{})));}
function handsOn(x,a=1){x.save();x.globalAlpha=a*.85;for(const[X,Y,r]of[[620,330,-.3],[700,470,.2],[1300,340,.1],[1250,500,.4],[840,280,.1],[1090,300,-.3]]){x.save();x.translate(X,Y+Math.sin(GT*1.3+X)*6);x.rotate(r);x.fillStyle='#b9dd9f';for(let k=-1;k<3;k++){x.save();x.rotate((k-.5)*.36);x.beginPath();x.roundRect(-9,-50,18,40,9);x.fill();x.restore();}x.beginPath();x.ellipse(0,0,27,26,0,0,7);x.fill();x.fillStyle='#93bd78';ellipse(x,0,5,12,9);x.fill();for(let k=-1;k<3;k++){x.save();x.rotate((k-.5)*.36);circle(x,0,-41,5);x.fill();x.restore();}x.restore();}x.restore();}
// one product on a shelf; X,Y = bottom left, w x h box
function goods(x,X,Y,w,h,k){const c=GOODS[k%7],t=(k*5+(k>>1))%4,lw=3.2;if(t==0){RR(x,X+w*.06,Y-h*.9,w*.88,h*.9,9,c,lw);x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.roundRect(X+w*.2,Y-h*.62,w*.6,h*.3,5);x.fill();}
 else if(t==1){x.beginPath();x.moveTo(X+w*.1,Y);x.lineTo(X+w*.04,Y-h*.78);x.quadraticCurveTo(X+w*.5,Y-h*.9,X+w*.96,Y-h*.78);x.lineTo(X+w*.9,Y);x.closePath();fillStroke(x,c,lw);line(x,X+w*.12,Y-h*.68,X+w*.88,Y-h*.68,2.5,'rgba(255,255,255,.8)');star5(x,X+w*.5,Y-h*.34,w*.17,0,'#fff6d8');}
 else if(t==2){RR(x,X+w*.3,Y-h,w*.4,h*.25,4,'#fff',lw);RR(x,X+w*.14,Y-h*.8,w*.72,h*.8,[13,13,6,6],c,lw);x.fillStyle='rgba(255,255,255,.75)';x.fillRect(X+w*.16,Y-h*.46,w*.68,h*.2);}
 else{RR(x,X+w*.1,Y-h*.55,w*.8,h*.55,[5,5,12,12],c,lw);RR(x,X+w*.04,Y-h*.66,w*.92,h*.14,5,'#fff',lw);circle(x,X+w*.5,Y-h*.25,w*.14);x.fillStyle='rgba(255,255,255,.8)';x.fill();}}
function plant(x,X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);for(const[a,l]of[[-.9,70],[-.45,95],[0,108],[.45,92],[.9,68]]){x.save();x.rotate(a+Math.sin(GT*.9+a*3)*.03);x.beginPath();x.moveTo(0,-34);x.quadraticCurveTo(-24,-34-l*.5,0,-34-l);x.quadraticCurveTo(24,-34-l*.5,0,-34);fillStroke(x,a%.9?'#4fbf6a':'#35a050',4);x.restore();}path(x,[[-34,-44],[34,-44],[26,4],[-26,4]]);fillStroke(x,'#ff8f4a',5);x.restore();}
// interior; o.open 0..1 doors, o.out options for outside, o.behind(x) drawn in the doorway, o.locked, o.hands, o.torch
function store(x,o={}){
 x.fillStyle=C.wall;x.fillRect(-700,-500,3320,1300);x.fillStyle=C.wall2;for(let i=-9;i<33;i++)x.fillRect(i*80,-500,40,1210);
 // pennants and ceiling light
 x.fillStyle=C.mint;x.fillRect(-700,108,3320,18);x.fillStyle=C.peach;x.fillRect(-700,126,3320,8);
 for(const X of[245,1690]){glow(x,X,60,330,'255,240,200',.6);RR(x,X-120,18,240,30,15,'#fffbe9',5);}
 // floor: soft checker
 x.fillStyle=C.floor;x.fillRect(-700,706,3320,1000);x.save();x.beginPath();x.rect(-700,706,3320,1000);x.clip();x.fillStyle=C.floor2;const ys=[706,752,812,892,1000,1150,1360,1700];for(let r=0;r<7;r++){const y0=ys[r],y1=ys[r+1],f=y=>.62+(y-706)/470;for(let i=-16;i<16;i++)if((i+r)%2==0){path(x,[[960+i*120*f(y0),y0],[960+(i+1)*120*f(y0),y0],[960+(i+1)*120*f(y1),y1],[960+i*120*f(y1),y1]]);x.fill();}}
 const gl=x.createLinearGradient(0,706,0,960);gl.addColorStop(0,'rgba(255,255,255,.55)');gl.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(520,706,900,254);x.restore();x.fillStyle='#e0a850';x.fillRect(-700,700,3320,12);
 x.save();x.beginPath();x.rect(525,175,890,535);x.clip();outside(x,o.out);if(o.behind)o.behind(x);
 if(o.hands)handsOn(x,o.hands);
 if(o.torch){const[tx,ty,r]=o.torch;for(const[k,a]of[[1,.4],[1.12,.45],[1.25,.6]]){x.beginPath();x.rect(500,150,940,580);x.arc(tx,ty,r*k,0,TAU,true);x.fillStyle=`rgba(28,22,62,${a})`;x.fill('evenodd');}}
 const op=(o.open||0)*215,pane=(X,w)=>{x.fillStyle='rgba(200,225,255,.10)';x.fillRect(X,170,w,540);x.fillStyle='rgba(255,255,255,.10)';path(x,[[X+w*.45,170],[X+w*.72,170],[X+w*.34,710],[X+w*.07,710]]);x.fill();path(x,[[X+w*.8,170],[X+w*.86,170],[X+w*.48,710],[X+w*.42,710]]);x.fill();};
 pane(520,225);pane(1195,225);pane(745-op,225);pane(970+op,225);
 const bar=X=>RR(x,X-9,160,18,560,6,'#f3eef8',4.5);bar(745);bar(1195);bar(745-op);bar(961-op);bar(979+op);bar(1195+op);
 for(const X of[930-op,992+op])RR(x,X,425,17,100,8,'#ffd58a',4.5);
 // paw stickers on the sliding panes
 for(const X of[855-op,1085+op]){x.fillStyle='rgba(255,255,255,.65)';ellipse(x,X,600,19,15);x.fill();for(let k=-1;k<2;k++){circle(x,X+k*15,580-(k?0:6),7);x.fill();}}
 x.restore();
 RR(x,518,168,904,546,16,null,13);RR(x,512,162,916,20,10,'#f3eef8',5);
 if(o.locked){const k=o.locked;x.save();x.translate(970,556-(1-k)*30);x.beginPath();x.arc(0,-14,24,Math.PI,0);x.lineWidth=17;x.strokeStyle=INK;x.stroke();x.lineWidth=8;x.strokeStyle='#e6e3f0';x.stroke();RR(x,-45,-14,90,62,18,'#ffd877',5);for(const u of[-15,15]){circle(x,u,10,4.5);x.fillStyle=INK;x.fill();}x.beginPath();x.arc(0,16,8,.2,Math.PI-.2);x.lineWidth=4;x.strokeStyle=INK;x.stroke();x.restore();}
 // sign
 RR(x,752,22,436,98,34,C.mint,8);RR(x,764,33,412,76,26,null,3,'rgba(255,255,255,.7)');TX(x,'25 น.',905,74,62,'#fff',INK,9);TX(x,'เปิดตลอด',1080,76,34,'#fff3b8',INK,7);
 // door speaker, smiles when it chimes
 const on=SPK==='door';x.save();x.translate(970,146);x.scale(on?1.25+Math.sin(GT*18)*.05:1,on?1.25:1);if(on)glow(x,0,0,90,'255,226,140',.7);RR(x,-36,-20,72,40,18,on?'#ffe58a':'#fff',5);for(const u of[-14,14]){circle(x,u,-3,4);x.fillStyle=INK;x.fill();circle(x,u*1.7,5,4);x.fillStyle='rgba(255,130,140,.55)';x.fill();}x.beginPath();x.arc(0,0,8,.3,Math.PI-.3);x.lineWidth=3.5;x.strokeStyle=INK;x.stroke();if(on)for(const u of[-1,1])for(let k=0;k<2;k++){x.beginPath();x.arc(u*30,0,18+k*13,u>0?-.6:Math.PI-.6,u>0?.6:Math.PI+.6);x.lineWidth=5;x.strokeStyle='#ffb36b';x.stroke();}x.restore();
 // shelf
 RR(x,30,205,430,520,22,'#fff6ea',7);RR(x,44,219,402,492,14,'#e89a5a',4);for(let r=0;r<4;r++){const Y=326+r*122;for(let i=0;i<8;i++)goods(x,54+i*48,Y,44,74+((i*7+r*3)%3)*8,i*3+r*5);RR(x,36,Y,418,20,8,'#fff',5);for(let i=0;i<4;i++)RR(x,70+i*100,Y+4,38,12,4,['#ffc0d6','#ffe58a','#b9e6cf','#c9d8f7'][(i+r)%4],0);}
 // freezer
 RR(x,1484,184,412,548,26,'#f4f8ff',8);RR(x,1504,204,372,486,16,C.glass,5);glow(x,1690,440,300,'255,255,255',.55);for(let r=0;r<4;r++){const Y=316+r*116;for(let i=0;i<8;i++){const k=i+r*3,X=1518+i*44;RR(x,X+8,Y-88,14,18,4,'#fff',3);RR(x,X,Y-74,30,74,[13,13,7,7],GOODS[k%7],3.2);x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.roundRect(X+4,Y-46,22,20,4);x.fill();if(k%3==0)heart(x,X+15,Y-32,.42,1);}RR(x,1504,Y,372,11,5,'#b6d9e6',0);}x.save();x.beginPath();x.roundRect(1504,204,372,486,16);x.clip();x.fillStyle='rgba(255,255,255,.32)';path(x,[[1560,204],[1640,204],[1520,690],[1504,690],[1504,440]]);x.fill();path(x,[[1760,204],[1784,204],[1660,690],[1636,690]]);x.fill();x.restore();RR(x,1682,204,16,486,6,'#f4f8ff',4);for(const X of[1662,1706])RR(x,X,420,12,80,6,'#ffd58a',4);
 plant(x,1452,742,.72);plant(x,492,742,.72);
}
let DUMPS=()=>4;   // dumplings left in the steamer; each part can set it
function counter(x){x.save();ellipse(x,236,1004,240,20);x.fillStyle='rgba(70,45,90,.18)';x.fill();x.restore();RR(x,18,738,434,266,[10,10,26,26],C.mint,7);RR(x,40,800,390,178,20,'#5fd6b0',0);for(let i=0;i<5;i++)RR(x,62+i*72,822,52,134,16,'#4cc49c',0);heart(x,236,900,3.2,.85);RR(x,-4,712,478,40,18,'#fff5e3',6);
 // till
 RR(x,28,616,124,98,20,'#9a6be8',6);RR(x,42,628,96,50,12,'#e2fbe9',4);TX(x,'312',90,655,32,INK);for(let i=0;i<3;i++){circle(x,62+i*28,696,6);x.fillStyle=['#ffc0d6','#ffe58a','#b9e6cf'][i];x.fill();}
 // lucky cat
 x.save();x.translate(188,714);const w=Math.sin(GT*3)*.22;RR(x,-22,-46,44,46,18,'#fff',4);x.save();x.translate(20,-38);x.rotate(.3+w);RR(x,-7,-34,14,38,7,'#fff',4);x.restore();path(x,[[-24,-70],[-20,-90],[-6,-78]]);fillStroke(x,'#fff',4);path(x,[[24,-70],[20,-90],[6,-78]]);fillStroke(x,'#fff',4);ellipse(x,0,-60,26,22);fillStroke(x,'#fff',4);for(const u of[-9,9]){x.beginPath();x.arc(u,-60,5,Math.PI*1.1,Math.PI*1.9);x.lineWidth=2.6;x.strokeStyle=INK;x.stroke();circle(x,u*1.7,-52,3.5);x.fillStyle='rgba(255,130,140,.6)';x.fill();}circle(x,0,-54,2);x.fillStyle='#ff8f9a';x.fill();RR(x,-16,-41,32,7,3,'#f2545b',0);circle(x,0,-34,6);fillStroke(x,'#ffd877',2.5);x.restore();
 // steamer with 4 dumplings
 x.save();const hx=397;for(let i=0;i<3;i++){const k=(GT*.3+i/3)%1;circle(x,hx-20+i*20+Math.sin(k*6+i)*7,596-k*70,9+k*13);x.fillStyle=`rgba(255,255,255,${.5*Math.sin(k*Math.PI)})`;x.fill();}RR(x,hx-58,604,116,110,20,'#fff7e6',6);RR(x,hx-47,616,94,88,12,'#ffe3b0',0);for(let i=0;i<DUMPS();i++){const X=hx-22+(i%2)*44,Y=642+(i>>1)*42;x.beginPath();x.moveTo(X-17,Y+12);x.quadraticCurveTo(X-21,Y-9,X-5,Y-12);x.quadraticCurveTo(X,Y-19,X+5,Y-12);x.quadraticCurveTo(X+21,Y-9,X+17,Y+12);x.closePath();fillStroke(x,'#fff3cf',3.5);circle(x,X,Y-12,3.6);x.fillStyle='#f2545b';x.fill();for(const u of[-6,6]){circle(x,X+u,Y,1.9);x.fillStyle=INK;x.fill();}}x.restore();}
const dim=(x,a,col='38,30,84')=>{x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle=`rgba(${col},${a})`;x.fillRect(0,0,W,H);x.restore();};
// people sorted by depth; counter sits at y=960
function people(x,L,withCounter=true){const A=L.map(l=>[l[2],()=>P(x,...l)]);if(withCounter)A.push([905,()=>counter(x)]);A.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());}
// exterior street view; o.lamps [0..1 x4], o.crowd, o.inside [[id,x]...], o.stall
function exterior(x,o={}){
 nightSky(x,-700,-500,3320,1400);const R=rng(31);for(let i=0;i<90;i++)twinkle(x,-600+R()*3100,-420+R()*760,1.8+R()*2,i);
 // moon with a sleepy face
 glow(x,1690,130,260,'255,240,200',.5);circle(x,1690,130,76);x.fillStyle='#fff3cf';x.fill();for(const[a,b,r]of[[28,-30,11],[-38,24,8],[36,28,6]]){circle(x,1690+a,130+b,r);x.fillStyle='rgba(240,205,160,.55)';x.fill();}for(const u of[-20,20]){x.beginPath();x.arc(1690+u,126,8,.2,Math.PI-.2);x.lineWidth=3.5;x.lineCap='round';x.strokeStyle='#b58e86';x.stroke();}x.beginPath();x.arc(1690,142,6,.2,Math.PI-.2);x.stroke();
 for(let i=0;i<4;i++){const X=((i*760+GT*9)%3400)-700,Y=60+i%2*130;x.fillStyle='rgba(190,170,220,.28)';x.beginPath();for(const[a,b,r]of[[-70,8,34],[-24,-14,48],[36,-4,42],[84,12,28]]){x.moveTo(X+a+r,Y+b);x.arc(X+a,Y+b,r,0,TAU);}x.fill();}
 for(let i=0;i<20;i++){const q=rng(i*17+3);building(x,-650+i*165,800,130+q()*90,260+q()*300,'#2b2570',i,.8);}for(let i=0;i<22;i++){const q=rng(i*19+9);building(x,-690+i*150,800,110+q()*60,110+q()*140,'#3f3688',i+30,1);}
 x.fillStyle='#6a5cb0';x.fillRect(-700,780,3320,120);for(let i=-4;i<20;i++){x.fillStyle='rgba(255,255,255,.07)';x.fillRect(i*140,780,4,104);}x.fillStyle='#3a3278';x.fillRect(-700,890,3320,600);x.fillStyle='#9a8ad8';x.fillRect(-700,880,3320,12);for(let i=-3;i<14;i++){x.beginPath();x.roundRect(i*230,985,120,13,6);x.fillStyle='#8a7ad0';x.fill();}
 // trees
 for(const X of[250,1660]){RR(x,X-10,690,20,110,8,'#6b4436',0);for(const[a,b,r]of[[0,-60,62],[-46,-16,46],[46,-16,46]]){circle(x,X+a+Math.sin(GT*.8+X)*3,680+b,r);x.fillStyle='#3f9f6a';x.fill();}circle(x,X-16,604,20);x.fillStyle='rgba(255,255,255,.14)';x.fill();}
 // shop
 RR(x,360,300,1200,500,[20,20,6,6],C.wall,9);RR(x,330,236,1260,128,34,C.mint,9);RR(x,348,252,1224,96,24,null,3,'rgba(255,255,255,.7)');glow(x,960,300,520,'255,244,200',.28);TX(x,'25 น.',870,304,80,'#fff',INK,11);TX(x,'เปิดตลอด',1112,308,44,'#fff3b8',INK,8);
 // striped awning
 for(let i=0;i<16;i++){const X=392+i*71;x.beginPath();x.moveTo(X,366);x.lineTo(X+71,366);x.lineTo(X+71,398);x.arc(X+35.5,398,35.5,0,Math.PI);x.closePath();fillStroke(x,i%2?'#fff':'#f2545b',4);}
 const lit=o.lit??1;RR(x,440,410,1040,370,14,lit?'#fff3c9':'#2b2570',8);
 x.save();x.beginPath();x.roundRect(444,414,1032,362,12);x.clip();if(lit){const g=x.createLinearGradient(0,414,0,776);g.addColorStop(0,'#fff8dc');g.addColorStop(1,'#ffe4b4');x.fillStyle=g;x.fillRect(440,410,1040,370);x.fillStyle='#f4cfa6';x.fillRect(440,712,1040,80);for(let r=0;r<3;r++)for(const X0 of[458,1306]){x.fillStyle='#fff';x.fillRect(X0-6,503+r*82,168,8);for(let i=0;i<5;i++)goods(x,X0+i*32,503+r*82,28,46,i*3+r*5);}(o.inside||[]).forEach(p=>P(x,p[0],p[1],770,Object.assign({s:p[3]||300,shadow:false},p[2]||{})));x.fillStyle='rgba(255,255,255,.14)';path(x,[[520,410],[640,410],[520,780],[400,780]]);x.fill();path(x,[[1260,410],[1310,410],[1190,780],[1140,780]]);x.fill();}x.restore();
 for(let i=0;i<14;i++){const X=455+i*78,Y=418+Math.sin(i*1.57)**2*12;if(lit){const on=Math.sin(GT*2+i*2.2)>-.3;glow(x,X,Y+6,26,'255,214,130',on?.8:.2);circle(x,X,Y+6,6);x.fillStyle=['#ffe58a','#ffb3c0','#b9e6cf'][i%3];x.fill();}}
 for(const X of[700,960,1220])RR(x,X-7,410,14,370,4,'#f3eef8',4);plant(x,412,806,.8);plant(x,1508,806,.8);
 if(lit){const g=x.createLinearGradient(0,790,0,1060);g.addColorStop(0,'rgba(255,236,180,.5)');g.addColorStop(1,'rgba(255,236,180,0)');x.fillStyle=g;path(x,[[440,790],[1480,790],[1680,1060],[240,1060]]);x.fill();}
 // pork stall
 if(o.stall!==0){x.save();x.translate(1700,900);for(const u of[-112,104])RR(x,u,-320,10,300,4,'#a8642f',4);for(let i=0;i<6;i++){const X=-138+i*46;x.beginPath();x.moveTo(X,-340);x.lineTo(X+46,-340);x.lineTo(X+46,-312);x.arc(X+23,-312,23,0,Math.PI);x.closePath();fillStroke(x,i%2?'#fff':'#f2545b',4);}RR(x,-116,-136,232,118,18,'#f2545b',6);RR(x,-126,-156,252,30,12,'#fff5e3',5);TX(x,'หมูปิ้ง',0,-74,50,'#fff',INK,9);for(let i=0;i<6;i++){line(x,-90+i*34,-150,-90+i*34,-190,5,'#a8642f');RR(x,-99+i*34,-212,19,44,9,'#e59a6c',4);}for(const u of[-76,76]){circle(x,u,-6,22);fillStroke(x,'#9a6be8',6);circle(x,u,-6,7);x.fillStyle='#fff';x.fill();}if(o.smoke!==0)for(let i=0;i<4;i++){const k=((GT*.35+i*.25)%1);circle(x,-20+Math.sin(k*5+i)*22,-210-k*150,14+k*26);x.fillStyle=`rgba(255,250,255,${.34*(1-k)})`;x.fill();}x.restore();}
 // street lamps
 [120,520,1400,1860].forEach((X,i)=>{const a=(o.lamps||[1,1,1,1])[i];RR(x,X,250,13,640,6,'#1d1a3c',0);RR(x,X-12,870,37,24,8,'#1d1a3c',0);if(a>.05){const g=x.createLinearGradient(0,250,0,930);g.addColorStop(0,`rgba(255,230,160,${.4*a})`);g.addColorStop(1,'rgba(255,230,160,.02)');x.fillStyle=g;path(x,[[X-28,262],[X+42,262],[X+190,930],[X-176,930]]);x.fill();glow(x,X+6,258,110,'255,230,160',.6*a);}x.beginPath();x.moveTo(X-38,262);x.quadraticCurveTo(X+6,206,X+52,262);x.closePath();fillStroke(x,a>.05?'#fff3c8':'#4a4290',5);});
 // crowd in four rows with jittered spacing, back rows first
 const c=o.crowd||0;for(let r=0;r<4;r++){const Y=905+r*62,S=[215,260,315,385][r],gap=[92,112,138,170][r];for(let i=0;i<26;i++){if(hash(r*40+i)>c*1.02)continue;const X=-160+i*gap+hash(i*3+r*17)*gap*.55;if(X>2150)break;sil(x,X+Math.sin(GT*.8+i+r)*8,Y+S*.35+hash(i+r*9)*18,S*(.92+hash(i*7+r)*.2),i+r*5,['#4a3f90','#352c74','#251e5a','#171240'][r],hash(i*5+r)<.55?1:0);}}
}
// phone in close-up
function phoneFrame(x,X,Y,s,inner,r=0){x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);x.beginPath();x.roundRect(-262,-482,524,964,60);fillStroke(x,'#2b2640',12);x.save();x.beginPath();x.roundRect(-236,-452,472,904,38);x.clip();inner(x);x.restore();x.beginPath();x.roundRect(-60,-440,120,26,13);x.fillStyle='#2b2640';x.fill();x.restore();}
function bubble(x,str,X,Y,w,col,fg,al='left',k=1){if(k<=0)return;const L=wrapTH(x,str,36,w-50);const h=L.length*48+34;x.save();x.translate(X+(al=='left'?0:w),Y);x.scale(backOut(clamp(k)),backOut(clamp(k)));x.translate(al=='left'?0:-w,0);x.beginPath();x.roundRect(0,0,w,h,26);x.fillStyle=col;x.fill();L.forEach((l,i)=>TX(x,l,25,42+i*48,36,fg,INK,0,'left'));x.restore();return h;}
const segTH=new Intl.Segmenter('th',{granularity:'word'});
function wrapTH(x,str,size,w){x.font=`700 ${size}px Kanit`;const out=[];let cur='';for(const{segment:g}of segTH.segment(str)){if(cur&&x.measureText(cur+g).width>w){out.push(cur.trim());cur=g.trimStart();}else cur+=g;}if(cur.trim())out.push(cur.trim());return out;}
function liveUI(x,n,msgs){x.fillStyle='#f2747a';x.beginPath();x.roundRect(-214,-392,96,44,10);x.fill();TX(x,'LIVE',-166,-369,28,'#fff');x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.roundRect(-106,-392,88,44,10);x.fill();ellipse(x,-82,-370,14,9);x.lineWidth=4;x.strokeStyle='#fff';x.stroke();circle(x,-82,-370,4);x.fillStyle='#fff';x.fill();TX(x,String(n),-44,-368,28,'#fff');
 msgs.forEach((m,i)=>{x.fillStyle='rgba(0,0,0,.45)';x.font='700 28px Kanit';const w=x.measureText(m).width+36;x.beginPath();x.roundRect(-214,-130+i*60,w,50,16);x.fill();TX(x,m,-196,-104+i*60,28,'#fff',INK,0,'left');});}
function heart(x,X,Y,s,a){x.save();x.globalAlpha=a;x.translate(X,Y);x.scale(s,s);x.beginPath();x.moveTo(0,8);x.bezierCurveTo(-22,-10,-10,-26,0,-13);x.bezierCurveTo(10,-26,22,-10,0,8);x.fillStyle='#ff4d6d';x.fill();x.restore();}
