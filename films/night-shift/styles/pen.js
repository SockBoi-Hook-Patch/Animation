// A 2-D pen that only ever draws closed point lists, in screen pixels, so a style can decide what a "filled shape" is: ink, wax, paint, paper, glass tube...
import{clamp,lerp}from'/story.js';
export const TAU=Math.PI*2;
const H=(i,j,s)=>{let h=Math.imul(i|0,374761393)^Math.imul(j|0,668265263)^Math.imul(s|0,1442695041);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
export const noise=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return lerp(lerp(H(i,j,s),H(i+1,j,s),u),lerp(H(i,j+1,s),H(i+1,j+1,s),u),v);};
export const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');
export const mix=(a,b,k)=>{const A=rgb(a),B=rgb(b);return hex(A.map((v,i)=>lerp(v,B[i],k)));},dark=(c,k=.25)=>mix(c,'#1a1030',k),light=(c,k=.25)=>mix(c,'#ffffff',k),lum=c=>{const[r,g,b]=rgb(c);return(.3*r+.59*g+.11*b)/255;};
export const E=(x,y,a,b=a,r=0,s=0,e=TAU)=>{const n=Math.max(8,Math.round(34*(e-s)/TAU)),o=[],c=Math.cos(r),q=Math.sin(r),full=e-s>6.2;for(let i=0;i<=(full?n-1:n);i++){const t=s+(e-s)*i/n,X=a*Math.cos(t),Y=b*Math.sin(t);o.push([x+X*c-Y*q,y+X*q+Y*c]);}return o;};
export const R=(x,y,w,h,r=0)=>{if(!r)return[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];r=Math.min(r,w/2,h/2);const o=[];for(const[cx,cy,a]of[[x+r,y+r,2],[x+w-r,y+r,3],[x+w-r,y+h-r,0],[x+r,y+h-r,1]])for(let i=0;i<=6;i++){const t=(a+i/6)*Math.PI/2;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t)]);}return o;};
export const curve=(...p)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<7;k++){const t=k/7,t2=t*t,t3=t2*t;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)));}}o.push(p[p.length-1]);return o;};
export const ribbon=(p,w0,w1=w0)=>{const A=[],B=[],n=p.length;let a0,a1;for(let i=0;i<n;i++){const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],t=Math.atan2(b[1]-a[1],b[0]-a[0]),w=lerp(w0,w1,i/(n-1))/2,s=Math.sin(t),c=Math.cos(t);if(!i)a0=t;a1=t;A.push([p[i][0]-s*w,p[i][1]+c*w]);B.unshift([p[i][0]+s*w,p[i][1]-c*w]);}
 return[...E(...p[0],w0/2,w0/2,0,a0+Math.PI/2,a0+Math.PI*1.5).reverse(),...A,...E(...p[n-1],w1/2,w1/2,0,a1-Math.PI/2,a1+Math.PI/2).reverse(),...B];};
export class Pen{constructor(g,st){this.g=g;this.st=st;this.m=[1,0,0,1,0,0];this.S=[];this.k=1;this.seed=0;}
 push(){this.S.push([...this.m,this.k]);return this;}pop(){const a=this.S.pop();this.k=a.pop();this.m=a;return this;}
 tr(x,y){const m=this.m;m[4]+=m[0]*x+m[2]*y;m[5]+=m[1]*x+m[3]*y;return this;}rot(r){const[a,b,c,d]=this.m,C=Math.cos(r),s=Math.sin(r);this.m.splice(0,4,a*C+c*s,b*C+d*s,c*C-a*s,d*C-b*s);return this;}sc(x,y=x){const m=this.m;m[0]*=x;m[1]*=x;m[2]*=y;m[3]*=y;this.k*=Math.abs(y);return this;}
 at([x,y]){const m=this.m;return[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];}
 pts(p,closed=true){let q=p.map(a=>this.at(a));const j=this.st.jit;if(!j)return q;const o=[],n=q.length;for(let i=0;i<(closed?n:n-1);i++){const a=q[i],b=q[(i+1)%n],d=Math.hypot(b[0]-a[0],b[1]-a[1]),c=Math.max(1,Math.ceil(d/26));for(let k=0;k<c;k++)o.push([lerp(a[0],b[0],k/c),lerp(a[1],b[1],k/c)]);}if(!closed)o.push(q[n-1]);return o.map(([x,y])=>[x+(noise(x/34,y/34,this.seed*7+1)-.5)*2*j,y+(noise(x/34,y/34,this.seed*7+4)-.5)*2*j]);}
 fill(p,c,o={}){const q=this.pts(p);c=this.st.col?this.st.col(c,o):c;this.st.paint(this.g,q,c,o,this);return this;}
 line(p,c,w,o={}){const q=this.pts(p,false);c=this.st.col?this.st.col(c,{...o,line:1}):c;(this.st.stroke||stroke)(this.g,q,c,Math.max(w*this.k,this.st.minw||1),o,this);return this;}
 text(s,x,y,z,c,font,o={}){if(this.st.noText)return;const g=this.g;g.save();g.transform(...this.m);g.font=`${font||this.st.font||'700 10px Kanit'}`.replace(/\d+px/,z+'px');g.textAlign='center';g.textBaseline='middle';g.fillStyle=this.st.col?this.st.col(c,{text:1}):c;if(this.st.textGlow){g.shadowColor=g.fillStyle;g.shadowBlur=18;}g.fillText(s,x,y);g.restore();}}
export const trace=(g,q,close=true)=>{g.beginPath();q.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));if(close)g.closePath();};
export const stroke=(g,q,c,w)=>{trace(g,q,false);g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke();};
