// cast of "กะดึก" on top of the stick-figure rig
const HEADS={n:['#f6f2ea','#dcd5ca'],z:['#a9c98a','#86a86c']};
const T=(x,s,X,Y,z,f='#fff',st=INK,sw=0,al='center')=>text(x,s,X,Y,z,f,st,sw,'Kanit',700,al);
const unit=(x,X,Y,s,f,fn)=>{x.save();x.translate(X,Y);x.scale(s*f,s);fn(x);x.restore()};
const hy=-.765,hr=.19;
const hair=(x,col,q)=>{x.beginPath();x.arc(0,hy,.196,Math.PI*1.03,Math.PI*1.97);q(x);x.closePath();fillStroke(x,col,.015)};
const CAST={
 mek:{name:'เมฆ',cols:['#f7f4ec','#f7f4ec'],face:{eyes:'half',mouth:'flat',browAng:.12},arms:{L:[.3,-.1],R:{ik:[.27,-.42]}},
  top(x){x.beginPath();x.roundRect(-.1,-.53,.2,.27,.03);fillStroke(x,'#1f9d6b',.013);x.beginPath();x.roundRect(-.05,-.48,.1,.045,.01);fillStroke(x,'#fff',.008);
   hair(x,'#2a2230',x=>{x.quadraticCurveTo(.05,-.83,-.19,-.8)});x.beginPath();x.arc(0,-.8,.185,Math.PI*1.02,Math.PI*1.98);x.closePath();fillStroke(x,'#1f9d6b',.015);x.beginPath();x.roundRect(.0,-.835,.27,.035,.017);fillStroke(x,'#17805a',.013);
   line(x,.27,-.92,.27,-.05,.022,'#c89a5b');x.beginPath();x.roundRect(.18,-.07,.18,.07,.02);fillStroke(x,'#dfe7ee',.012);circle(x,.27,-.42,.03);x.fillStyle=INK;x.fill();}},
 yi:{name:'หยี',cols:['#8a5fc0','#8a5fc0'],blush:true,face:{eyes:'happy',mouth:'smile'},arms:{L:{ik:[.02,-.4]},R:{ik:[-.02,-.4]}},
  back(x){circle(x,-.17,-.93,.085);fillStroke(x,'#3b2a3a',.015);circle(x,.17,-.93,.085);fillStroke(x,'#3b2a3a',.015);},
  top(x){x.beginPath();x.roundRect(-.105,-.45,.21,.2,.03);fillStroke(x,'#f3d38a',.013);line(x,-.02,-.31,.03,-.42,.009,'#a8763c');ellipse(x,.02,-.395,.022,.034,.42);fillStroke(x,'#c4602f',.009);
   hair(x,'#3b2a3a',x=>{x.quadraticCurveTo(.12,-.86,.05,-.9);x.quadraticCurveTo(-.08,-.84,-.19,-.78)});}},
 tawan:{name:'ตะวัน',cols:['#ff7a1f','#ff7a1f'],face:{eyes:'normal',mouth:'frown',browAng:.45,look:[.3,0]},arms:{L:[.9,-2.1],R:[.45,-.2]},
  top(x){x.save();x.translate(.172,-.435);x.rotate(-.38);x.beginPath();x.roundRect(-.03,-.05,.06,.115,.015);fillStroke(x,'#fff',.011);line(x,-.028,-.01,.028,-.025,.007,'#b9b4bd');line(x,-.028,.03,.028,.015,.007,'#b9b4bd');x.restore();
   x.beginPath();x.arc(0,-.79,.215,Math.PI*1.0,Math.PI*2);x.closePath();fillStroke(x,'#ff7a1f',.016);x.beginPath();x.roundRect(-.2,-.875,.4,.06,.03);fillStroke(x,'#4b5a70',.012);}},
 keng:{name:'เก่ง',cols:['#2a3150','#2a3150'],sweat:1,face:{eyes:'wide',mouth:'teeth',browAng:-.35,browUp:.8,look:[-.6,0]},arms:{L:{ik:[.02,-.38]},R:{ik:[.04,-.44]}},
  top(x){path(x,[[-.04,-.62],[.04,-.62],[0,-.53]]);x.fillStyle='#fff';x.fill();path(x,[[-.018,-.58],[.018,-.58],[.02,-.5],[-.02,-.5]]);fillStroke(x,'#d8312b',.009);x.beginPath();x.roundRect(-.13,-.485,.26,.19,.02);fillStroke(x,'#7a4a2c',.014);x.beginPath();x.roundRect(-.03,-.42,.06,.035,.008);fillStroke(x,'#e8c04a',.009);circle(x,-.1,-.37,.03);x.fillStyle=INK;x.fill();circle(x,.1,-.43,.03);x.fill();
   hair(x,'#2b2430',x=>{x.quadraticCurveTo(.02,-.93,-.12,-.83)});}},
 mark:{name:'มาร์ค',cols:['#18a3a3','#18a3a3'],blush:true,face:{eyes:'normal',mouth:'grin',browAng:-.35,browUp:.6,look:[.7,-.2]},arms:{L:{ik:[.05,-.42]},R:{ik:[.27,-.6]}},
  top(x){line(x,-.045,-.6,-.05,-.5,.009,'#fff');line(x,.045,-.6,.05,-.5,.009,'#fff');
   hair(x,'#a8683a',x=>{x.lineTo(.12,-.85);x.lineTo(.08,-.9);x.lineTo(.02,-.84);x.lineTo(-.04,-.9);x.lineTo(-.1,-.83);x.lineTo(-.19,-.79)});
   x.save();x.translate(.27,-.64);x.rotate(.12);x.beginPath();x.roundRect(-.045,-.09,.09,.16,.016);fillStroke(x,'#2b2f3d',.012);circle(x,0,-.06,.012);x.fillStyle='#e0392f';x.fill();x.restore();}},
 thep:{name:'เทพ',cols:['#5f86b8','#5f86b8'],belt:true,face:{eyes:'smug',mouth:'smirk',browOne:1},arms:{L:[.9,-2.2],R:[.35,-.2]},legs:{L:[.1,-.04],R:[.28,-.35]},
  top(x){path(x,[[.02,-.56],[.09,-.56],[.09,-.5],[.055,-.47],[.02,-.5]]);fillStroke(x,'#e8c04a',.009);
   x.beginPath();x.moveTo(-.075,-.7);x.quadraticCurveTo(0,-.745,.075,-.7);x.quadraticCurveTo(0,-.715,-.075,-.7);fillStroke(x,'#8b8790',.012);
   x.beginPath();x.ellipse(0,-.95,.21,.075,0,Math.PI,0);x.lineTo(.18,-.87);x.lineTo(-.18,-.87);x.closePath();fillStroke(x,'#33456b',.015);x.beginPath();x.roundRect(-.2,-.885,.4,.035,.017);fillStroke(x,'#1d2438',.012);circle(x,0,-.94,.026);fillStroke(x,'#e8c04a',.009);}},
 zom:{name:'ซอมบี้',z:1,cols:['#4a5068','#4a5068'],face:{eyes:'wide',pupil:.1,mouth:'teeth',browAng:-.2,look:[.2,-.2]},arms:{L:{ik:[-.02,-.6]},R:{ik:[.36,-.62]}},lean:.07,headTilt:.18,
  top(x){path(x,[[-.03,-.62],[.03,-.62],[0,-.54]]);x.fillStyle='#e9e4d6';x.fill();line(x,-.05,-.62,0,-.43,.01,'#e8c04a');line(x,.05,-.62,0,-.43,.01,'#e8c04a');x.beginPath();x.roundRect(-.045,-.44,.09,.11,.012);fillStroke(x,'#fff',.01);circle(x,0,-.405,.018);x.fillStyle='#86a86c';x.fill();x.save();x.translate(0,hy);x.rotate(.18);x.translate(0,-hy);hair(x,'#33363f',x=>{x.lineTo(.1,-.87);x.lineTo(.04,-.82);x.lineTo(-.03,-.89);x.lineTo(-.1,-.81);x.lineTo(-.19,-.79)});x.restore();}}
};
function actor(x,id,X,Y,s,o={}){const c=CAST[id],q=Object.assign({},c,o),f=q.flip||1;[HEAD,HEAD_SH]=HEADS[c.z?'z':'n'];
 if(c.back)unit(x,X,Y,s,f,c.back);
 drawStick(x,Object.assign({hat:'none',belt:false},q,{x:X,y:Y,s,face:Object.assign({},c.face,o.face)}));
 x.save();x.translate(X,Y);x.scale(s*f,s);x.rotate(q.lean||0);c.top(x);x.restore();if(q.sweat){sweat(x,X-s*.24,Y-s*.88,s*.05);sweat(x,X+s*.25,Y-s*.8,s*.04);}
 [HEAD,HEAD_SH]=HEADS.n;}
const ready=Promise.all([document.fonts.load('700 40px Kanit','กะดึก'),document.fonts.load('700 40px Kanit','abc')]);
