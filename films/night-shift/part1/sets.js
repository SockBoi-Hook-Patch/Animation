// ---------- sets ----------
const GOODS=['#e0392f','#f2b52a','#3fa35b','#2f63c9','#ff8fb0','#7a4bc4','#ff7a1f'];
function cam(x,cx=960,cy=540,z=1,r=0,sh=0){const s=shake(GT,sh||1.2,sh?2.2:.3);x.translate(960+s[0],540+s[1]);x.rotate(r);x.scale(z,z);x.translate(-cx,-cy);}
function nightSky(x,x0,y0,w,h){const g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#0a0e22');g.addColorStop(1,'#2c3a5c');x.fillStyle=g;x.fillRect(x0,y0,w,h);}
function outside(x,o={}){nightSky(x,520,170,900,540);const R=rng(9);for(let i=0;i<9;i++){const w=90+R()*50,h=160+R()*200;x.fillStyle='#161c36';x.fillRect(510+i*105,600-h,w,h+120);for(let k=0;k<5;k++){if(R()<.4){x.fillStyle='rgba(255,214,120,.35)';x.fillRect(520+i*105+R()*60,610-h+k*34,12,14);}}}
 x.fillStyle='#232a44';x.fillRect(520,640,900,80);if(o.lamp!==0){x.fillStyle='#4a5270';x.fillRect(1290,300,10,350);circle(x,1295,300,16);x.fillStyle='#ffe9a8';x.fill();const g=x.createRadialGradient(1295,300,8,1295,300,190);g.addColorStop(0,'rgba(255,226,140,.5)');g.addColorStop(1,'rgba(255,226,140,0)');x.fillStyle=g;x.fillRect(1100,110,390,390);}
 const n=Math.round((o.crowd||0)*13);const q=rng(5);for(let i=0;i<n;i++){const a=(i*5)%13;sil(x,540+a*72,760+q()*20,330+q()*60,i,i%2?'#1b2440':'#151c33');}
 (o.front||[]).forEach(z=>Z(x,z[0],z[1]||830,Object.assign({s:520,v:z[2]||0},z[3]||{})));}
function handsOn(x,a=1){x.save();x.globalAlpha=a;x.fillStyle='rgba(200,225,205,.75)';for(const[X,Y,r]of[[620,330,-.3],[700,470,.2],[1300,340,.1],[1250,500,.4],[840,280,.1],[1090,300,-.3]]){x.save();x.translate(X,Y+Math.sin(GT*1.3+X)*8);x.rotate(r);x.beginPath();x.ellipse(0,0,22,26,0,0,7);x.fill();for(let k=-2;k<3;k++){x.save();x.rotate(k*.3);x.beginPath();x.roundRect(-6,-60,12,44,6);x.fill();x.restore();}x.restore();}x.restore();}
// interior; o.open 0..1 doors, o.out options for outside, o.behind(x) drawn in the doorway, o.locked, o.hands, o.torch
function store(x,o={}){
 x.fillStyle='#dfe9e4';x.fillRect(-600,-400,3120,1500);x.fillStyle='#1f9d6b';x.fillRect(-600,96,3120,26);x.fillStyle='#ff9b2f';x.fillRect(-600,122,3120,12);
 x.fillStyle='#f0ead9';x.fillRect(-600,706,3120,1000);x.strokeStyle='rgba(60,50,60,.18)';x.lineWidth=4;for(let i=-20;i<21;i++){x.beginPath();x.moveTo(960+i*110,710);x.lineTo(960+i*300,1300);x.stroke();}for(const y of[770,860,980,1140]){x.beginPath();x.moveTo(-600,y);x.lineTo(2520,y);x.stroke();}
 x.save();x.beginPath();x.rect(525,175,890,535);x.clip();outside(x,o.out);if(o.behind)o.behind(x);
 if(o.hands)handsOn(x,o.hands);
 if(o.torch){const[tx,ty,r]=o.torch;for(const[k,a]of[[1,.5],[1.12,.55],[1.25,.75]]){x.beginPath();x.rect(500,150,940,580);x.arc(tx,ty,r*k,0,TAU,true);x.fillStyle=`rgba(3,5,16,${a})`;x.fill('evenodd');}}
 const op=(o.open||0)*215;const pane=(X,w)=>{x.fillStyle='rgba(150,200,230,.10)';x.fillRect(X,170,w,540);x.fillStyle='rgba(255,255,255,.09)';path(x,[[X+w*.35,170],[X+w*.65,170],[X+w*.3,710],[X,710],[X,650]]);x.fill();};
 pane(520,225);pane(1195,225);pane(745-op,225);pane(970+op,225);
 const bar=X=>{x.beginPath();x.rect(X-8,165,16,550);fillStroke(x,'#b8c4cc',5);};bar(745);bar(1195);bar(745-op);bar(962-op);bar(978+op);bar(1195+op);
 for(const X of[934-op,990+op]){x.beginPath();x.rect(X,430,16,90);fillStroke(x,'#e8edf0',5);}
 x.restore();
 if(o.locked){const k=o.locked;x.save();x.translate(970,556-(1-k)*30);x.beginPath();x.arc(0,-14,24,Math.PI,0);x.lineWidth=9;x.strokeStyle=INK;x.stroke();x.beginPath();x.roundRect(-45,-14,90,56,8);fillStroke(x,'#e8c04a',5);circle(x,0,12,7);x.fillStyle=INK;x.fill();x.restore();}
 x.beginPath();x.rect(520,170,900,540);fillStroke(x,null,12);x.fillStyle=INK;x.fillRect(-600,704,1120,8);x.fillRect(1420,704,1100,8);
 x.beginPath();x.roundRect(760,26,420,92,18);fillStroke(x,'#1f9d6b',8);TX(x,'25 น.',910,74,64,'#fff',INK,8);TX(x,'เปิดตลอด',1085,76,34,'#ffe14d',INK,5);
 // door speaker, smiles when it chimes
 const on=SPK==='door';x.save();x.translate(970,146);x.scale(on?1.25+Math.sin(GT*30)*.08:1,on?1.25:1);x.beginPath();x.roundRect(-34,-18,68,36,12);fillStroke(x,on?'#ffe14d':'#fff',5);for(const u of[-14,14]){circle(x,u,-3,4);x.fillStyle=INK;x.fill();}x.beginPath();x.arc(0,0,9,.3,Math.PI-.3);x.lineWidth=3.5;x.strokeStyle=INK;x.stroke();if(on)for(const u of[-1,1])for(let k=0;k<2;k++){x.beginPath();x.arc(u*30,0,18+k*13,u>0?-.6:Math.PI-.6,u>0?.6:Math.PI+.6);x.lineWidth=5;x.strokeStyle='#ff9b2f';x.stroke();}x.restore();
 // shelf
 x.beginPath();x.rect(40,220,410,500);fillStroke(x,'#c9d3d6',8);for(let r=0;r<4;r++){for(let i=0;i<8;i++){x.beginPath();x.roundRect(56+i*48,250+r*118,40,72,6);fillStroke(x,GOODS[(i*3+r*2)%7],4);x.fillStyle='rgba(255,255,255,.7)';x.fillRect(63+i*48,274+r*118,26,14);}x.beginPath();x.rect(40,324+r*118,410,18);fillStroke(x,'#f5f7f5',5);}
 // freezer
 x.beginPath();x.rect(1490,190,400,540);fillStroke(x,'#eef4f6',8);x.beginPath();x.rect(1512,214,356,470);fillStroke(x,'#bfe9f7',6);for(let r=0;r<4;r++){for(let i=0;i<8;i++){x.beginPath();x.roundRect(1526+i*42,236+r*114,28,78,[9,9,4,4]);fillStroke(x,GOODS[(i+r*3)%7],3);}x.fillStyle='#8fb9c8';x.fillRect(1512,316+r*114,356,8);}x.fillStyle='rgba(255,255,255,.3)';path(x,[[1540,216],[1630,216],[1540,682],[1514,682],[1514,500]]);x.fill();x.beginPath();x.rect(1683,214,14,470);fillStroke(x,'#e8edf0',4);
}
function counter(x){x.beginPath();x.rect(20,742,430,260);fillStroke(x,'#1f9d6b',8);x.fillStyle='#17805a';x.fillRect(24,930,422,68);x.fillStyle='#ff9b2f';x.fillRect(24,800,422,16);x.beginPath();x.roundRect(0,716,470,36,10);fillStroke(x,'#f5f0e2',7);
 x.beginPath();x.roundRect(30,618,120,98,10);fillStroke(x,'#4b5a70',6);x.beginPath();x.rect(44,630,92,46);fillStroke(x,'#a8e0c0',4);TX(x,'312',90,654,30,INK);
 // steamer with 4 dumplings
 x.beginPath();x.roundRect(345,612,104,104,10);fillStroke(x,'#e8f3f5',6);x.fillStyle='rgba(255,190,90,.35)';x.fillRect(350,618,94,92);for(let i=0;i<4;i++){circle(x,372+(i%2)*48,658+(i>>1)*40,14);fillStroke(x,'#f7e3a1',4);circle(x,372+(i%2)*48,655+(i>>1)*40,4);x.fillStyle='#e0392f';x.fill();}}
const dim=(x,a,col='8,10,34')=>{x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle=`rgba(${col},${a})`;x.fillRect(0,0,W,H);x.restore();};
// people sorted by depth; counter sits at y=960
function people(x,L,withCounter=true){const A=L.map(l=>[l[2],()=>P(x,...l)]);if(withCounter)A.push([905,()=>counter(x)]);A.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());}
// exterior street view; o.lamps [0..1 x4], o.crowd, o.inside [[id,x]...], o.stall
function exterior(x,o={}){
 nightSky(x,-700,-500,3320,1400);const R=rng(31);for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${.2+R()*.6})`;x.fillRect(-600+R()*3100,-400+R()*700,3,3);}
 circle(x,1700,110,62);x.fillStyle='#f4eecb';x.fill();circle(x,1725,95,55);x.fillStyle='#0f1430';x.fill();
 for(let i=0;i<20;i++){const w=130+R()*90,h=260+R()*330;x.beginPath();x.rect(-650+i*165,780-h,w,h);fillStroke(x,'#141a34',5,'#0b0f22');for(let k=0;k<12;k++)if(R()<.3){x.fillStyle='rgba(255,210,120,.45)';x.fillRect(-630+i*165+(k%3)*40,800-h+(k>>2)*60,18,24);}}
 x.fillStyle='#2a3150';x.fillRect(-700,780,3320,120);x.fillStyle='#1c2138';x.fillRect(-700,890,3320,600);x.fillStyle='#3a4266';x.fillRect(-700,884,3320,10);for(let i=-3;i<14;i++){x.fillStyle='#5b6388';x.fillRect(i*230,985,120,12);}
 // shop
 x.beginPath();x.rect(360,300,1200,500);fillStroke(x,'#dfe9e4',9);x.beginPath();x.roundRect(330,250,1260,120,14);fillStroke(x,'#1f9d6b',9);x.fillStyle='#ff9b2f';x.fillRect(336,344,1248,16);x.save();x.shadowColor='#fff6c0';x.shadowBlur=24;TX(x,'25 น.',870,304,78,'#fff',INK,9);x.restore();TX(x,'เปิดตลอด',1110,308,42,'#ffe14d',INK,6);
 const lit=o.lit??1;x.beginPath();x.rect(440,410,1040,370);fillStroke(x,lit?'#fff3c4':'#1a2038',8);
 x.save();x.beginPath();x.rect(444,414,1032,362);x.clip();if(lit){x.fillStyle='#e9d9a0';x.fillRect(440,700,1040,80);for(let r=0;r<3;r++)for(let i=0;i<5;i++){x.fillStyle=GOODS[(i+r)%7];x.globalAlpha=.55;x.fillRect(462+i*30,450+r*80,22,50);x.fillRect(1310+i*30,450+r*80,22,50);}x.globalAlpha=1;(o.inside||[]).forEach(p=>P(x,p[0],p[1],770,Object.assign({s:p[3]||300,shadow:false},p[2]||{})));}x.restore();
 for(const X of[700,960,1220]){x.beginPath();x.rect(X-6,410,12,370);fillStroke(x,'#b8c4cc',4);}
 if(lit){const g=x.createLinearGradient(0,790,0,1060);g.addColorStop(0,'rgba(255,240,180,.42)');g.addColorStop(1,'rgba(255,240,180,0)');x.fillStyle=g;path(x,[[440,790],[1480,790],[1680,1060],[240,1060]]);x.fill();}
 // pork stall
 if(o.stall!==0){x.save();x.translate(1700,900);x.beginPath();x.rect(-110,-130,220,110);fillStroke(x,'#e0392f',7);x.beginPath();x.rect(-120,-150,240,26);fillStroke(x,'#f5f0e2',6);TX(x,'หมูปิ้ง',0,-74,50,'#fff',INK,7);for(let i=0;i<6;i++){line(x,-90+i*34,-150,-90+i*34,-190,5,'#a8763c');x.beginPath();x.roundRect(-98+i*34,-206,16,38,8);fillStroke(x,'#c4602f',4);}for(const u of[-80,80]){circle(x,u,-8,22);fillStroke(x,'#4b5a70',6);}if(o.smoke!==0)for(let i=0;i<4;i++){const k=((GT*.35+i*.25)%1);circle(x,-20+Math.sin(k*5+i)*22,-210-k*150,14+k*26);x.fillStyle=`rgba(220,225,240,${.28*(1-k)})`;x.fill();}x.restore();}
 // street lamps
 [120,520,1400,1860].forEach((X,i)=>{const a=(o.lamps||[1,1,1,1])[i];x.beginPath();x.rect(X,250,14,640);fillStroke(x,'#4a5270',5);x.beginPath();x.roundRect(X-40,232,94,26,12);fillStroke(x,a>.05?'#fff3b8':'#2a3150',5);if(a>.05){const g=x.createLinearGradient(0,250,0,930);g.addColorStop(0,`rgba(255,230,150,${.42*a})`);g.addColorStop(1,'rgba(255,230,150,.02)');x.fillStyle=g;path(x,[[X-30,258],[X+44,258],[X+210,930],[X-196,930]]);x.fill();}});
 // crowd in four rows with jittered spacing, back rows first
 const c=o.crowd||0;for(let r=0;r<4;r++){const Y=905+r*62,S=[215,260,315,385][r],gap=[92,112,138,170][r];for(let i=0;i<26;i++){if(hash(r*40+i)>c*1.02)continue;const X=-160+i*gap+hash(i*3+r*17)*gap*.55;if(X>2150)break;sil(x,X+Math.sin(GT*.8+i+r)*8,Y+S*.35+hash(i+r*9)*18,S*(.92+hash(i*7+r)*.2),i+r*5,['#2b3660','#232d54','#1b2446','#131a36'][r],hash(i*5+r)<.55?1:0);}}
}
// phone in close-up
function phoneFrame(x,X,Y,s,inner,r=0){x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);x.beginPath();x.roundRect(-262,-482,524,964,60);fillStroke(x,'#22252f',12);x.save();x.beginPath();x.roundRect(-236,-452,472,904,38);x.clip();inner(x);x.restore();x.beginPath();x.roundRect(-60,-440,120,26,13);x.fillStyle='#22252f';x.fill();x.restore();}
function bubble(x,str,X,Y,w,col,fg,al='left',k=1){if(k<=0)return;const L=wrapTH(x,str,36,w-50);const h=L.length*48+34;x.save();x.translate(X+(al=='left'?0:w),Y);x.scale(backOut(clamp(k)),backOut(clamp(k)));x.translate(al=='left'?0:-w,0);x.beginPath();x.roundRect(0,0,w,h,26);x.fillStyle=col;x.fill();L.forEach((l,i)=>TX(x,l,25,42+i*48,36,fg,INK,0,'left'));x.restore();return h;}
const segTH=new Intl.Segmenter('th',{granularity:'word'});
function wrapTH(x,str,size,w){x.font=`700 ${size}px Kanit`;const out=[];let cur='';for(const{segment:g}of segTH.segment(str)){if(cur&&x.measureText(cur+g).width>w){out.push(cur.trim());cur=g.trimStart();}else cur+=g;}if(cur.trim())out.push(cur.trim());return out;}
function liveUI(x,n,msgs){x.fillStyle='#e0392f';x.beginPath();x.roundRect(-214,-392,96,44,10);x.fill();TX(x,'LIVE',-166,-369,28,'#fff');x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.roundRect(-106,-392,88,44,10);x.fill();ellipse(x,-82,-370,14,9);x.lineWidth=4;x.strokeStyle='#fff';x.stroke();circle(x,-82,-370,4);x.fillStyle='#fff';x.fill();TX(x,String(n),-44,-368,28,'#fff');
 msgs.forEach((m,i)=>{x.fillStyle='rgba(0,0,0,.45)';x.font='700 28px Kanit';const w=x.measureText(m).width+36;x.beginPath();x.roundRect(-214,210+i*60,w,50,16);x.fill();TX(x,m,-196,236+i*60,28,'#fff',INK,0,'left');});}
function heart(x,X,Y,s,a){x.save();x.globalAlpha=a;x.translate(X,Y);x.scale(s,s);x.beginPath();x.moveTo(0,8);x.bezierCurveTo(-22,-10,-10,-26,0,-13);x.bezierCurveTo(10,-26,22,-10,0,8);x.fillStyle='#ff4d6d';x.fill();x.restore();}
