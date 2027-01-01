const canvas=document.getElementById('c');canvas.width=W;canvas.height=H;const X2=canvas.getContext('2d');
const TOTAL_FRAMES=Math.round(TOTAL*FPS);
const WHO={door:['ประตูร้าน','#ffb457'],yi:['หยี','#c9a2ff'],tawan:['ตะวัน','#ff9a52'],keng:['เก่ง','#9fb4ff'],mark:['มาร์ค','#5fe0dc'],thep:['เทพ','#8fc0ff'],mek:['เมฆ','#6fe0ad'],zom:['ชายใส่สูท','#b5e08a'],mgr:['ผู้จัดการ','#ffe14d']};
// long lines are split into chunks at spaces so the viewer never reads more than ~34 characters at a time
const chunks={};for(const b of BEATS)if(b.t){const out=[];let c='';for(const w of b.t.split(' ')){if(c&&(c+' '+w).length>34){out.push(c);c=w;}else c=c?c+' '+w:w;}if(c)out.push(c);const n=out.reduce((a,s)=>a+s.length,0);let t=b.start;chunks[b.id]=out.map(s=>{const e=t+b.d*s.length/n,r=[s,t,e];t=e;return r});}
function subtitle(x,T,b){const ch=chunks[b.id].find(c=>T>=c[1]&&T<c[2]+.001);if(!ch)return;const s=ch[0],y=1012,size=60;x.save();const pk=clamp((T-ch[1])/.14),ps=.82+.18*backOut(pk);x.setTransform(ps,0,0,ps,960*(1-ps),y*(1-ps));
 if(!b.vo){const[n,c]=WHO[b.who];x.font='700 32px Kanit';const w=x.measureText(n).width+36;x.beginPath();x.roundRect(960-w/2,y-88,w,46,12);fillStroke(x,c,4);TX(x,n,960,y-63,32,INK);}
 TX(x,s,960,y,size,b.vo?'#fff':WHO[b.who][1],'#111',18);x.restore();}
const grains=[0].map(k=>{const g=document.createElement('canvas');g.width=g.height=256;const c=g.getContext('2d'),d=c.createImageData(256,256),R=rng(k*99+7);for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=4;}c.putImageData(d,0,0);return g;});
const vig=(()=>{const g=X2.createRadialGradient(960,540,520,960,540,1180);g.addColorStop(0,'rgba(120,50,0,0)');g.addColorStop(1,'rgba(110,40,0,.28)');return g;})();
// whip-pans join the scenes: for a few frames on each side of the cut the picture slides and smears sideways
const WHIP=window.WHIPS||['title','name','msg','ch1','lamps','turn','freeze','hero','torch','ph1','sway','one1','sus1','q','end1','card'],tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;const TC=tmp.getContext('2d');
function whip(x,T){const U=.15;for(const s of SHOTS){if(!WHIP.includes(s.id))continue;const d=T-s.start;if(d<-U||d>=U)continue;const u=1-Math.abs(d)/U,off=-Math.sign(d||1)*-1*u*u*W*.8,sm=u*420;TC.setTransform(1,0,0,1,0,0);TC.drawImage(canvas,0,0);const n=14;for(let i=0;i<n;i++){let o=(off+(i/(n-1)-.5)*sm)%W;x.globalAlpha=1/(i+1);x.drawImage(tmp,o,0);x.drawImage(tmp,o>0?o-W:o+W,0);}x.globalAlpha=1;return;}}
window.render=T=>{RT=T;GT=Math.floor(T*12+1e-6)/12;const b=BEATS.find(b=>b.t&&T>=b.start&&T<b.end);SPK=b&&!b.vo?b.who:null;let i=0;while(i<SHOTS.length-1&&SHOTS[i+1].start<=T+1e-6)i++;const s=SHOTS[i],x=X2;
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,W,H);x.save();LT=T-s.start;const st=Math.max(s.start,GT);s.draw(x,st-s.start,st);x.restore();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;
 whip(x,T);x.fillStyle=vig;x.fillRect(0,0,W,H);x.fillStyle=x.createPattern(grains[0],'repeat');x.fillRect(0,0,W,H);if(b)subtitle(x,T,b);return s.id;};
window.grab=(q=.93)=>canvas.toDataURL('image/jpeg',q);
Promise.all(['กะดึก','PART 1'].map(s=>document.fonts.load('700 40px Kanit',s))).then(()=>{window.READY=true;const t=new URLSearchParams(location.search).get('t');if(t)render(+t);});
