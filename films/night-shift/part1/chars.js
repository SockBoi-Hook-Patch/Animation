// ---------- stick-figure rig. Units: 1 = the character's height; feet at y 0 ----------
// Thin black limbs, a small clothed body and a big white round head. Clothes and hats in cast.js are drawn in "wardrobe" space
// (head centre HY, half width RX/RY, body -.47..-.135); toHead/toBody map that space onto the figure.
const HY=-.675,RX=.235,RY=.212,LIMB='#1d1a24',LW=.0125;
const HIP=-.29,SHO=-.535,HEADY=-.75,HS=[.93,1.03];
let HEAD='#fdfaf4',HEAD_SH='#e2d9cb';
function limbPts(ox,oy,side,a1,a2,l1,l2){const ex=ox+side*Math.sin(a1)*l1,ey=oy+Math.cos(a1)*l1,b=a1+a2;return [[ox,oy],[ex,ey],[ex+side*Math.sin(b)*l2,ey+Math.cos(b)*l2],b];}
function ik(side,sx,sy,tx,ty,l1,l2,bend=1){const vx=tx-sx,vy=ty-sy;let d=Math.hypot(vx,vy);const md=(l1+l2)*.999;if(d>md)d=md;d=Math.max(d,Math.abs(l1-l2)+1e-4);
 const at=Math.atan2(side*vx,vy),al=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),be=Math.acos(clamp((l1*l1+l2*l2-d*d)/(2*l1*l2),-1,1));return [at+bend*al,-bend*(Math.PI-be)];}
const headPath=c=>{c.beginPath();c.ellipse(0,HY,RX,RY,0,0,TAU);c.closePath();};
const toHead=(c,o,f)=>{c.save();c.translate(0,-.58);c.rotate(o.headTilt||0);c.translate(0,.58+HEADY);c.scale(...HS);c.translate(0,-HY);f();c.restore();};
const toBody=(c,f)=>{c.save();c.translate(0,-.565);c.scale(.84,.84);c.translate(0,.47);f();c.restore();};
// a bent limb: two straight bones with a rounded joint
function tube(c,p,w,col){c.beginPath();c.moveTo(...p[0]);for(let i=1;i<Math.min(3,p.length);i++)c.lineTo(...p[i]);c.lineCap='round';c.lineJoin='round';if(col.ink){c.lineWidth=w+LW*2;c.strokeStyle=col.ink;c.stroke();}c.lineWidth=w;c.strokeStyle=col.c;c.stroke();}
function armPose(a,side,o){const sh=[side*.085,SHO+.03],L=.15,M=.145;if(a.ik)return limbPts(...sh,side,...ik(side,...sh,...a.ik,L,M,a.bend||1),L,M);return limbPts(...sh,side,a[0],a[1],L,M);}
function drawStick(c,o){
 const s=o.s||400,sil=o.sil,D=o.draw||{},call=f=>{if(f){c.save();f(c,o);c.restore();}},ink=sil||LIMB,lim=(w=.032)=>o.z&&!o.human&&!sil?{c:'#86b36a',ink:INK}:{c:ink};c.save();c.translate(o.x,o.y);if(o.alpha!=null)c.globalAlpha=o.alpha;
 if(o.shadow!==false&&!sil){c.save();c.scale(s,s);ellipse(c,0,0,.17,.026);c.fillStyle='rgba(90,45,10,.24)';c.fill();c.restore();}
 c.scale(s*(o.flip||1),s*(o.squash||1));c.rotate(o.lean||0);c.translate(0,o.bob||0);
 const legs=o.legs||{L:[.1,-.05],R:[.1,-.05]},arms=o.arms||{L:[.35,-.15],R:[.35,-.15]},fat=o.fat||1,cols=o.cols||['#f0696b'];
 if(!sil)toHead(c,o,()=>call(D.back));
 for(const[k,d]of[['L',-1],['R',1]]){const p=limbPts(d*.045,HIP-.02,d,legs[k][0],legs[k][1],.155,.142);tube(c,p,.032,lim());c.beginPath();c.ellipse(p[2][0]+d*.02,p[2][1]-.004,.042,.022,0,0,TAU);c.fillStyle=ink;c.fill();}
 toBody(c,()=>{const torso=()=>{const a=.1*fat,b=.128*fat;c.beginPath();c.moveTo(-a*.6,-.47);c.lineTo(a*.6,-.47);c.quadraticCurveTo(a*1.15,-.465,b,-.38);c.lineTo(b*.96,-.15);c.quadraticCurveTo(b*.95,-.125,b*.8,-.125);c.lineTo(-b*.8,-.125);c.quadraticCurveTo(-b*.95,-.125,-b*.96,-.15);c.lineTo(-b,-.38);c.quadraticCurveTo(-a*1.15,-.465,-a*.6,-.47);c.closePath();};
  torso();c.fillStyle=sil||cols[0];c.fill();
  if(!sil){c.save();torso();c.clip();if(o.top)o.top(c,o);if(o.belt){c.fillStyle='#26304a';c.fillRect(-.3,-.185,.6,.036);c.beginPath();c.roundRect(-.024,-.19,.048,.046,.01);c.fillStyle='#ffd15c';c.fill();}c.fillStyle='rgba(40,10,30,.13)';c.fillRect(.05*fat,-.6,.3,.6);c.restore();torso();fillStroke(c,null,LW);call(D.body);}});
 const A=['L','R'].map((k,i)=>[armPose(arms[k],i?1:-1,o),i?1:-1,k]);
 const arm=([p])=>{const zl=o.z&&!o.human&&!sil;if(o.sleeve&&!sil)tube(c,[p[0],p[1],[lerp(p[1][0],p[2][0],.86),lerp(p[1][1],p[2][1],.86)]],.05,{c:o.sleeve,ink:INK});else tube(c,p,.032,lim());circle(c,p[2][0],p[2][1],zl?.032:.027);if(zl)fillStroke(c,'#b9dd9f',LW);else{c.fillStyle=ink;c.fill();}};
 const high=a=>a[0][2][1]<-.57;A.filter(a=>!high(a)).forEach(arm);call(!sil&&D.hold);
 toHead(c,o,()=>{headPath(c);
  if(sil){c.fillStyle=sil;c.fill();const q=o.v||0;c.beginPath();if(q%3==0){for(let i=-2;i<3;i++){c.moveTo(i*.05-.02,HY-.18);c.lineTo(i*.075,HY-.285);c.lineTo(i*.05+.03,HY-.18);}}else if(q%3==1){c.moveTo(-.2,HY-.1);c.quadraticCurveTo(0,HY-.36,.2,HY-.1);c.lineTo(.33,HY-.09);c.lineTo(.2,HY-.06);}c.fill();}
  else{c.fillStyle=HEAD;c.fill();c.save();headPath(c);c.clip();c.beginPath();c.rect(-.4,HY-.4,.8,.8);c.ellipse(-.035,HY-.03,RX*1.02,RY*1.02,0,0,TAU,true);c.fillStyle=HEAD_SH;c.fill('evenodd');c.restore();headPath(c);fillStroke(c,null,LW);}
  drawFace(c,o.face||{},o,sil);call(!sil&&D.hair);});
 A.filter(high).forEach(arm);call(!sil&&D.over);c.restore();}
function drawFace(c,f,o,sil){
 const look=f.look||[0,0],kind=f.eyes||'normal',dx=look[0]*.03+(f.turn||0)*.05,dy=look[1]*.014,ex=.083,ey=HY+.018+dy;
 if(sil){if(o.eyesGlow)for(const d of[-1,1]){circle(c,d*.085,HY+.01,.036);c.fillStyle='#fff3b0';c.fill();circle(c,d*.085,HY+.01,.013);c.fillStyle='#b5322e';c.fill();}return;}
 const Zm=o.z&&!o.human,ln=w=>{c.lineCap='round';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=w;};
 if(o.flush)for(const d of[-1,1])for(let i=-1;i<2;i++)line(c,d*.155+i*.02+.006+dx*.4,HY+.075,d*.155+i*.02-.006+dx*.4,HY+.105,.009,'#ff6f6f');
 for(const d of[-1,1]){const x=d*ex+dx,y=ey;ln(.019);
  if(f.blink&&kind!='happy'&&kind!='squint'){c.beginPath();c.arc(x,y-.012,.036,.25,Math.PI-.25);c.stroke();continue;}
  if(kind=='squint'){c.beginPath();c.moveTo(x-d*.04,y-.032);c.lineTo(x+d*.03,y);c.lineTo(x-d*.04,y+.032);c.stroke();continue;}
  if(kind=='happy'){c.beginPath();c.arc(x,y+.022,.042,Math.PI*1.12,Math.PI*1.88);c.stroke();if(o.lash)line(c,x+d*.042,y+.006,x+d*.064,y-.008,.014);continue;}
  const wide=kind=='wide',low=kind=='half'?.42:kind=='smug'?.46:0,r=wide?.067:Zm?.058:.053,big=Zm&&d>0?1.2:1;
  const eye=()=>circle(c,x,y,r*big);eye();c.fillStyle='#fff';c.fill();c.save();eye();c.clip();
  const ir=wide?.018:f.pupil?Math.max(.013,f.pupil*.08):Zm?.019:.027,px=x+look[0]*(r-ir)*.62,py=y+look[1]*(r-ir)*.62+(low?.012:0);
  circle(c,px,py,ir);c.fillStyle=Zm?'#b5322e':INK;c.fill();if(!Zm&&!wide){circle(c,px-.009,py-.01,.008);c.fillStyle='#fff';c.fill();}
  if(low){c.fillStyle=HEAD_SH;c.fillRect(x-.1,y-.1,.2,.1-r+r*2*low);}
  c.restore();eye();ln(.014);c.stroke();if(low)line(c,x-r*.98,y-r+r*2*low,x+r*.98,y-r+r*2*low,.017);
  if(o.lash){line(c,x+d*r*.75,y-r*.7,x+d*(r+.02),y-r*1.05,.013);line(c,x+d*r*.97,y-r*.25,x+d*(r+.028),y-r*.45,.013);}
  if(o.bags){c.beginPath();c.arc(x,y+.022,.056,.7,Math.PI-.7);ln(.008);c.stroke();}
 }
 if(f.brow!==false){const by=HY-.068-(kind=='wide'?.018:0)-(f.browUp||0)*.02+dy*.6,ba=(f.browAng||0);for(const d of[-1,1]){const up=f.browOne&&d===f.browOne?.03:0;c.save();c.translate(d*ex+dx,by-up);c.rotate(d*ba);c.beginPath();c.moveTo(-.04,0);c.lineTo(.04,0);ln((o.browW||.016)*1.15);c.strokeStyle=o.browCol||INK;c.stroke();c.restore();}}
 const mx=dx*1.1,my=HY+.122+dy,m=f.mouth||'smile';ln(.016);
 if(m=='smile'){c.beginPath();c.arc(mx,my-.03,.046,.45,Math.PI-.45);c.stroke();}
 else if(m=='flat')line(c,mx-.032,my,mx+.032,my,.016);
 else if(m=='frown'){c.beginPath();c.arc(mx,my+.036,.042,Math.PI+.6,-.6);c.stroke();}
 else if(m=='smirk'){c.beginPath();c.moveTo(mx-.036,my+.004);c.quadraticCurveTo(mx+.016,my+.026,mx+.046,my-.018);c.stroke();}
 else if(m=='o'){ellipse(c,mx,my+.006,.026,.033);fillStroke(c,'#7a1f30',.011);}
 else if(m=='teeth'&&!Zm){c.beginPath();c.roundRect(mx-.055,my-.02,.11,.042,.016);fillStroke(c,'#fff',.01);for(let i=-1;i<2;i++)line(c,mx+i*.026,my-.018,mx+i*.026,my+.02,.007);}
 else{const w=m=='teeth'?.07:.066,h=m=='teeth'?.04:.078,p=()=>{c.beginPath();c.moveTo(mx-w,my-.02);c.lineTo(mx+w,my-.02);c.bezierCurveTo(mx+w,my+h*.8,mx+w*.5,my+h,mx,my+h);c.bezierCurveTo(mx-w*.5,my+h,mx-w,my+h*.8,mx-w,my-.02);c.closePath();};
  p();c.fillStyle=Zm?'#4c1420':'#7a1f30';c.fill();c.save();p();c.clip();c.fillStyle='#ff8a8a';if(!Zm){ellipse(c,mx,my+h*.98,w*.7,h*.42);c.fill();}c.fillStyle='#fff';if(Zm){for(const u of[-.6,-.1,.45]){path(c,[[mx+w*u-.014,my-.03],[mx+w*u+.018,my-.03],[mx+w*u,my+.016]]);c.fill();}for(const u of[-.3,.25]){path(c,[[mx+w*u-.014,my+h],[mx+w*u+.018,my+h],[mx+w*u,my+h-.034]]);c.fill();}}else c.fillRect(mx-w*.8,my-.03,w*1.6,.027);c.restore();p();fillStroke(c,null,.011);}
}
