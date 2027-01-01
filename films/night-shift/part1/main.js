const canvas=document.getElementById('c');canvas.width=W;canvas.height=H;const X2=canvas.getContext('2d');
const TOTAL_FRAMES=Math.round(TOTAL*FPS);
const WHO={door:['ประตูร้าน','#ffb457'],yi:['หยี','#c9a2ff'],tawan:['ตะวัน','#ff9a52'],keng:['เก่ง','#9fb4ff'],mark:['มาร์ค','#5fe0dc'],thep:['เทพ','#8fc0ff'],mek:['เมฆ','#6fe0ad'],zom:['ชายใส่สูท','#b5e08a'],mgr:['ผู้จัดการ','#ffe14d']};
// long lines are split into chunks at spaces so the viewer never reads more than ~34 characters at a time
const chunks={};for(const b of BEATS)if(b.t){const out=[];let c='';for(const w of b.t.split(' ')){if(c&&(c+' '+w).length>34){out.push(c);c=w;}else c=c?c+' '+w:w;}if(c)out.push(c);const n=out.reduce((a,s)=>a+s.length,0);let t=b.start;chunks[b.id]=out.map(s=>{const e=t+b.d*s.length/n,r=[s,t,e];t=e;return r});}
function subtitle(x,T,b){const ch=chunks[b.id].find(c=>T>=c[1]&&T<c[2]+.001);if(!ch)return;const s=ch[0],y=1012,size=54;x.save();x.setTransform(1,0,0,1,0,0);
 if(!b.vo){const[n,c]=WHO[b.who];x.font='700 32px Kanit';const w=x.measureText(n).width+36;x.beginPath();x.roundRect(960-w/2,y-88,w,46,12);fillStroke(x,c,4);TX(x,n,960,y-63,32,INK);}
 TX(x,s,960,y,size,b.vo?'#fff':WHO[b.who][1],'#111',14);x.restore();}
const grains=[0].map(k=>{const g=document.createElement('canvas');g.width=g.height=256;const c=g.getContext('2d'),d=c.createImageData(256,256),R=rng(k*99+7);for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=4;}c.putImageData(d,0,0);return g;});
const vig=(()=>{const g=X2.createRadialGradient(960,540,520,960,540,1180);g.addColorStop(0,'rgba(60,40,110,0)');g.addColorStop(1,'rgba(60,40,110,.22)');return g;})();
window.render=T=>{GT=T;const b=BEATS.find(b=>b.t&&T>=b.start&&T<b.end);SPK=b&&!b.vo?b.who:null;let i=0;while(i<SHOTS.length-1&&SHOTS[i+1].start<=T+1e-6)i++;const s=SHOTS[i],x=X2;
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,W,H);x.save();s.draw(x,T-s.start,T);x.restore();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;
 x.fillStyle=vig;x.fillRect(0,0,W,H);x.fillStyle=x.createPattern(grains[0],'repeat');x.fillRect(0,0,W,H);if(b)subtitle(x,T,b);return s.id;};
window.grab=(q=.93)=>canvas.toDataURL('image/jpeg',q);
Promise.all(['กะดึก','PART 1'].map(s=>document.fonts.load('700 40px Kanit',s))).then(()=>{window.READY=true;const t=new URLSearchParams(location.search).get('t');if(t)render(+t);});
