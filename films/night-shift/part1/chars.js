// ---------- chibi characters. Units: 1 = the character's height; feet at y 0, head centred at HY ----------
const HY=-.675,RX=.235,RY=.212; // head
let HEAD='#ffe6d5',HEAD_SH='#f9cdb8';
function limbPts(ox,oy,side,a1,a2,l1,l2){const ex=ox+side*Math.sin(a1)*l1,ey=oy+Math.cos(a1)*l1,b=a1+a2;return [[ox,oy],[ex,ey],[ex+side*Math.sin(b)*l2,ey+Math.cos(b)*l2],b];}
function ik(side,sx,sy,tx,ty,l1,l2,bend=1){const vx=tx-sx,vy=ty-sy;let d=Math.hypot(vx,vy);const md=(l1+l2)*.999;if(d>md)d=md;d=Math.max(d,Math.abs(l1-l2)+1e-4);
 const at=Math.atan2(side*vx,vy),al=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),be=Math.acos(clamp((l1*l1+l2*l2-d*d)/(2*l1*l2),-1,1));return [at+bend*al,-bend*(Math.PI-be)];}
const LW=.011;
const headPath=c=>{c.beginPath();c.moveTo(0,HY-RY);c.bezierCurveTo(RX*.78,HY-RY,RX*1.02,HY-RY*.35,RX,HY+RY*.22);c.bezierCurveTo(RX*.96,HY+RY*.84,RX*.5,HY+RY,0,HY+RY);c.bezierCurveTo(-RX*.5,HY+RY,-RX*.96,HY+RY*.84,-RX,HY+RY*.22);c.bezierCurveTo(-RX*1.02,HY-RY*.35,-RX*.78,HY-RY,0,HY-RY);c.closePath();};
function tube(c,p,w,col,end=p.length){const go=()=>{c.beginPath();c.moveTo(...p[0]);if(p.length>2&&end>2)c.quadraticCurveTo(p[1][0],p[1][1],p[2][0],p[2][1]);else c.lineTo(...p[1]);};c.lineCap='round';c.lineJoin='round';if(col.ink!==0){go();c.lineWidth=w+LW*2;c.strokeStyle=col.ink||INK;c.stroke();}go();c.lineWidth=w;c.strokeStyle=col.c;c.stroke();}
// Poses in shots.js were written for a taller stick rig: hand targets are moved down to this body, raised arms open out beside the big head
function armPose(a,side,o){const sh=[side*.1,-.415],L=.118,M=.108;if(a.ik){const[tx,ty]=a.ik,X=Math.abs(tx)>.2?tx*1.24:tx;return limbPts(...sh,side,...ik(side,...sh,X,ty+.13,L*1.12,M*1.12,a.bend||1),L*1.12,M*1.12);}
 let[a1,a2]=a,k=1;if(a1>1.5){k=1+Math.min(.4,(a1-1.5)*.5);a1=1.5+(a1-1.5)*.72;a2*=.6;}return limbPts(...sh,side,a1,a2,L*k,M*k);}
function drawStick(c,o){
 const s=o.s||400,sil=o.sil,D=o.draw||{},call=(f)=>{if(f){c.save();f(c,o);c.restore();}};c.save();c.translate(o.x,o.y);if(o.alpha!=null)c.globalAlpha=o.alpha;
 if(o.shadow!==false&&!sil){c.save();c.scale(s,s);ellipse(c,0,0,.19,.032);c.fillStyle='rgba(70,45,90,.20)';c.fill();c.restore();}
 c.scale(s*(o.flip||1),s*(o.squash||1));c.rotate(o.lean||0);c.translate(0,o.bob||0);
 const tilt=f=>{c.save();c.translate(0,HY+.1);c.rotate(o.headTilt||0);c.translate(0,-HY-.1);f();c.restore();};
 const legs=o.legs||{L:[.1,-.05],R:[.1,-.05]},arms=o.arms||{L:[.35,-.15],R:[.35,-.15]},fat=o.fat||1;
 const cols=o.cols||['#f0696b'],pants=sil||o.pants||'#6f7fb0',shoe=sil||o.shoe||'#fff7ee',ink=sil?0:INK;
 if(!sil)tilt(()=>call(D.back));
 for(const[k,d]of[['L',-1],['R',1]]){const p=limbPts(d*.058,-.165,d,legs[k][0],legs[k][1],.07,.07);tube(c,p,.062,{c:pants,ink});ellipse(c,p[2][0]+d*.014,p[2][1]+.004,.05,.03);sil?(c.fillStyle=sil,c.fill()):fillStroke(c,shoe,LW);}
 const torso=()=>{const a=.098*fat,b=.132*fat;c.beginPath();c.moveTo(-a,-.47);c.lineTo(a,-.47);c.bezierCurveTo(b*.98,-.42,b*1.06,-.3,b,-.2);c.quadraticCurveTo(b*.9,-.135,b*.5,-.135);c.lineTo(-b*.5,-.135);c.quadraticCurveTo(-b*.9,-.135,-b,-.2);c.bezierCurveTo(-b*1.06,-.3,-b*.98,-.42,-a,-.47);c.closePath();};
 torso();c.fillStyle=sil||cols[0];c.fill();
 if(!sil){c.save();torso();c.clip();if(o.top)o.top(c,o);if(o.belt){c.fillStyle='#8a6450';c.fillRect(-.3,-.205,.6,.032);c.beginPath();c.roundRect(-.022,-.21,.044,.042,.01);c.fillStyle='#ffd877';c.fill();}c.fillStyle='rgba(90,50,120,.10)';c.beginPath();c.rect(-.3,-.6,.6,.6);c.ellipse(-.035,-.33,.135*fat,.25,0,0,TAU,true);c.fill('evenodd');c.restore();torso();fillStroke(c,null,LW);}
 call(!sil&&D.body);
 const A=['L','R'].map((k,i)=>{const d=i?1:-1;return[armPose(arms[k],d,o),d,k]});
 const arm=([p,d])=>{const up=sil||o.sleeve||cols[0],skin=sil||(o.glove||HEAD);if(o.short&&!sil){tube(c,p,.05,{c:HEAD});tube(c,[p[0],[lerp(p[0][0],p[1][0],.9),lerp(p[0][1],p[1][1],.9)]],.064,{c:up});}else tube(c,p,.06,{c:up,ink});
  circle(c,p[2][0],p[2][1],.037);sil?(c.fillStyle=sil,c.fill()):fillStroke(c,skin,LW);};
 const high=a=>a[0][2][1]<-.44;A.filter(a=>!high(a)).forEach(arm);call(!sil&&D.hold);
 tilt(()=>{headPath(c);if(sil){c.fillStyle=sil;c.fill();const q=o.v||0;c.beginPath();if(q%3==0){c.arc(-.13,HY-.17,.07,0,TAU);c.arc(.13,HY-.17,.07,0,TAU);}else if(q%3==1){c.moveTo(-.03,HY-.19);c.quadraticCurveTo(.0,HY-.31,.09,HY-.27);c.quadraticCurveTo(.03,HY-.25,.05,HY-.18);}c.fill();}
  else{c.fillStyle=HEAD;c.fill();c.save();headPath(c);c.clip();c.beginPath();c.rect(-.4,HY-.4,.8,.8);c.ellipse(-.02,HY-.03,RX*1.02,RY*1.0,0,0,TAU,true);c.fillStyle=HEAD_SH;c.fill('evenodd');c.restore();headPath(c);fillStroke(c,null,LW);}
  drawFace(c,o.face||{},o,sil);call(!sil&&D.hair);});
 A.filter(high).forEach(arm);call(!sil&&D.over);c.restore();}
function drawFace(c,f,o,sil){
 const look=f.look||[0,0],kind=f.eyes||'normal',dx=look[0]*.02+(f.turn||0)*.05,dy=look[1]*.012,ex=.1,ey=HY+.035+dy;
 if(sil){if(o.eyesGlow)for(const d of[-1,1]){ellipse(c,d*.085,ey,.03,.036);c.fillStyle='#fff6d8';c.fill();}return;}
 const Zm=o.z&&!o.human,iris=o.iris||'#6b4a3e',lid=c=>{c.lineCap='round';c.strokeStyle=INK;};
 // cheeks
 for(const d of[-1,1]){ellipse(c,d*.155+dx*.6,HY+.1+dy,.036,.022);c.fillStyle=Zm?'rgba(95,160,130,.38)':`rgba(255,120,130,${o.flush?.55:.34})`;c.fill();if(o.flush)for(let i=-1;i<2;i++)line(c,d*.155+i*.016+.005,HY+.09,d*.155+i*.016-.005,HY+.108,.005,'rgba(235,90,110,.7)');}
 for(const d of[-1,1]){const x=d*ex+dx,y=ey;lid(c);c.lineWidth=.015;
  if(f.blink&&kind!='happy'&&kind!='squint'){c.beginPath();c.arc(x,y-.012,.034,.25,Math.PI-.25);c.stroke();continue;}
  if(kind=='squint'){c.lineJoin='round';c.beginPath();c.moveTo(x-d*.034,y-.028);c.lineTo(x+d*.026,y);c.lineTo(x-d*.034,y+.028);c.stroke();continue;}
  if(kind=='happy'){c.beginPath();c.arc(x,y+.02,.037,Math.PI*1.12,Math.PI*1.88);c.stroke();if(o.lash)line(c,x+d*.036,y+.004,x+d*.052,y-.004,.01);continue;}
  if(kind=='x'){line(c,x-.03,y-.03,x+.03,y+.03,.015);line(c,x+.03,y-.03,x-.03,y+.03,.015);continue;}
  const wide=kind=='wide',low=kind=='half'?.40:kind=='smug'?.46:0,rx=wide?.05:.043,ry=wide?.058:.054,big=Zm&&d>0?1.16:1;
  const eye=()=>ellipse(c,x,y,rx*big,ry*big);eye();c.fillStyle='#fff';c.fill();c.save();eye();c.clip();
  const ir=wide?.021:f.pupil?Math.max(.014,f.pupil*.07):Zm?.02:.036,px=x+look[0]*(rx-ir*.55)*.55,py=y+look[1]*(ry-ir)*.6+(wide||Zm?0:.004);
  if(ir>.03){ellipse(c,px,py,ir,ir*1.24);const g=c.createLinearGradient(0,py-ir,0,py+ir*1.2);g.addColorStop(0,INK);g.addColorStop(.45,iris);g.addColorStop(1,o.iris2||'#c99a7c');c.fillStyle=g;c.fill();ellipse(c,px,py+.002,ir*.5,ir*.66);c.fillStyle='rgba(45,25,45,.85)';c.fill();
   circle(c,px-.012,py-.017,.0125);c.fillStyle='#fff';c.fill();circle(c,px+.014,py+.02,.0065);c.fill();}
  else{circle(c,px,py,ir);c.fillStyle=Zm?'#4c5f58':INK;c.fill();circle(c,px-ir*.35,py-ir*.35,ir*.32);c.fillStyle='#fff';c.fill();}
  if(low){c.fillStyle=mix(HEAD,HEAD_SH,.55);c.fillRect(x-.08,y-.08,.16,.08-ry+ry*2*low);}
  c.restore();
  // lash line on top, soft line all round for shock and zombies
  if(wide||Zm){eye();c.lineWidth=.009;c.stroke();}
  c.lineWidth=.015;if(low){line(c,x-rx*.98,y-ry+ry*2*low,x+rx*.98,y-ry+ry*2*low,.014);}else{c.beginPath();c.ellipse(x,y,rx*big,ry*big,0,Math.PI*1.1,Math.PI*1.9);c.stroke();}
  if(o.lash&&!low){line(c,x+d*rx*.86,y-ry*.5,x+d*(rx+.018),y-ry*.72,.01);line(c,x+d*rx*.96,y-ry*.2,x+d*(rx+.02),y-ry*.32,.009);}
  if(o.bags){c.beginPath();c.arc(x,y+.03,.036,.5,Math.PI-.5);c.lineWidth=.006;c.strokeStyle='rgba(150,100,140,.55)';c.stroke();}
 }
 if(f.brow!==false){const by=HY-.045-(f.browUp||0)*.022+dy*.6,ba=(f.browAng||0);for(const d of[-1,1]){const up=f.browOne&&d===f.browOne?.022:0;c.save();c.translate(d*ex+dx,by-up);c.rotate(d*ba);c.beginPath();c.moveTo(-.03,.004);c.quadraticCurveTo(0,-.01,.03,.004);c.lineWidth=(o.browW||.011);c.strokeStyle=o.browCol||INK;c.lineCap='round';c.stroke();c.restore();}}
 const mx=dx*1.1,my=HY+.118+dy,m=f.mouth||'smile';lid(c);c.lineWidth=.011;
 if(m=='smile'){c.beginPath();c.moveTo(mx-.034,my-.008);c.quadraticCurveTo(mx-.017,my+.018,mx,my-.002);c.quadraticCurveTo(mx+.017,my+.018,mx+.034,my-.008);c.stroke();}
 else if(m=='flat')line(c,mx-.02,my,mx+.02,my,.011);
 else if(m=='frown'){c.beginPath();c.arc(mx,my+.03,.032,Math.PI+.55,-.55);c.stroke();}
 else if(m=='smirk'){c.beginPath();c.moveTo(mx-.026,my+.002);c.quadraticCurveTo(mx+.012,my+.02,mx+.034,my-.012);c.stroke();}
 else if(m=='o'){ellipse(c,mx,my+.006,.019,.024);fillStroke(c,'#b8505f',.01);}
 else if(m=='teeth'&&!Zm){c.beginPath();c.moveTo(mx-.045,my);for(let i=0;i<4;i++)c.quadraticCurveTo(mx-.045+(i+.5)*.0225,my+(i%2?.018:-.018),mx-.045+(i+1)*.0225,my);c.stroke();}
 else{const w=m=='teeth'?.036:.05,h=m=='teeth'?.03:.066,p=()=>{c.beginPath();c.moveTo(mx-w,my-.014);c.quadraticCurveTo(mx,my-.006,mx+w,my-.014);c.bezierCurveTo(mx+w*.95,my+h*.75,mx+w*.45,my+h,mx,my+h);c.bezierCurveTo(mx-w*.45,my+h,mx-w*.95,my+h*.75,mx-w,my-.014);c.closePath();};
  p();c.fillStyle=Zm?'#5f5a78':'#a8475a';c.fill();c.save();p();c.clip();ellipse(c,mx,my+h*.95,w*.72,h*.42);c.fillStyle=Zm?'#9fc4ad':'#ff9aa6';c.fill();c.fillStyle='#fff';if(Zm||o.fang){path(c,[[mx+w*.25,my-.02],[mx+w*.75,my-.02],[mx+w*.5,my+.014]]);c.fill();}else{c.beginPath();c.roundRect(mx-w*.7,my-.03,w*1.4,.03,.008);c.fill();}c.restore();p();c.lineWidth=.01;c.strokeStyle=INK;c.stroke();}
}
