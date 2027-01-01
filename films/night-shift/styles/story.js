// The one 10-second scene every style retells, so that only the look changes. Metres, +z to the camera. Everything is a function of t.
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
export const LINES=[ // id, who, start, seconds, text
 ['ch0','door',.2,1.47,'ยินดีต้อนรับค่ะ!'],['cl1','thep',1.85,1.54,'ปิดประตู! ปิดประตูเร็ว!'],['cl2','mek',3.65,1.1,'ปิดไม่ได้ครับ!'],['cl2b','mek',4.85,2.8,'ร้านเราเปิดยี่สิบสี่ชั่วโมง!'],['cl3','tawan',7.8,1.93,'พี่! มันจะกินหัวพี่อยู่แล้ว!']];
export const WHO={door:['ประตูร้าน','#ffb35c'],thep:['เทพ','#8ec5ff'],mek:['เมฆ','#7fe3b4'],tawan:['ตะวัน','#ffa765']};
export const CUT=[0,1.75,3.52,7.68];           // wide, Thep, the fight, all three
export const DUR=10;
export const shot=t=>t<CUT[1]?0:t<CUT[2]?1:t<CUT[3]?2:3;
export const on12=t=>Math.floor(t*12+1e-4)/12,on8=t=>Math.floor(t*8+1e-4)/8;
export const line=t=>LINES.find(l=>t>=l[2]-.02&&t<l[2]+l[3]);
export const mouth=(who,t)=>{const e=window.ENV||[],l=line(t);return l&&l[1]==who?clamp((e[Math.round(t*24)]||0)*1.25):0};
export const S={
 open:t=>ss(.05,.5,t),                          // door, 0 shut to 1 open
 walk:t=>ss(.35,1.75,t),                        // the zombie's way in, 0 at the door to 1 at Mek
 step:t=>t*7.5,
 push:t=>Math.sin(t*9)*.5+Math.sin(t*5.3)*.5,   // -1..1 struggle
 bite:t=>t<7.9?0:Math.abs(Math.sin((t-7.9)*6.5)),// 0..1 jaws on his cap
 scare:t=>ss(.9,1.1,t),
 blink:(t,o=0)=>((t+o)%2.7)<.12?1:0};
// colours that stay with each person through every style
export const C={mek:'#3fb98a',thep:'#5b86c9',tawan:'#ff8b3d',zom:'#9fcf8f',suit:'#565f86',yi:'#b18fe0',skin:'#ffdcc2',hair:'#3a2b35'};
export {clamp,lerp,ss};
