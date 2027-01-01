// ---------- kit 2: props and helpers from part 2 on ----------
const NO={out:{lamp:0,crowd:.7,front:[[640,840,1],[1300,840,2]]},hands:.7,locked:1};
// Tawan's bandage comes off in part 2 ('unwrap') and a small plaster stays for the rest of the night. TAPED() tells which; NMEDS() is the number of medicine boxes on the shelf
let TAPED=()=>true,NMEDS=()=>2;
const bandHold=CAST.tawan.hold;CAST.tawan.hold=function(x,o){if(!TAPED()||o.band)return bandHold.call(this,x,o);if(o.noband)return;const p=armPose((o.arms||this.arms).R,1,o);x.save();x.translate(lerp(p[1][0],p[2][0],.35),lerp(p[1][1],p[2][1],.35));x.rotate(Math.atan2(p[2][1]-p[1][1],p[2][0]-p[1][0])-.5);RR(x,-.034,-.015,.068,.03,.014,'#ffc9b0',.007);RR(x,-.012,-.012,.024,.024,.004,'#fff',0);x.restore();};
// things people hold: follows the hand of a figure drawn at X,Y
const inHand=(x,X,Y,o,side,fn)=>{const s=o.s||SZ(Y),p=armPose(o.arms[side>0?'R':'L'],side,o)[2];x.save();x.translate(X+(o.flip||1)*p[0]*s,Y+p[1]*s);x.scale((o.flip||1)*s/430,s/430);fn(x);x.restore();};
const sausage=(x,k=1)=>{x.save();x.scale(k,k);x.rotate(-.9);RR(x,-18,-24,190,48,24,'#e2856a',7);for(const u of[40,80,120])line(x,u,-12,u+12,12,6,'#a8503f');for(const[u,v]of[[10,-16],[66,-20],[104,18],[150,-14]]){circle(x,u,v,7);x.fillStyle='#e8f6ff';x.fill();}x.restore();};
const slip=(x,X,Y,r,s=1,t='')=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);RR(x,-60,-38,120,76,8,'#fffdf2',6);if(t)TX(x,t,0,3,42,INK);else for(const v of[-12,8])line(x,-36,v,30,v,5,'#c9bfd6');x.restore();};
const screen=(x,fn)=>{x.save();x.setTransform(1,0,0,1,0,0);fn();x.restore();};
const rays=(x,bg,c,n=22,sp=.25)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);for(let i=0;i<n;i++){x.fillStyle=c;x.beginPath();x.moveTo(960,560);x.arc(960,560,1500,i*TAU/n+GT*sp,(i+.5)*TAU/n+GT*sp);x.fill();}};
const MEDX=[196,252,308];
const medbox=(x,X,Y,s=1)=>{x.save();x.translate(X,Y);x.scale(s,s);RR(x,-25,-72,50,72,7,'#fff',4.5);x.fillStyle='#f2545b';x.fillRect(-22,-30,44,20);x.fillRect(-4,-62,8,24);x.fillRect(-12,-54,24,8);x.restore();};
const meds=(x,n)=>{x.fillStyle='#c9773f';x.fillRect(166,350,172,90);for(let i=0;i<n;i++)medbox(x,MEDX[i],446);RR(x,206,452,92,24,6,'#ffe58a',4);TX(x,'ยาลดไข้',252,465,17,INK);};
const shop=(x,L,o={})=>{store(x,Object.assign({},NO,o));meds(x,o.meds??NMEDS());people(x,L,o.counter!==false);if(o.dim!==0)dim(x,o.dim??.1);};
const sh=(x,c,L,o)=>{cam(x,...c);shop(x,L,o);};
const arm=(x,Y,r,fn,o={})=>{x.save();x.translate(960,Y);x.rotate(r);line(x,-1500,0,430,0,150,o.c?INK:LIMB);if(o.c)line(x,-1500,0,330,0,124,o.c);circle(x,490,0,118);x.fillStyle=LIMB;x.fill();for(let i=0;i<3;i++){x.beginPath();x.arc(560-i*6,-58+i*56,32,-1.1,1.1);x.lineWidth=9;x.strokeStyle='#6a6484';x.stroke();}x.beginPath();x.moveTo(-1400,-46);x.lineTo(340,-46);x.lineWidth=12;x.strokeStyle=o.c?'rgba(255,255,255,.35)':'#4a4560';x.stroke();fn&&fn();x.restore();};
const tag=(x,X,Y,t,k,c='#ffe58a')=>{if(k<=0)return;const s=backOut(clamp(k));x.save();x.translate(X,Y);x.scale(s,s);x.font='700 60px Kanit';const w=x.measureText(t).width+70;RR(x,-w/2,-50,w,100,24,c,8);TX(x,t,0,3,60,INK);x.restore();};
const pk=(lt,a,d=.22)=>inv(a,a+d,lt);
const potRoom=(x)=>{x.fillStyle=C.wall;x.fillRect(-300,-300,2600,1100);x.fillStyle=C.wall2;for(let i=-4;i<28;i++)x.fillRect(i*80,-300,40,1100);x.fillStyle=C.wood;x.fillRect(-300,790,2600,700);x.fillStyle=INK;x.fillRect(-300,782,2600,12);};
const steam=(x,X,Y,s=1)=>{for(let i=0;i<4;i++){const k=(GT*.4+i/4)%1;circle(x,X+Math.sin(k*6+i*2)*26*s,Y-k*170*s,(16+k*34)*s);x.fillStyle=`rgba(255,255,255,${.6*Math.sin(k*Math.PI)})`;x.fill();}};
const bagAt=(x,X,Y,s,r=0)=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);x.beginPath();x.arc(0,-150,74,Math.PI,0);x.lineWidth=40;x.strokeStyle=INK;x.stroke();x.lineWidth=20;x.strokeStyle='#c98d6a';x.stroke();RR(x,-260,-150,520,330,46,'#b5703f',14);RR(x,-246,-136,492,96,34,'#c9834d',0);line(x,-250,-36,250,-36,9,'rgba(90,45,30,.6)');RR(x,-44,-70,88,70,16,'#ffe08a',10);circle(x,0,-40,9);x.fillStyle=INK;x.fill();for(const u of[-1,1])for(let i=0;i<5;i++)line(x,u*235,-10+i*34,u*235,6+i*34,6,'rgba(255,220,180,.7)');x.restore();};
const LOUD={...NO,hands:1,out:{lamp:0,crowd:1,front:FR}};
const huddle=(f={})=>['mek','thep','tawan','keng','mark','yi'].map((id,i)=>[id,[700,860,1010,1160,1310,1490][i],[935,915,905,905,920,900][i],{lean:[.06,.04,.02,-.02,-.04,-.05][i],face:{...scared,look:[i<3?.7:-.7,0]},...(id=='yi'?{face:{eyes:'normal',mouth:'flat',look:[-.8,.2],browAng:-.3}}:{}),...(f[id]||{})}]);
const black=x=>{x.fillStyle='#0e0b22';x.fillRect(0,0,W,H);};
// pairs of eyes in the dark: [x,y,size,look,open]
const eyes=(x,X,Y,s=1,l=[0,0],o=1)=>{for(const u of[-46,46]){ellipse(x,X+u*s,Y,30*s,Math.max(3,32*s*o));x.fillStyle='#fff';x.fill();if(o>.35){circle(x,X+u*s+l[0]*13*s,Y+l[1]*13*s,13*s);x.fillStyle=INK;x.fill();}}};
const pen=(x,X,Y)=>{x.save();x.translate(X,Y);x.rotate(.6);RR(x,-15,-330,30,300,10,'#35a883',8);path(x,[[-15,-32],[15,-32],[0,0]]);fillStroke(x,'#ffe2b8',7);line(x,40,-190,500,-60,120,LIMB);circle(x,16,-180,80);x.fillStyle=LIMB;x.fill();x.restore();};
const six=(x,f)=>EX.forEach((X,i)=>{const e=f(i)||{};eyes(x,X+(e.dx||0),EY[i]+(e.dy||0)+Math.sin(GT*2+i)*5,e.s||.9,e.l||[hash(Math.floor(GT*1.5)+i*9)>.5?.9:-.9,0],((GT+i*.7)%2.7<.1)?.1:(e.o??1));});
const EX=[330,590,840,1090,1340,1590],EY=[520,470,500,465,510,480];
const scared={eyes:'wide',mouth:'flat',browUp:1,browAng:-.2},ang={browAng:.45,mouth:'frown'};
const salute={L:[.9,-2.2],R:{ik:[.21,-.73],bend:-1}};
const seal=(x,X,Y,k,t='ผ่าน',c='#2f9e6b',s=1)=>{if(k<=0)return;const z=lerp(2.6,1,easeOut(clamp(k)))*s;x.save();x.translate(X,Y);x.rotate(-.16);x.scale(z,z);x.globalAlpha*=clamp(k*2);RR(x,-210,-100,420,200,30,'rgba(255,255,255,.88)',0);x.beginPath();x.roundRect(-210,-100,420,200,30);x.lineWidth=17;x.strokeStyle=c;x.stroke();x.beginPath();x.roundRect(-184,-76,368,152,18);x.lineWidth=5;x.stroke();TX(x,t,0,8,t.length>7?92:130,c,c,4);x.restore();};
