import{store,gear,stick,canvasTex}from'/store3d.js';import{direct,SHOT}from'/act3d.js';
const stage=makeStage({sky:'#3a3470',sun:1.7,hemi:1.35,shadow:[-16,16,14,-14],sunFrom:[-6,20,20]}),{scene,camera}=stage,u=2.75;
const pm=(c,o)=>c==null?null:plastic(c,o);
const B={u,group:()=>group(scene),box:(w,h,d,c,x,y,z)=>add(scene,block(w*u,h*u,d*u,{r:Math.min(.09,Math.min(w,h,d)*u*.3),n:2}),c,x*u,y*u,z*u),cyl:(r,h,c,x,y,z)=>add(scene,tube(r*u,h*u),c,x*u,y*u,z*u),
 dome:(r,c,x,y,z,sy=1)=>{const m=add(scene,once('dome'+r,()=>shaded(new THREE.SphereGeometry(r*u,28,12,0,TAU,0,Math.PI/2),.15)),c,x*u,y*u,z*u);m.scale.y=sy;return m},
 pic:(c,w,h,x,y,z,o={})=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w*u,h*u),o.glow?new THREE.MeshBasicMaterial({map:canvasTex(THREE,c)}):new THREE.MeshStandardMaterial({map:canvasTex(THREE,c),roughness:.5}));m.position.set(x*u,y*u,z*u);scene.add(m);return m},
 glass:(w,h)=>new THREE.Mesh(new THREE.PlaneGeometry(w*u,h*u),new THREE.MeshStandardMaterial({color:'#bcd8ff',transparent:true,opacity:.16,roughness:.1}))};
const shop=store(B,{w:5,cx:-3.6});
const mk=(s,who)=>{const K=makeKid(s);scene.add(K.root);if(who)K.head.add(gear(B,who,HEAD.r/u,{y:.08,tash:1.35}));return K};
const mek=mk({shirt:'#ffffff',dungarees:'#35a883',pants:'#56618f',hair:['short','#2b2430'],face:{brow:'#2b2430'}},'mek'),thep=mk({shirt:'#7fb0e8',pants:'#34507f',skin:'#eebd94',face:{brow:'#8e92a0'},hair:['short','#9a9eab'],badge:['star','#ffd15c']},'thep'),tawan=mk({shirt:'#ff8b3d',stripe:'#ffb066',pants:'#4a4f63',hair:['short','#4a2f22'],face:{brow:'#4a2f22'}},'tawan'),zom=mk({shirt:'#565f86',pants:'#454c6c',skin:'#a8d596',hair:['spiky','#3b3f4c'],face:{brow:'#4a6a44',plaster:true},shoes:'#5a4438',sole:'#3a2c24'});
add(zom.trunk,block(.3,1.1,.08,{r:.03}),'#d9534f',0,1.3,.52);add(tawan.elbowR,block(.86,.5,.88,{r:.1}),'#ffffff',0,-.2,0);
FACES.zomb={eyes:'wide',brow:-10,lift:6,mouth:'grin'};FACES.zbite={eyes:'wide',brow:22,lift:4,mouth:'YELL'};FACES.bored={eyes:'dot',brow:-4,lift:-22,mouth:'line'};
const mop=stick(THREE,scene,plastic('#e7bd86'),.1,block(.2,1,.2,{r:.05})),mh=add(scene,block(1.5,.9,.6,{r:.25}),'#f4f8ff');
const V=(o,x,y,z)=>o.localToWorld(new THREE.Vector3(x,y,z)),FC={bored:['bored','yell'],calm:['smile','yell'],shock:['shock','yell2'],yell:['scared','yell2'],scared:['scared','yell2'],zomb:['zomb','zbite']};
const wrapK=K=>({set(p){pose(K,{x:p.x*u,y:(p.y||0)*u,z:p.z*u,yaw:p.yaw,lean:p.lean,roll:p.roll||0,head:p.head,armL:[p.armL[0],Math.max(6,p.armL[1]),p.armL[2]],armR:[p.armR[0],Math.max(p.face=='yell'&&p.armR[1]<0?-20:6,p.armR[1]),p.armR[2]],legL:p.legL,legR:p.legR,face:FC[p.face][p.open>.5&&p.face!='shock'&&p.face!='scared'?1:0]});K.root.updateMatrixWorld(true);},hand:k=>V(K['elbow'+k],0,-.75,.2),head:()=>V(K.head,0,0,1),chest:()=>V(K.trunk,0,1.2,.6)});
const WW={u,shop,mek:wrapK(mek),thep:wrapK(thep),tawan:wrapK(tawan),zom:wrapK(zom),s:{gap:.62,by:.62,bz:-.28,bl:16},
 mop(a,b){mop.set(a,b);mh.position.copy(b);mh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),a.clone().sub(b).normalize());},
 shots:[[[.3,1.6,5.2,.4,1.2,-1],[.35,1.55,4.6,.45,1.18,-1]],[[3.25,1.6,2.95,2.75,1.28,.2],[3.1,1.6,2.55,2.72,1.34,.2]],[[-.25,1.5,3.5,-.05,1.15,0],[-.2,1.45,3.1,-.05,1.2,0]],[[.5,1.6,4.6,.32,1.38,0],[.45,1.58,4.2,.28,1.4,0]]],
 cam(p,l,r,f){camera.fov=f;camera.updateProjectionMatrix();camera.position.set(...p.map(v=>v*u));camera.lookAt(...l.map(v=>v*u));camera.rotateZ(r);}};
window.renderAt=t=>{direct(WW,t);stage.render();};window.BUILT=1;
