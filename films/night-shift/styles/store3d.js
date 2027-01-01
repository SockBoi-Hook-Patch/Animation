// The 25-o'clock shop, built from whatever boxes a style hands over. B.box(w,h,d,colour,x,y,z), B.cyl(r,h,colour,x,y,z), B.pic(canvas,w,h,x,y,z,{glow}) ; metres.
const G=['#f2747a','#ffc45c','#7cc7a0','#6fa8e6','#b18fe0','#ff9ec4','#f7e28b','#7fd0d0'];
export const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
export const sign=()=>cv(1024,170,(g,w,h)=>{g.fillStyle='#35a883';g.fillRect(0,0,w,h);g.fillStyle='#fff8e0';g.textAlign='center';g.textBaseline='middle';g.font='700 112px Kanit';g.fillText('25 น.',330,h/2+6);g.font='700 64px Kanit';g.fillText('เปิดตลอด',700,h/2+6);});
export const night=(W=1024,H=640)=>cv(W,H,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1d1b47');q.addColorStop(1,'#5b4c94');g.fillStyle=q;g.fillRect(0,0,w,h);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;g.fillStyle='#fff';for(let i=0;i<90;i++)g.fillRect(r()*w,r()*h*.6,2.5,2.5);for(let i=0;i<14;i++){const x=i*w/13-50,b=h*(.35+r()*.3);g.fillStyle='#2c2860';g.fillRect(x,b,w/11,h);g.fillStyle='#ffd98a';for(let k=0;k<12;k++)if(r()<.45)g.fillRect(x+12+(k%3)*24,b+18+Math.floor(k/3)*36,11,16);}g.fillStyle='#ffe9ad';g.beginPath();g.arc(w*.76,h*.18,36,0,7);g.fill();});
export function store(B,o={}){
 const wall=o.wall||'#f6e3cf',W=o.w||4.6,H=o.h||4.8,z=-2.6,D={};
 // floor and walls
 if(!o.noFloor)for(let i=0;i<14;i++)for(let k=0;k<9;k++)B.box(.98*(2*W/14),.06,.98*.8,(i+k)%2?'#f3dcd0':'#fdf0e4',-W+(i+.5)*2*W/14,-.03,z+.4+k*.8);
 for(const s of[-1,1])B.box(W-1.25,H,.16,wall,s*(1.25+(W-1.25)/2),H/2,z);B.box(2.5,H-2.4,.16,wall,0,2.4+(H-2.4)/2,z);
 for(const s of[-1,1])B.box(.16,H,7,wall,s*(W+.05),H/2,z+3.4);
 B.box(2*W,.12,.2,'#35a883',0,3.0,z+.08);B.pic(sign(),2.5,.42,0,2.72,z+.12,{glow:1});
 B.pic(night(),7,3.9,0,1.3,z-3.2,{glow:1});B.box(9,.06,3.2,'#4c4580',0,-.05,z-1.7);
 // door frame and leaves
 for(const s of[-1,1])B.box(.09,2.35,.2,'#dfe6f5',s*1.25,1.17,z+.02);B.box(2.6,.1,.22,'#dfe6f5',0,2.35,z+.02);
 D.bell=B.box(.34,.18,.14,'#ffd15c',0,2.28,z+.2);
 D.leaf=[-1,1].map(s=>{const g=B.group();const m=(...a)=>{const q=B.box(...a);g.add(q)};m(.07,2.25,.06,'#dfe6f5',-.58,1.13,0);m(.07,2.25,.06,'#dfe6f5',.58,1.13,0);m(1.2,.08,.06,'#dfe6f5',0,.06,0);m(1.2,.08,.06,'#dfe6f5',0,2.24,0);m(.05,.5,.1,'#ffd15c',-s*.44,1.1,.05);const gl=B.glass&&B.glass(1.1,2.15);if(gl){gl.position.set(0,1.13,0);g.add(gl);}g.position.z=z*(1);return{set:k=>{g.position.x=(s*(.61+k*.62))*(B.u||1);g.position.z=(z-.06)*(B.u||1);}};});
 const shelf=(x,w,rows,cool)=>{B.box(w,2.3,.1,cool?'#dff2fb':'#e8c9ab',x,1.15,z+.14);B.box(.08,2.35,.6,cool?'#eef6ff':'#fff6ea',x-w/2,1.17,z+.36);B.box(.08,2.35,.6,cool?'#eef6ff':'#fff6ea',x+w/2,1.17,z+.36);B.box(w+.1,.1,.62,cool?'#8fd0ee':'#fff6ea',x,2.38,z+.36);
  for(let r=0;r<rows;r++){const y=.18+r*2.1/rows;B.box(w,.06,.56,'#fff6ea',x,y,z+.36);const n=Math.floor(w/.2);for(let i=0;i<n;i++){const c=G[(i*3+r*5+(cool?2:0))%8],X=x-w/2+.16+i*(w-.2)/n,h=.24+.1*((i*7+r*3)%3)/2;if(cool||(i+r)%3==0){B.cyl(.06,h,c,X,y+.03+h/2,z+.44);B.cyl(.03,.09,'#fff6ea',X,y+.07+h,z+.44);}else B.box(.14,h,.12,c,X,y+.03+h/2,z+.44);}}};
 shelf(-2.95,2.9,4,false);shelf(2.95,2.9,4,true);
 // counter with till and steamer
 const cx=o.cx??-3.3,cz=o.cz??-.5;B.box(2.2,.9,.7,'#4fc29b',cx,.45,cz);B.box(2.34,.08,.8,'#fff3dd',cx,.94,cz);B.box(.3,.28,.02,'#f2747a',cx,.5,cz+.36);B.box(.5,.34,.36,'#b18fe0',cx-.5,1.15,cz);B.box(.38,.2,.02,'#d6f5e2',cx-.5,1.18,cz+.19);B.box(.56,.44,.4,'#ffe9bd',cx+.55,1.2,cz);B.box(.6,.05,.44,'#d79a5b',cx+.55,1.44,cz);for(let i=0;i<3;i++)B.cyl(.07,.1,'#fff6df',cx+.38+i*.17,1.08,cz+.21);
 return D;}
// hats and props that keep a person the same person in every style. r = head radius in metres, origin = middle of the head, +z = face
export function gear(B,who,r,o={}){const g=B.group(),p=(k,...a)=>{const m=B[k](...a);g.add(m);return m},y=o.y??r*.45;
 if(who=='mek'){p('dome',r*1.16,'#35a883',0,y,0,.95);p('box',r*1.7,r*.13,r*1.1,'#237f61',0,y+r*.08,r*1.25);p('pic',cv(128,96,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#35a883';c.font='700 78px Kanit';c.textAlign='center';c.fillText('25',w/2,78)}),r*.62,r*.45,0,y+r*.58,r*1.13,{});}
 if(who=='thep'){p('cyl',r*1.16,r*.42,'#33507f',0,y+r*.16,0);p('cyl',r*1.5,r*.4,'#4f7cc2',0,y+r*.55,0);p('box',r*1.7,r*.1,r*.8,'#1f2c47',0,y+r*.02,r*1.15);p('box',r*.34,r*.34,r*.1,'#ffd15c',0,y+r*.5,r*1.5);if(!o.noTash){p('box',r*.95,r*.2,r*.16,'#b9bcc8',0,-r*.28*(o.tash||1),r*(o.face||1.04));}}
 if(who=='tawan'){p('dome',r*1.24,'#ff7f2a',0,y-r*.12,0,1.05);p('box',r*1.9,r*.42,r*.14,'#8fd3ee',0,y+r*.42,r*1.16);p('box',r*.3,r*.2,r*.1,'#ffe27a',0,y+r*.95,r*.98);for(const s of[-1,1])p('box',r*.1,r*1.1,r*.3,'#d86516',s*r*1.12,y-r*.6,0);}
 return g;}
export function stick(T,scene,mat,r,mk){const m=new T.Mesh(mk||new T.CylinderGeometry(r,r,1,10),mat);m.castShadow=true;scene.add(m);const u=new T.Vector3(0,1,0),d=new T.Vector3();return{m,set(a,b){d.copy(b).sub(a);const l=d.length();m.position.copy(a).addScaledVector(d,.5);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(u,d.normalize());}};}
export const canvasTex=(T,c)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;};
