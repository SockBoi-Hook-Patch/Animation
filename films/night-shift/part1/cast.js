// ---------- cast: body/head layers on the stick rig, with idle breathing, blinking and lip flap ----------
const HEADS={n:['#f6f2ea','#dcd5ca'],z:['#a9c98a','#86a86c']};
const TX=(x,s,X,Y,z,f='#fff',st=INK,sw=0,al='center')=>text(x,s,X,Y,z,f,st,sw,'Kanit',700,al);
const hy=-.765;
const hair=(x,col,q)=>{x.beginPath();x.arc(0,hy,.196,Math.PI*1.03,Math.PI*1.97);q(x);x.closePath();fillStroke(x,col,.015)};
const spikes=(...p)=>x=>p.forEach(q=>x.lineTo(...q));
const lanyard=x=>{path(x,[[-.03,-.62],[.03,-.62],[0,-.54]]);x.fillStyle='#e9e4d6';x.fill();line(x,-.05,-.62,0,-.43,.01,'#e8c04a');line(x,.05,-.62,0,-.43,.01,'#e8c04a');x.beginPath();x.roundRect(-.045,-.44,.09,.11,.012);fillStroke(x,'#fff',.01);circle(x,0,-.405,.018);x.fillStyle='#86a86c';x.fill();};
const zhair=[x=>hair(x,'#33363f',spikes([.1,-.87],[.04,-.82],[-.03,-.89],[-.1,-.81],[-.19,-.79])),
 x=>hair(x,'#5a3b34',x=>{x.quadraticCurveTo(.02,-.93,-.12,-.83)}),
 x=>{x.beginPath();x.arc(0,-.8,.195,Math.PI,0);x.closePath();fillStroke(x,'#7a3d3d',.015);x.beginPath();x.roundRect(-.27,-.83,.28,.035,.017);fillStroke(x,'#5e2c2c',.013)},
 x=>hair(x,'#8a8a78',x=>{x.quadraticCurveTo(0,-.86,-.19,-.8)}),
 x=>{circle(x,0,-.98,.07);fillStroke(x,'#2f3a30',.014);hair(x,'#2f3a30',x=>{x.quadraticCurveTo(0,-.92,-.19,-.79)})}];
const ZCOL=['#4a5068','#7c4a4a','#4f6a58','#6b5a7c','#7a6a44'];
const CAST={
 mek:{name:'เมฆ',cols:['#f7f4ec','#f7f4ec'],f0:150,face:{eyes:'half',mouth:'flat',browAng:.12},arms:{L:[.3,-.1],R:[.3,-.15]},
  body(x,o){x.beginPath();x.roundRect(-.1,-.53,.2,.27,.03);fillStroke(x,'#1f9d6b',.013);x.beginPath();x.roundRect(-.05,-.48,.1,.045,.01);fillStroke(x,'#fff',.008);
   if(o.mop){const m=o.mop,hx=m.x??.27;line(x,hx,-.92,hx+(m.dx||0),-.05,.022,'#c89a5b');x.beginPath();x.roundRect(hx+(m.dx||0)-.09,-.07,.18,.07,.02);fillStroke(x,'#dfe7ee',.012);circle(x,hx+(m.dx||0)*.55,-.42,.03);x.fillStyle=INK;x.fill();}},
  head(x){hair(x,'#2a2230',x=>{x.quadraticCurveTo(.05,-.83,-.19,-.8)});x.beginPath();x.arc(0,-.8,.185,Math.PI*1.02,Math.PI*1.98);x.closePath();fillStroke(x,'#1f9d6b',.015);x.beginPath();x.roundRect(.0,-.835,.27,.035,.017);fillStroke(x,'#17805a',.013);}},
 yi:{name:'หยี',cols:['#8a5fc0','#8a5fc0'],f0:255,face:{eyes:'happy',mouth:'smile'},arms:{L:{ik:[.02,-.4]},R:{ik:[-.02,-.4]}},
  back(x){for(const u of[-.17,.17]){circle(x,u,-.93,.085);fillStroke(x,'#3b2a3a',.015);}},
  body(x){x.beginPath();x.roundRect(-.105,-.45,.21,.2,.03);fillStroke(x,'#f3d38a',.013);line(x,-.02,-.31,.03,-.42,.009,'#a8763c');ellipse(x,.02,-.395,.022,.034,.42);fillStroke(x,'#c4602f',.009);},
  head(x){hair(x,'#3b2a3a',x=>{x.quadraticCurveTo(.12,-.86,.05,-.9);x.quadraticCurveTo(-.08,-.84,-.19,-.78)});}},
 tawan:{name:'ตะวัน',cols:['#ff7a1f','#ff7a1f'],f0:175,face:{eyes:'normal',mouth:'frown',browAng:.45,look:[.3,0]},arms:{L:[.9,-2.1],R:[.45,-.2]},
  body(x,o){if(!o.noband){x.save();x.translate(.172,-.435);x.rotate(-.38);bandage(x);x.restore();}},
  head(x){x.beginPath();x.arc(0,-.79,.215,Math.PI,Math.PI*2);x.closePath();fillStroke(x,'#ff7a1f',.016);x.beginPath();x.roundRect(-.2,-.875,.4,.06,.03);fillStroke(x,'#4b5a70',.012);}},
 keng:{name:'เก่ง',cols:['#2a3150','#2a3150'],f0:135,sweat:1,face:{eyes:'wide',mouth:'teeth',browAng:-.35,browUp:.8,look:[-.6,0]},arms:{L:{ik:[.02,-.38]},R:{ik:[.04,-.44]}},
  body(x){path(x,[[-.04,-.62],[.04,-.62],[0,-.53]]);x.fillStyle='#fff';x.fill();path(x,[[-.018,-.58],[.018,-.58],[.02,-.5],[-.02,-.5]]);fillStroke(x,'#d8312b',.009);x.beginPath();x.roundRect(-.13,-.485,.26,.19,.02);fillStroke(x,'#7a4a2c',.014);x.beginPath();x.roundRect(-.03,-.42,.06,.035,.008);fillStroke(x,'#e8c04a',.009);circle(x,-.1,-.37,.03);x.fillStyle=INK;x.fill();circle(x,.1,-.43,.03);x.fill();},
  head(x){hair(x,'#2b2430',x=>{x.quadraticCurveTo(.02,-.93,-.12,-.83)});}},
 mark:{name:'มาร์ค',cols:['#18a3a3','#18a3a3'],f0:195,face:{eyes:'normal',mouth:'frown',browAng:-.35,browUp:.6,look:[.7,-.2]},arms:{L:{ik:[.05,-.42]},R:{ik:[.27,-.6]}},
  body(x){line(x,-.045,-.6,-.05,-.5,.009,'#fff');line(x,.045,-.6,.05,-.5,.009,'#fff');},
  head(x){hair(x,'#a8683a',spikes([.12,-.85],[.08,-.9],[.02,-.84],[-.04,-.9],[-.1,-.83],[-.19,-.79]));ellipse(x,-.1,-.7,.035,.02);x.fillStyle='rgba(240,120,120,.4)';x.fill();ellipse(x,.1,-.7,.035,.02);x.fill();},
  over(x,o){if(o.nophone)return;x.save();x.translate(.27,-.64);x.rotate(.12);x.beginPath();x.roundRect(-.045,-.09,.09,.16,.016);fillStroke(x,'#2b2f3d',.012);circle(x,0,-.06,.012);x.fillStyle='#e0392f';x.fill();x.restore();}},
 thep:{name:'เทพ',cols:['#5f86b8','#5f86b8'],f0:105,belt:true,face:{eyes:'smug',mouth:'smirk',browOne:1},arms:{L:[.9,-2.2],R:[.35,-.2]},legs:{L:[.1,-.04],R:[.28,-.35]},
  body(x){path(x,[[.02,-.56],[.09,-.56],[.09,-.5],[.055,-.47],[.02,-.5]]);fillStroke(x,'#e8c04a',.009);},
  head(x){x.beginPath();x.moveTo(-.075,-.7);x.quadraticCurveTo(0,-.745,.075,-.7);x.quadraticCurveTo(0,-.715,-.075,-.7);fillStroke(x,'#8b8790',.012);
   x.beginPath();x.ellipse(0,-.95,.21,.075,0,Math.PI,0);x.lineTo(.18,-.87);x.lineTo(-.18,-.87);x.closePath();fillStroke(x,'#33456b',.015);x.beginPath();x.roundRect(-.2,-.885,.4,.035,.017);fillStroke(x,'#1d2438',.012);circle(x,0,-.94,.026);fillStroke(x,'#e8c04a',.009);}},
 zom:{name:'ชายใส่สูท',z:1,cols:['#4a5068','#4a5068'],f0:80,face:{eyes:'wide',pupil:.1,mouth:'teeth',browAng:-.2,look:[.2,-.2],blink:0},arms:{L:{ik:[-.02,-.6]},R:{ik:[.33,-.6]}},headTilt:.18,
  body(x,o){if(o.backside)line(x,0,-.55,0,-.28,.01,'#33384c');else if((o.v||0)%3==0)lanyard(x);},head(x,o){if(o.backside){circle(x,0,hy,.195);fillStroke(x,'#33363f',.016);path(x,[[-.05,-.6],[.05,-.6],[.04,-.56],[-.04,-.56]]);}else zhair[(o.v||0)%5](x);}},
};
function bandage(x){x.beginPath();x.roundRect(-.03,-.05,.06,.115,.015);fillStroke(x,'#fff',.011);line(x,-.028,-.01,.028,-.025,.007,'#b9b4bd');line(x,-.028,.03,.028,.015,.007,'#b9b4bd');}
let GT=0,SPK=null; // global time and current speaker, set by main.js
const SZ=Y=>430*(1+(Y-900)/1000);
const hash=n=>{const v=Math.sin(n*127.1+11.7)*43758.5453;return v-Math.floor(v)};
function P(x,id,X,Y,o={}){
 const c=CAST[id],q=Object.assign({},c,o),s=o.s||SZ(Y),f=q.flip||1,seed=id.length*1.7+id.charCodeAt(1)+(o.v||0)*2.3;
 const face=Object.assign({},c.face,o.face);let tilt=q.headTilt||0,bob=(o.bob||0)+(o.still?0:Math.sin(GT*2.4+seed)*.004);
 if(SPK===id&&!o.mute){const k=hash(Math.floor(GT*9)+seed);face.mouth=k<.36?'o':k<.72?'grin':(c.face.mouth==='teeth'?'teeth':'flat');tilt+=Math.sin(GT*6)*.035;bob+=Math.abs(Math.sin(GT*8))*-.006;}
 if(!c.z&&!o.still&&(GT+seed*.37)%3.3<.11)face.blink=1;
 if(id==='mark'&&!o.still)X+=Math.sin(GT*50)*s*.0035;
 if(o.walk!=null){const w=o.walk;q.legs={L:[Math.sin(w)*.5+.05,-Math.max(0,Math.sin(w+1))*.6],R:[-Math.sin(w)*.5+.05,-Math.max(0,-Math.sin(w+1))*.6]};bob-=Math.abs(Math.sin(w))*.02;}
 if(o.sit){q.legs={L:[1.15,-.25],R:[1.15,-.25]};Y+=s*.2;q.shadow=false;}
 [HEAD,HEAD_SH]=HEADS[c.z&&!o.human?'z':'n'];
 const layer=fn=>{if(!fn)return;x.save();x.translate(X,Y);x.scale(s*f,s*(q.squash||1));x.rotate(q.lean||0);x.translate(0,bob);fn(x);x.restore()};
 const htilt=fn=>x=>{x.translate(0,hy);x.rotate(tilt);x.translate(0,-hy);fn(x,q)};
 if(o.sit){x.save();ellipse(x,X,Y-s*.2,s*.27,s*.04);x.fillStyle='rgba(40,20,30,.22)';x.fill();x.restore();}
 if(c.back)layer(htilt(c.back));
 drawStick(x,Object.assign({hat:'none',belt:false},q,{x:X,y:Y,s,bob,headTilt:tilt,face,t:GT}));
 if(c.body)layer(x=>c.body(x,q));layer(htilt(c.head));if(c.over)layer(x=>c.over(x,q));if(q.palm)layer(x=>{const u=lerp(.3,.05,q.palm),v=lerp(-.5,-.75,q.palm);path(x,[[.12,-.52],[.33,-.55],[u,v]]);x.lineWidth=.035;x.lineCap=x.lineJoin='round';x.strokeStyle=INK;x.beginPath();x.moveTo(.12,-.52);x.lineTo(.33,-.52);x.lineTo(u,v);x.stroke();ellipse(x,u,v,.075,.055,-.3);fillStroke(x,'#f6f2ea',.013);});
 if(q.sweat){const k=(GT*.7)%1;sweat(x,X-s*.24,Y-s*(.92-k*.15),s*.05,1-k*k);sweat(x,X+s*.25,Y-s*(.84-((k+.5)%1)*.15),s*.04,1-((k+.5)%1)**2);}
 [HEAD,HEAD_SH]=HEADS.n;}
const Z=(x,X,Y,o={})=>{const v=o.v||0;P(x,'zom',X,Y,Object.assign({cols:[ZCOL[v%5],ZCOL[v%5]],shadow:false,lean:Math.sin(GT*1.7+v*2)*.05,headTilt:Math.sin(GT*1.3+v*3)*.2+.05,
  arms:{L:[2.2+Math.sin(GT*3+v)*.25,.1],R:[2.2+Math.sin(GT*2.6+v*1.7)*.25,.1]}},o))};
const sil=(x,X,Y,s,i,col='#151c33',glow=1)=>drawStick(x,{x:X,y:Y,s,sil:col,eyesGlow:glow,hat:'none',shadow:false,lean:Math.sin(GT*1.5+i)*.04,headTilt:Math.sin(GT*1.2+i*2)*.25,arms:{L:[2.1+Math.sin(GT*2.7+i)*.3,.2],R:[2.2+Math.sin(GT*2.3+i*2)*.3,.1]},face:{eyes:'normal',eyeR:.03}});
