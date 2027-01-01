// The same acting for every 3-D style. A person is {set(pose), hand(side), head()}; poses are in metres and degrees, arms = [forward, out, bend].
import{S,shot,CUT,DUR,mouth,clamp,lerp,ss}from'/story.js';
export const LOOK={
 mek:{skin:'#ffd9bd',hair:'#2f2733',top:'#ffffff',apron:'#35a883',pants:'#56618f',shoes:'#ffffff'},
 thep:{skin:'#eebd94',hair:'#a4a7b5',top:'#8ab8ee',pants:'#34507f',shoes:'#26304a',badge:'#ffd15c',tash:'#b9bcc8'},
 tawan:{skin:'#f6c9a2',hair:'#5a3625',top:'#ff8b3d',pants:'#4a4f63',shoes:'#f2f2f2',wrap:'#ffffff',band:'#fff0c8'},
 zom:{skin:'#a8d596',hair:'#3b3f4c',top:'#5b6490',pants:'#4a5174',shoes:'#5a4438',tie:'#d9534f',shirt:'#f3f3ee'}};
export const SHOT=[[[.2,1.55,4.9,.35,1.2,-1],[.25,1.5,4.3,.4,1.18,-1]],[[3.1,1.5,2.5,2.72,1.34,.2],[3.0,1.5,2.1,2.7,1.4,.2]],[[-.35,1.45,3.0,-.12,1.18,0],[-.3,1.4,2.65,-.12,1.22,0]],[[.4,1.6,4.0,.22,1.42,0],[.35,1.58,3.65,.18,1.44,0]]];
export function direct(W,t){ // W = {mek,zom,tawan,thep,mop(a,b,onFloor),shop,cam(pos,look,roll,fov),s:{...}}
 const o=W.s||{},s=shot(t),k=S.walk(t),w=Math.sin(S.step(t)),p=S.push(t),b=S.bite(t),fight=t>1.6,end=s==3,say=(who,y,n)=>mouth(who,t)>.2?y:n;
 for(const l of W.shop.leaf)l.set(S.open(t));
 const mx=-.72+p*.04,turn=clamp((k-.45)*2),zx=lerp(.05,o.gap??.5,turn)+p*.05,zz=lerp(-3.9,.12,k);
 if(end)W.zom.set({x:mx+(o.bx??.16),z:o.bz??-.2,y:(o.by??.42)-.06*b,yaw:-12,lean:(o.bl??20)+6*b,roll:4*Math.sin(t*3),head:[(o.bp??14)+12*b,0,8*Math.sin(t*5)],armL:[78,-4,34],armR:[78,-4,34],legL:[0,6,24],legR:[0,6,24],face:'zomb',open:1-b});
 else W.zom.set({x:zx,z:zz,yaw:lerp(0,-72,turn),lean:fight?10+4*p:5,roll:5*Math.sin(t*4),head:[-8,0,10*Math.sin(t*3.1)],armL:[88+8*w,6,8],armR:[80-8*w,8,14],legL:[k<1?26*w:12+4*p,4,8],legR:[k<1?-26*w:-16,4,10],face:'zomb',open:.5+.5*Math.sin(t*9)});
 W.mek.set({x:mx,z:.32,yaw:end?14:s==2?40:lerp(0,48,S.scare(t)),lean:end?4:fight?6+2*p:0,roll:fight&&!end?-3:0,head:[end?4+5*b:0,s==2?-26:end?8:0,end?-5*b:0],armL:end?[10,8,14]:[fight?72:18,4,fight?28:34],armR:end?[34,6,62]:[fight?74:24,6,fight?30:50],legL:[fight&&!end?-14:0,7,4],legR:[fight&&!end?20:0,7,end?4:14],face:s==0&&t>.95?'shock':'bored',open:s==0?0:say('mek',1,0)});
 const P=s==1,fl=Math.sin(t*19);
 W.thep.set({x:2.7,z:P?.2:.1,y:(P||s==0&&t>1)?Math.abs(Math.sin(t*12))*.05:0,yaw:P?8:-30,lean:P?4:0,roll:P?3*fl:0,head:[0,0,P?4*fl:0],armL:s==0&&t<1?[6,8,10]:[150+14*fl,26,34],armR:s==0&&t<1?[6,8,10]:[150-14*fl,26,34],legL:[6*fl,8,6],legR:[-6*fl,8,6],face:s==0&&t<1?'calm':P?'yell':'scared',open:P?say('thep',1,0):0});
 W.tawan.set({x:P?1.1:1.5,z:P?-1.1:.1,yaw:end?-22:-28,lean:end?7:0,roll:0,head:[0,end?10:0,0],armR:s==0&&t<1.1?[8,8,12]:end?[84+5*fl*mouth('tawan',t),-26,2]:[60,16,80],armL:s==0&&t<1.1?[8,8,12]:end?[30,24,70]:[64,14,84],legL:[0,7,4],legR:[0,7,4],face:t<1.1?'calm':end?'yell':'shock',open:end?say('tawan',1,0):0});
 W.after&&W.after();
 if(fight&&!end){const a=W.mek.hand('L'),h=W.zom.head();W.mop(a.clone().lerp(h,-.55),h,false);}else{const a=W.mek.hand('R');W.mop(a.clone().setY(a.y+.5*(W.u||1)),a.clone().setY(.1*(W.u||1)),true);}
 const c=(W.shots||SHOT)[s],q=ss(0,1,(t-CUT[s])/((CUT[s+1]||DUR)-CUT[s])),v=c[0].map((x,i)=>lerp(x,c[1][i],q));W.cam(v.slice(0,3),v.slice(3),.008*Math.sin(t*2)+(s==2?.008*Math.sin(t*17):0),s?42:48);
 return{s,b,p};}
// a face on a square canvas, in several handwritings. f: calm bored shock yell scared zomb; open 0/1
export function face(g,S,who,f,open,k){const L=LOOK[who],u=S/100,z=f=='zomb',D='#2a2030',c=(x,y,r,q,ry)=>{g.fillStyle=q;g.beginPath();g.ellipse(x*u,y*u,r*u,(ry||r)*u,0,0,7);g.fill();},R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(x*u,y*u,w*u,h*u);},ln=(w,q,...p)=>{g.strokeStyle=q;g.lineWidth=w*u;g.lineCap='round';g.beginPath();g.moveTo(p[0]*u,p[1]*u);p.length>4?g.quadraticCurveTo(p[2]*u,p[3]*u,p[4]*u,p[5]*u):g.lineTo(p[2]*u,p[3]*u);g.stroke();};
 const wide=f=='shock'||f=='yell'||f=='scared',ex=k.ex||21,ey=k.ey||46;
 if(k.px){ // pixel face on a 16-grid: 1px = 6.25
  const q=(x,y,w,h,col)=>R(x*6.25,y*6.25,w*6.25,h*6.25,col);if(who!='zom'){}for(const s of[0,1]){const x=s?10:3;q(x,wide?6:7,3,wide?3:2,'#ffffff');q(s?10:5,7,1,f=='bored'?1:2,z?'#d04a4a':D);if(f=='bored')q(x,7,3,1,'#d9a98a');q(x,wide?4:5,3,1,who=='zom'?'#4a6a44':L.hair);}
  if(z){q(5,11,6,open>.5?4:2,'#5a1f2a');q(5,11,2,1,'#fff');q(9,11,2,1,'#fff');q(2,9,2,1,'#7fb070');}else if(open>.5){q(5,11,6,3,'#7a2530');q(6,13,4,1,'#ff8a8a');}else q(6,12,4,1,'#8a4a40');if(L.tash){q(4,10,8,1,L.tash);}if(who!='zom'){q(2,10,2,1,'#ffb4a4');q(12,10,2,1,'#ffb4a4');}return;}
 for(const s of[-1,1]){const x=50+s*ex;if(!z)c(x+s*6,ey+20,8,'rgba(255,120,110,.38)',5);
  if(k.dot&&!wide&&!z){c(x,ey,5.5,D,7);c(x-1.5,ey-2.5,1.8,'#fff');}else{c(x,ey,wide?13:11,'#fff',wide?15:12);if(k.line){g.strokeStyle=D;g.lineWidth=2*u;g.beginPath();g.ellipse(x*u,ey*u,(wide?13:11)*u,(wide?15:12)*u,0,0,7);g.stroke();}c(x-s*(z?3:1),ey+(f=='bored'?2:0),wide?4:z?3.5:6,z?'#c03a3a':D,wide?4.5:z?3.5:7);if(!z)c(x-s-2,ey-2,1.6,'#fff');}
  if(f=='bored'){g.fillStyle=L.skin;g.fillRect((x-15)*u,(ey-17)*u,30*u,15*u);ln(3,D,x-12,ey-1,x+12,ey-1);}
  const by=ey-(wide?24:18),d=f=='yell'?-5:f=='scared'||f=='shock'?5:z?-4:0;ln(4.5,z?'#4a6a44':L.hair,x-s*9,by-d*-.6,x+s*9,by+d*.8);}
 const my=k.my||74;
 if(z){c(50,my+2,17,'#5a1f2a',6+9*open);R(40,my-5-6*open,6,5,'#fff');R(53,my-5-6*open,6,5,'#fff');R(46,my+4+7*open,6,-5,'#fff');ln(2,'#6c9a5e',24,64,34,70);ln(2,'#6c9a5e',27,70,32,63);}
 else if(open>.5){c(50,my+1,f=='yell'?15:11,'#7a2530',f=='yell'?13:9);c(50,my+8,8,'#ff8a8a',4);R(41,my-10+(f=='yell'?0:3),18,4,'#fff');}
 else if(f=='shock')c(50,my,6,'#7a2530',7);else if(f=='scared'||f=='yell')ln(3.5,D,38,my+3,50,my-5,62,my+3);else if(f=='bored')ln(3.5,D,42,my,58,my);else ln(3.5,D,40,my-1,50,my+6,60,my-1);
 if(L.tash&&k.tash!==0){g.fillStyle=L.tash;g.beginPath();g.ellipse(41*u,(my-9)*u,12*u,5*u,-.2,0,7);g.ellipse(59*u,(my-9)*u,12*u,5*u,.2,0,7);g.fill();}}
