// ---------- Part 4 shots: S(beatId, draw, offset). Helpers: ../part1/kit.js, kit2.js, kit3.js, sets.js, cast.js ----------
window.WHIPS=['a1','title','c1','c2','c6','w1','k1','m3','q1','card'];
YISKIN=()=>RT>=at('q1')?'q':RT>=at('sleeve')?'p':null;
const sadY={eyes:'normal',mouth:'smile',look:[0,.3],browAng:-.4,browUp:.5},low={eyes:'half',mouth:'flat',browAng:-.25};
const HUGY={L:{ik:[.02,-.4]},R:{ik:[-.02,-.4]}};
// the pane beside the fridge: the red-capped one has stood there all night
const QUIET={hands:.5,out:{lamp:0,crowd:.55,front:[[700,840,1],[1300,840,2,{face:{mouth:'flat',look:[1,.1]},headTilt:.06}]]}};
const near=(x,c,L,o={})=>sh(x,c,L,{...QUIET,...o});
const wound=(x,X,Y)=>bloodAt(x,X,Y,.8);

S('rec',(x,lt,T)=>recorder(x,lt,T,(T>at('rec')&&T<BY.rec.end)||(T>at('r2')&&T<BY.r2.end),'05:52:'),-1.2);
S('a1',(x,lt)=>{cam(x,1030,530,1.6+lt*.1,0,7);store(x,{...NO,hands:0,out:{lamp:0,crowd:1,front:[[lerp(560,660,lt/2.5),850,1],[lerp(1480,1330,lt/2.5),850,2],[lerp(700,830,lt/2.5),850,4]].map(([X,Y,v])=>[X,Y,v,{face:{mouth:'grin',look:[(1085-X)/300,0]}}])},behind:outT({face:{eyes:'wide',mouth:'grin',browUp:1,look:[Math.sin(GT*8)>0?.7:-.3,0]}})});dim(x,.1);});
S('a2',(x,lt)=>{rays(x,'#35a883','rgba(255,255,255,.16)',20,.4);cam(x,960,560,1.04+lt*.05,0,6);P(x,'mek',900,1240,{s:1080,lean:-.04,face:{eyes:'wide',browAng:.3,look:[.9,0]},arms:{L:{ik:[-.16,-.62]},R:{ik:[.37,-.56]}}});});
S('title',(x,lt)=>neon(x,lt,'PART 4','ข้างตู้แช่'));

// ===== the chute
const stuck=(o={})=>x=>{const q={s:800,still:1,sweat:1,shadow:false,squash:1+.03*Math.sin(GT*14),face:{eyes:'squint',mouth:'teeth',browAng:.5},arms:{L:{ik:[-.28,-.44]},R:{ik:[.28,-.44]}},...o};P(x,'tawan',1370,1160,q);for(const u of[-1,1]){const k=(GT*.5+u*.2)%1;Z(x,1370+u*300,1120,{v:u>0?4:1,s:620,face:{mouth:'grin',look:[-u,0]}});}P(x,'tawan',1370,1160,q);};
S('c1',(x,lt)=>{const k=ease(inv(.2,1.6,lt));cam(x,lerp(1000,1330,k),lerp(560,625,k),lerp(1.05,1.35,k));chute(x,{});line(x,1066,300,1066,330,7,'#f2545b');line(x,1674,300,1674,330,7,'#f2545b');line(x,1066,315,1674,315,7,'#f2545b');tag(x,1370,295,'50 ซม.',pk(lt,1));});
S('c2',(x,lt)=>{cam(x,1340,640,1.4+lt*.02,0,7);chute(x,{fn:stuck({face:{eyes:SPK=='tawan'?'wide':'squint',browAng:.4}})});});
S('c3',(x,lt)=>{cam(x,1040,600,1.12+lt*.03);chute(x,{fn:stuck()});P(x,'keng',560,1180,{s:900,...noBag,face:{look:[.9,.2],browAng:-.3},arms:{L:[.3,-.1],R:{ik:[.37,-.38]}}});});
S('c4',(x,lt)=>{cam(x,1370,570,1.75+lt*.03,0,9);chute(x,{nosign:1,fn:stuck({face:{eyes:'wide',browAng:.6,look:[-.5,.1]}})});});
const chain=(x,l,f=0)=>{for(const[id,X,fl]of[['mek',330,1],['keng',590,1],['thep',850,1]])P(x,id,X,1100,{s:760,...(id=='keng'?noBag:{}),lean:-l,face:{eyes:f?'wide':'squint',mouth:'teeth',browAng:.4,look:[.8,0]},arms:{L:{ik:[.2,-.46]},R:{ik:[.33,-.44]}}});};
S('c5',(x,lt)=>{cam(x,960,590,1.05+lt*.03,0,lt>1?8:2);chute(x,{fn:stuck()});const p=Math.max(0,Math.sin(lt*6.5))*.12;line(x,1085,760,1250,800,34,INK);line(x,1085,760,1250,800,18,'#ffe58a');chain(x,.08+p);});
S('pull',(x,lt)=>{const k=clamp(lt/.9);cam(x,960,590,1.05,0,lt<1.3?16:4);chute(x,{});chain(x,lt<.8?.3:.34,1);const X=lerp(1370,430,easeOut(k)),Y=560-Math.sin(k*Math.PI)*260+k*k*380;if(k<1){x.save();x.translate(X,Y);x.rotate(-lt*13);P(x,'tawan',0,300,{s:560,still:1,shadow:false,face:{eyes:'wide',mouth:'grin'},arms:{L:[2.5,.2],R:[2.5,.2]},legs:{L:[.7,-.3],R:[.7,-.3]}});x.restore();for(let i=0;i<5;i++)skewer(x,X+150+i*60,Y-60-i*34+Math.sin(lt*9+i)*30,lt*11+i,.9);}else{burst(x,500,880,lerp(200,420,clamp((lt-.9)*6)),13,'#ffe14a');TX(x,'โครม!',500,880,150,'#f2545b','#fff',18);for(let i=0;i<7;i++){const w=lt-.9;puff(x,500+(i-3)*130*(1+w),1000-hash(i)*120*w,60,0,'#fff',i+2,.8-w*.7);}}});
S('c6',(x,lt)=>{cam(x,960,600,1.04+lt*.02);x.fillStyle=C.floor;x.fillRect(-300,-300,2600,1700);for(let i=-3;i<16;i++)for(let j=-2;j<10;j++)if((i+j)%2==0){x.fillStyle=C.floor2;x.fillRect(i*160,j*160,160,160);}x.save();x.translate(620,560);x.rotate(-1.35);P(x,'tawan',0,330,{s:820,still:1,shadow:false,face:{eyes:'squint',mouth:'smile'},arms:{L:[1.5,.3],R:[1.5,.3]},legs:{L:[.5,-.2],R:[.5,-.2]}});x.restore();for(let i=0;i<12;i++){const k=pk(lt,D('c6')*.5+i*.07,.15);if(k>0)skewer(x,1130+(i%6)*110,lerp(200,320,k)+(i>5?270:0),.12*(i%3-1),1.25*backOut(k));}if(lt>D('c6')*.86)seal(x,1420,760,pk(lt,D('c6')*.86,.14),'12/12','#2f9e6b',.7);});
S('c7',(x,lt)=>{const o={nophone:1,face:{...low,look:[-.5,.4],mouth:'flat'},arms:{L:{ik:[.05,-.42]},R:{ik:[.16,-.5]}},sit:1};near(x,[1180,660,1.9+lt*.02],[['tawan',1060,905,{sit:1,face:{eyes:'half',look:[.8,0],mouth:'smirk'},arms:{L:[.5,-.2],R:[.5,-.2]}}],['mark',1290,915,o]]);});
S('c8',(x,lt)=>{const o={sit:1,face:{eyes:'half',look:[.8,0],mouth:'smirk'},arms:{L:[.5,-.2],R:{ik:[.32,-.5]}}};near(x,[1180,650,2+lt*.03],[['tawan',1060,905,o],['mark',1290,915,{sit:1,nophone:1,face:{eyes:'normal',mouth:lt>1.6?'smile':'o',look:[-.8,.2]},arms:{L:{ik:[-.06,-.44]},R:{ik:[.02,-.42]}}}]]);inHand(x,1060,905+.235*SZ(905),{...o,s:SZ(905)},1,x=>skewer(x,6,-30,.25,.7));});

// ===== who locked it
S('w1',(x,lt)=>{near(x,[1000,610,1.4+lt*.04],[['tawan',640,960,{face:{...ang,look:[.9,0]},arms:{L:[.9,-2.1],R:[.9,-2.1]}}],['thep',930,910,{face:{eyes:'half',look:[-.6,0]}}],['keng',1100,905,{...noBag,face:{look:[-.9,0],browAng:-.5}}],['mark',1280,925,{sit:1,nophone:1,face:{...low,look:[-.5,0]}}],['yi',1620,890,{face:{eyes:'normal',mouth:'flat',look:[-.2,.9],browAng:-.4}}]],{counter:false});});
S('w2',(x,lt)=>{rays(x,'#9fb4ff','rgba(255,255,255,.3)',20,.4);cam(x,960,560,1.05+lt*.04,0,4);P(x,'keng',960,1240,{s:1080,face:{eyes:'wide',browAng:-.6,browUp:1},arms:{L:{ik:[-.24,-.6]},R:{ik:[.24,-.6]}}});});
S('w3',(x,lt)=>{rays(x,'#ffb46a','rgba(255,255,255,.28)',20,.2);cam(x,960,560,1.05+lt*.04);P(x,'thep',960,1240,{s:1080,face:{eyes:'smug',look:[-.9,-.3]},arms:{L:[.9,-2.2],R:{ik:[.34,-.5]}}});});
S('w4',(x,lt)=>{const k=ease(inv(1.3,D('w4'),lt));cam(x,lerp(1560,1600,k),lerp(960,800,k),2.3+.1*k);store(x,{...NO,...QUIET});meds(x,2);P(x,'yi',1640,900,{s:430,face:{eyes:'normal',mouth:'flat',look:[-.2,.9],browAng:-.4},arms:{L:[.16,-.05],R:{ik:[-.02,-.4]}}});wound(x,1572,930);if(lt>1.9)wound(x,1590,905);const d=(lt%1.1)/1.1;if(d<.5){circle(x,1572,lerp(770,925,d*2),6);fillStroke(x,'#e0606c',3);}dim(x,.16);});
S('w5',(x,lt)=>{x.fillStyle='#4a4384';x.fillRect(0,0,W,H);glow(x,960,500,900,'200,225,255',.35);cam(x,960,560,1.04+lt*.05);P(x,'yi',960,1300,{s:1180,face:{eyes:'normal',mouth:'flat',look:[0,.7],browAng:-.4}});});
S('key',(x,lt)=>{x.fillStyle='#6a5cb0';x.fillRect(0,0,W,H);glow(x,1100,540,800,'255,230,170',.35);cam(x,1060,540,1.04+lt*.05);const k=easeOut(inv(.1,.5,lt));sleeveArm(x,620+(1-k)*400,-.06,0,'#a06be0',{bite:0});x.save();x.translate(1470,440+(1-k)*400);keyAt(x,0,0,1.5,-.25+Math.sin(GT*2)*.05);x.restore();});
S('w6',(x,lt)=>near(x,[1620,600,2+lt*.04],[['yi',1630,900,{face:{...sadY,look:[-.5,.3]},arms:{L:{ik:[-.26,-.46]},R:{ik:[-.02,-.4]}}}]]));
S('w7',(x,lt)=>near(x,[1180,600,1.95+lt*.04],[['tawan',1180,905,{face:{eyes:'normal',mouth:'flat',look:[.9,0],browAng:-.4,browUp:1},arms:{L:[.25,-.1],R:[.25,-.1]}}]]));
S('y1',(x,lt)=>near(x,[1580,600,1.9+lt*.02],[['yi',1630,900,{face:{...sadY,look:[lt>2?-1:-.3,lt>2?-.1:.6],mouth:'flat'}}]]));
S('y2',(x,lt)=>near(x,[1120,600,1.9+lt*.04],[['mek',1100,920,{face:{eyes:'normal',mouth:'flat',look:[.9,0],browAng:-.2}}],['tawan',1340,900,{face:{eyes:'normal',mouth:'flat',look:[.9,0]}}]]));
S('y3',(x,lt)=>{x.fillStyle='#4a4384';x.fillRect(0,0,W,H);glow(x,500,500,900,'150,210,130',.25);cam(x,960,560,1.04+lt*.05);P(x,'yi',1060,1300,{s:1180,face:{eyes:'normal',mouth:'flat',look:[-1,-.1],browAng:-.5,browUp:1}});});
const capBG=(x,c,o={})=>{cam(x,...c);store(x,{...NO,hands:0,out:{lamp:0,crowd:.4,front:[[1300,840,2,{still:1,headTilt:.07,lean:0,arms:{L:[2.2,.1],R:[2.2,.1]},face:{mouth:'flat',look:[1,.1],brow:false},...o}]]}});};
S('cap',(x,lt)=>{capBG(x,[lerp(1240,1300,ease(clamp(lt/2))),lerp(470,450,lt/2.4),lerp(1.8,3,ease(clamp(lt/2.2)))]);dim(x,.14);});
S('y4',(x,lt)=>{const k=ease(inv(1,3.2,lt));capBG(x,[lerp(1330,1480,k),lerp(460,560,k),lerp(2.2,1.7,k)]);P(x,'yi',1640,900,{face:{eyes:'normal',mouth:'flat',look:[-.9,0],browAng:-.4}});dim(x,.12);});
S('past',(x,lt)=>{dream(x,60,'#3a3468','#7a6bb0');cam(x,960,540,1.02+lt*.01);[['01:05',.1,-.04],['02:10',1.1,.02],['03:17',2.1,.05]].forEach(([t,a,r],i)=>polaroid(x,420+i*540,520,r,t,x=>{x.save();x.translate(0,-75);x.scale(.62,.62);x.translate(-1470,-540);store(x,{...NO,hands:0,out:{lamp:0,crowd:.3,front:[[1300,840,2,{still:1,face:{mouth:'flat',look:[1,0]}}]]}});P(x,'yi',1630,900,{skin:'n',still:1,face:i==1?{eyes:'normal',mouth:'smile',look:[.3,0]}:i==2?{eyes:'normal',mouth:'flat',look:[-.8,0]}:{}});x.restore();},pk(lt,a,.2)));});
S('y5',(x,lt)=>{near(x,[1470,570,1.9+lt*.05],[['yi',1630,900,{face:{...sadY,look:[-.9,0]}}]],{hands:0});});

// ===== ten o'clock
const stallBG=(x,c)=>{cam(x,...c);exterior(x,{lamps:[1,1,1,1],crowd:0,stall:1,inside:[['mek',700,{},280]]});};
const bro=(o={})=>({v:2,human:1,skin:'p',s:330,shadow:true,lean:.06,headTilt:.18,face:{eyes:'half',mouth:'flat',look:[.6,.2],browAng:-.3},arms:{L:[.15,0],R:[.15,0]},...o});
S('s1',(x,lt)=>{stallBG(x,[1480,780,1.55+lt*.03]);const k=clamp(lt/3);Z(x,lerp(1060,1400,k),950,bro(k<1?{walk:lt*5}:{}));P(x,'yi',1560,945,{s:330,skin:'n',face:{eyes:'normal',mouth:'o',look:[-.8,0]}});dim(x,.12,'90,60,120');clock(x,'22:04',1);});
S('s2',(x,lt)=>{const e=D('s2')-.1;stallBG(x,[1490,750,2.3+lt*.05]);Z(x,1402,950,bro({face:{eyes:lt>e-.5?'normal':'half',mouth:lt>e-.35?'grin':'flat',look:[.7,-.2]}}));P(x,'yi',1588,945,{s:330,skin:'n',flip:-1,face:{eyes:'normal',mouth:'flat',look:[.8,.1],browAng:-.4},arms:{L:{ik:[.02,-.4]},R:{ik:[.33,-.66]}}});dim(x,.12,'90,60,120');if(lt>e-.1)screen(x,()=>{x.fillStyle='#0e0b22';x.fillRect(0,0,W,H);if(lt<e+.25)burst(x,960,540,420,12,'#f2545b');});});
S('sleeve',(x,lt)=>{x.fillStyle='#4a4384';x.fillRect(0,0,W,H);glow(x,1100,560,900,'190,220,255',.3);const k=ease(inv(.4,1.9,lt));cam(x,lerp(1000,1100,k),560,1.02+k*.14+lt*.02);sleeveArm(x,640,-.07,k,'#a06be0',{pull:1,pullCol:'#a06be0'});});
S('s3',(x,lt)=>{dream(x,40,'#3a3468','#7a6bb0');cam(x,960,540,1.02+lt*.015);x.save();x.beginPath();x.roundRect(260,90,1400,790,40);x.save();x.clip();x.translate(960,500);x.scale(1.5,1.5);x.translate(-1500,-600);store(x,{out:{}});P(x,'mek',1330,925,{face:{look:[.8,0]}});P(x,'yi',1610,895,{skin:'n',face:{eyes:'happy',mouth:'smile'}});x.fillStyle='rgba(255,210,150,.18)';x.fillRect(0,0,2600,1400);x.restore();x.beginPath();x.roundRect(260,90,1400,790,40);x.lineWidth=16;x.strokeStyle='#fffdf2';x.stroke();x.restore();if(lt>1.9){x.save();x.translate(1010,130);x.scale(1.5,1.5);bubble(x,'กันควันหมูปิ้งไง',0,0,330,'#fffdf2','#7a4ac0','left',pk(lt,1.9,.2));x.restore();};clock(x,'23:10',1);});
S('s4',(x,lt)=>near(x,[1640,590,1.95+lt*.03],[['yi',1640,900,{face:{...sadY,look:[.8,0]},arms:{L:{ik:[.02,-.4]},R:{ik:[.27,-.52]}}}]]));
S('s5',(x,lt)=>near(x,[1290,650,2+lt*.04],[['mark',1290,915,{sit:1,nophone:1,face:{eyes:'normal',mouth:'flat',look:[.8,-.2],browAng:-.5,browUp:1},arms:{L:{ik:[-.04,-.42]},R:{ik:[.06,-.44]}}}]]));
const give={L:{ik:[-.3,-.46]},R:{ik:[-.02,-.4]}};
S('s6',(x,lt)=>{const o={face:{...sadY,look:[-.7,.3]},arms:give};near(x,[1480,620,1.85+lt*.02],[['mark',1340,915,{nophone:1,face:{...low,look:[.8,.1]},arms:{L:{ik:[.05,-.42]},R:{ik:[.02,-.42]}}}],['yi',1620,900,o]]);inHand(x,1620,900,o,-1,x=>medbox(x,0,20,1.25));});
S('s7',(x,lt)=>{const o={nophone:1,face:{eyes:'normal',mouth:'flat',look:[.7,-.1],browAng:-.5,browUp:1},arms:{L:{ik:[.05,-.42]},R:{ik:[.1,-.45]}}};near(x,[1340,610,2.1+lt*.04],[['mark',1340,915,o]]);inHand(x,1340,915,o,1,x=>medbox(x,0,24,1.1));});
S('s8',(x,lt)=>{x.fillStyle='#4a4384';x.fillRect(0,0,W,H);glow(x,960,500,900,'200,225,255',.35);cam(x,960,560,1.05+lt*.05);P(x,'yi',960,1330,{s:1220,face:{...sadY,look:[0,.2]}});});

// ===== five of six
S('k1',(x,lt)=>{rays(x,'#9fb4ff','rgba(255,255,255,.3)',20,.15);cam(x,960,560,1.04+lt*.03);P(x,'keng',700,1240,{s:1050,...noBag,face:{eyes:'normal',mouth:'flat',look:[.8,-.3],browAng:-.2},arms:{L:[.3,-.1],R:{ik:[.17,-.56]}}});for(let i=0;i<5;i++)if(lt>1.3+i*.2)tag(x,1180+i*130,420,String(i+1),pk(lt,1.3+i*.2,.15));});
S('k2',(x,lt)=>{const d=D('k2');cam(x,960,540,1.02+lt*.02);book(x,[['ตรวจแขน   5 คน'],['ผ่าน         5 คน'],['คนในร้าน   6 คน']],3);if(lt>d*.3){x.beginPath();x.ellipse(1010,443,120,62,-.05,0,TAU*easeOut(pk(lt,d*.3,.4)));x.lineWidth=14;x.strokeStyle='#f2545b';x.stroke();}if(lt>d*.62){const q=pk(lt,d*.62,.3);x.save();x.translate(960,720);x.scale(backOut(q),backOut(q));TX(x,'คนตรวจ = หยี',0,0,120,'#7a4ac0');x.restore();}pen(x,1480,720);});
S('k3',(x,lt)=>{const o=thepS({sweat:1,face:{eyes:'normal',mouth:'flat',look:[.9,0],browAng:-.3},arms:{L:[.3,-.1],R:{ik:[.27,-.5]}}});near(x,[960,605,1.9+lt*.03],[['keng',1120,905,{...noBag,face:{look:[.8,0],browAng:-.5}}]]);armed(x,880+Math.sin(GT*40)*2,925,o,3);});
S('k4',(x,lt)=>{const k=easeOut(clamp(lt/.35));near(x,[1480,600,1.9+lt*.05],[['yi',1650,890,{face:{eyes:'normal',mouth:'o',look:[-.7,0],browUp:1}}],['tawan',lerp(1180,1450,k),920,{flip:-1,face:{...ang,look:[.8,0]},arms:{L:[1.45,.05],R:[1.45,.05]}}]]);});
S('k5',(x,lt)=>{rays(x,'#ff9a52','rgba(255,255,255,.25)',20,.2);cam(x,960,560,1.05+lt*.03);P(x,'tawan',960,1250,{s:1090,flip:-1,face:{...ang,look:[.5,0]},arms:{L:[1.45,.05],R:[1.45,.05]}});});
S('k6',(x,lt)=>near(x,[1600,590,1.9+lt*.03],[['tawan',1450,920,{face:{eyes:'normal',mouth:'flat',look:[.9,-.1]},arms:{L:[1.2,.1],R:[.5,-.1]}}],['yi',1650,890,{face:{eyes:lt>2.2?'happy':'normal',mouth:'smile',look:[-.5,.1],browAng:-.2}}]]));
S('step',(x,lt)=>{const k=easeOut(inv(.2,.5,lt));near(x,[1130,620,1.22],[['mek',700-k*60,940,{face:{...scared,look:[.9,0]}}],['thep',860-k*80,920,{face:{...scared,look:[.9,0]}}],['keng',1030-k*90,905,{...noBag,face:{...scared,look:[.9,0]}}],['mark',1210-k*80,925,{nophone:1,face:{...scared,look:[.9,0]}}],['tawan',1450-k*110,915,{face:{...scared,look:[.9,0]},arms:{L:[.5,.1],R:[.5,.1]}}],['yi',1650,890,{face:{eyes:'happy'}}]],{counter:false});});
S('k7',(x,lt)=>near(x,[1400,600,2+lt*.03],[['tawan',1390,915,{face:{eyes:'normal',mouth:'smirk',look:[lt>1?-.8:.8,.6],browAng:-.2},arms:{L:[.9,-2.1],R:{ik:[.33,-.5]}}}],['yi',1670,890,{face:{eyes:'happy'}}]]));
S('m1',(x,lt)=>near(x,[1240,600,1.95+lt*.03],[['mek',1240,920,{face:{eyes:'half',mouth:'flat',look:[.9,0],browOne:1}}]]));
S('m2',(x,lt)=>near(x,[1640,590,2.05+lt*.04],[['yi',1640,900,{face:{eyes:'normal',mouth:'flat',look:[.9,.5],browAng:-.3},arms:{L:{ik:[.02,-.4]},R:{ik:[.04,-.52]}}}]]));
S('m3',(x,lt)=>{rays(x,'#ffd877','rgba(255,255,255,.4)',22,.3);cam(x,960,560,1.03+lt*.03);P(x,'yi',560,1240,{s:1000,skin:'n',face:{eyes:'happy'},arms:{L:{ik:[.02,-.4]},R:{ik:[.3,-.5]}}});for(let i=0;i<5;i++)skewer(x,1130+i*130,430+Math.sin(GT*2+i)*12,.15,1.7);if(lt>1.2){const k=easeOut(pk(lt,1.2,.2));line(x,1030,640,1030+720*k,640-420*k,46,INK);line(x,1030,640,1030+720*k,640-420*k,28,'#f2545b');}tag(x,1390,760,'แพ้หมู',pk(lt,1.3),'#ffd1dc');});

// ===== four o'clock
const sitM=(f,o={})=>['mek',1480,905,{sit:1,face:f,arms:{L:[.35,-.1],R:[.35,-.1]},...o}],sitY=(f,o={})=>['yi',1690,900,{sit:1,face:f,...o}];
const four=(x,c,a,b,o={})=>{near(x,c,[sitM(a,o.m),sitY(b,o.y)],{hands:0,dim:0,out:{lamp:0,crowd:.25,front:[[1300,840,2,{still:1,face:{mouth:'flat',look:[1,.3]}}]]}});dim(x,o.dim??.3);x.save();x.globalCompositeOperation='lighter';glow(x,1690,520,620,'120,170,230',.18);x.restore();};
S('q1',(x,lt)=>{four(x,[1500,lerp(560,620,ease(clamp(lt/3))),lerp(1.25,1.6,ease(clamp(lt/3)))],{...low,look:[.5,.3]},{...sadY,mouth:'flat',look:[-.2,.6]});clock(x,'04:00',1);});
S('q2',(x,lt)=>four(x,[1600,650,2+lt*.03],{...low,look:[.3,.5]},{...sadY,look:[-.8,0]}));
S('q3',(x,lt)=>four(x,[1520,650,2.3+lt*.03],{eyes:'normal',mouth:'flat',look:[.9,0]},{...sadY,look:[-.6,0]}));
S('q4',(x,lt)=>{cam(x,960,560,1.05+lt*.05);x.fillStyle='#5b3aa0';x.fillRect(-300,-300,2600,1700);RR(x,310,200,1300,700,24,'#3f2a78',9);x.save();x.translate(900,540);x.rotate(-.06);RR(x,-330,-270,660,540,10,'#fffdf2',10);TX(x,'ใบลาออก',0,-180,84,INK);for(let i=0;i<4;i++)line(x,-250,-90+i*62,i==3?40:250,-90+i*62,7,'#c9bfd6');TX(x,'เมฆ',170,205,60,'#1f7f60');x.restore();const k=easeIn(inv(.5,1.1,lt));keyAt(x,980+k*900,620-k*500,1.3,-.3+k);});
S('q5',(x,lt)=>four(x,[1520,650,2.2+lt*.03],{...low,look:[.2,.8],mouth:'flat'},{...sadY,look:[-.7,.1]}));
S('q6',(x,lt)=>four(x,[1680,645,2.3+lt*.04],low,{...sadY,look:[lt>1?0:-.5,.5]}));
S('q7',(x,lt)=>four(x,[1610,640,2+lt*.02],{...low,look:[.8,0]},{...sadY,eyes:'normal',look:[.7,-.5]}));
S('q8',(x,lt)=>four(x,[1520,650,2.3+lt*.03],{eyes:'half',mouth:'flat',look:[.6,-.5],browOne:1},sadY));
S('q9',(x,lt)=>four(x,[1680,645,2.4+lt*.04],low,{eyes:'happy',mouth:'smile'}));
S('q10',(x,lt)=>{const d=D('q10');x.fillStyle='#3a3468';x.fillRect(0,0,W,H);cam(x,960,540,1.02+lt*.02);const q=lt<d*.3?'3 × 730':lt<d*.62?'2,190':'';if(q)calc(x,1260,540,q);else calc(x,1260,540,' ');if(!q){x.save();x.translate(1265,335);const p=1+.1*Math.sin(GT*6);heart(x,0,10,4.2*p,1);x.restore();}P(x,'mek',560,1200,{s:960,face:{eyes:q?'half':'normal',mouth:'flat',look:[.9,-.1],browAng:q?0:-.5,browUp:q?0:1}});});
S('q11',(x,lt)=>four(x,[1560,620,1.75+lt*.03],{...low,look:[.8,0]},{...sadY,look:[lt>1.2?-1:-.5,-.1]}));
S('q12',(x,lt)=>four(x,[1560,640,2+lt*.04],{...low,mouth:'smile',look:[.7,.1]},{eyes:'happy',mouth:'smile'},{m:{arms:{L:[.35,-.1],R:{ik:[.3,-.5]}}}}));
S('z1',(x,lt)=>four(x,[1600,640,2.1+lt*.04],{...low,look:[.1,.5]},{...sadY,look:[-.3,.3]},{dim:.36}));
S('z3',(x,lt)=>four(x,[1690,640,2.5+lt*.05],low,{eyes:'normal',mouth:'smile',look:[0,0],browAng:0},{dim:.36}));
S('z4',(x,lt)=>four(x,[1560,640,2.1+lt*.03],{eyes:'happy',mouth:'smile'},{eyes:'normal',mouth:'smile',look:[0,0],browAng:0},{dim:.38}));
S('z5',(x,lt)=>{x.fillStyle='#2f2a5c';x.fillRect(0,0,W,H);glow(x,960,460,900,'170,210,240',.3);cam(x,960,560,1.05+lt*.05);P(x,'yi',960,1330,{s:1240,still:1,face:{eyes:'normal',mouth:'smile',look:[0,0],browAng:0,pupil:.24}});});
S('z6',(x,lt)=>{x.fillStyle='#2f2a5c';x.fillRect(0,0,W,H);glow(x,960,460,900,'170,210,240',.25);cam(x,960,560,1.05+lt*.05);P(x,'mek',960,1330,{s:1240,face:{eyes:'normal',mouth:'flat',look:[.3,0],browAng:-.55,browUp:1}});});
S('z7',(x,lt)=>{cam(x,lerp(1560,1500,lt/5),lerp(620,560,lt/5),lerp(1.8,1.3,ease(clamp(lt/5))));store(x,{...NO,hands:0,out:{lamp:0,crowd:.25,front:[[1300,840,2,{still:1,face:{mouth:'flat',look:[1,.3]},arms:{L:[2.2,.1],R:[2.2,.1]}}]]}});P(x,'mek',1480,905,{sit:1,face:{...low,look:[.8,.2],browAng:-.5}});P(x,'yi',1690,900,{sit:1,still:1,face:{eyes:'normal',mouth:'smile',look:[0,0],browAng:0}});dim(x,.4);x.save();x.globalCompositeOperation='lighter';glow(x,1690,520,620,'120,170,230',.35);x.restore();});
S('z8',(x,lt)=>{black(x);glow(x,960,460,760,'150,200,240',.34);cam(x,960,560,1.1+lt*.06);P(x,'yi',960,1400,yiZ({s:1340,still:1,face:{eyes:'normal',mouth:'smile',look:[0,0],brow:false}}));const a=E01(1.9,2.9,lt);screen(x,()=>{x.fillStyle=`rgba(14,11,34,${a})`;x.fillRect(0,0,W,H);});});
S('card',(x,lt)=>nextCard(x,lt,'PART 5','หลังร้าน'));
SHOTS.sort((a,b)=>a.start-b.start);
