#!/usr/bin/env python3
"""All sound for every part, synthesised. python3 audio.py beats.json out.wav [--no-mumble] [--voice voice.wav]
The mumble is a stand-in voice (one blip per syllable); --voice replaces it with a real take."""
import json,sys,wave
import numpy as np
SR=44100;B=json.load(open(sys.argv[1]));beats=B['beats'];N=int((B['total']+.3)*SR);R=np.random.default_rng(5)
T=lambda d:np.arange(int(d*SR))/SR
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(q/f)**4)**.5,len(x))
def bp(x,a,b):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR)+1e-9;return np.fft.irfft(X/((1+(q/b)**4)**.5*(1+(a/q)**4)**.5),len(x))
noise=lambda d:R.standard_normal(int(d*SR))
env=lambda t,a,k:np.minimum(1,t/a)*np.exp(-t*k)
def nz(x,p=1.):return x/(np.abs(x).max()+1e-9)*p
def tone(f,d,k=6,h=(1,.3,.1),a=.004):
    t=T(d);return sum(g*np.sin(2*np.pi*f*(i+1)*t) for i,g in enumerate(h))*env(t,a,k)
def sweep(f0,f1,d,k=4):
    t=T(d);return np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**(t/d))/SR)*env(t,.004,k)
def seq(parts,d):
    o=np.zeros(int(d*SR)+SR)
    for s,x in parts:i=int(s*SR);o[i:i+len(x)]+=x[:len(o)-i]
    return o[:int(d*SR)]
def bell(f,d=.9):t=T(d);return sum(g*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for r,g,k in((1,1,4),(2.76,.35,8),(5.4,.12,14)))*np.minimum(1,t/.002)
CH=[(0,1046.5),(.13,783.99),(.26,880),(.42,1318.5)]
def chime(sl=1.,det=0):return seq([(s*sl,bell(f*(1-det*i)/(sl if sl>1.5 else 1),1.1*min(sl,2.4))) for i,(s,f) in enumerate(CH)],1.6*sl)
def groan(f=78,d=2.2):
    t=T(d);p=f*(1+.12*np.sin(2*np.pi*.7*t)+.04*np.sin(2*np.pi*5.3*t)+.02*np.cumsum(R.standard_normal(len(t)))/300)
    ph=np.cumsum(p)/SR;s=(ph%1*2-1)*(.7+.3*np.sin(2*np.pi*27*t));return nz((bp(s,250,700)+.6*bp(s,900,1300)+.4*lp(s,300)+.05*noise(d)[:len(t)])*np.sin(np.pi*np.clip(t/d,0,1))**.7)
def thud(d=.5,f=95):return nz(sweep(f,38,d,9)+.35*lp(noise(d),500)*env(T(d),.002,18))
def crash(d=1.5):t=T(d);return nz(bp(noise(d),900,9000)*env(t,.002,4)*.7+lp(noise(d),350)*env(t,.002,6)*2.2+sum(bell(R.uniform(1800,5200),d)*.12 for _ in range(7)))
def scream():
    d=1.8;t=T(d);o=np.zeros(len(t))
    for f in(290,340,410,520,610,760):
        p=f*(1+.35*np.minimum(1,t/.15)+.03*np.sin(2*np.pi*(6+f/200)*t+f));s=np.cumsum(p)/SR%1*2-1;o+=bp(s,700,3200)
    return nz(o*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.35))
def mop():d=.7;t=T(d);return nz(bp(noise(d),500,2600)*np.sin(np.pi*t/d)**2)
def sting():d=2.4;t=T(d);return nz(sum(np.sin(2*np.pi*f*t+.4*np.sin(2*np.pi*f*1.01*t)) for f in(98,103.8,146.8,207.6,311))*env(t,.01,1.8)+.4*thud(.5).sum()*0)
S={
 'chime':nz(chime()),'chimeslow':nz(chime(2.6,.05)),'slide':nz(bp(noise(.5),400,3000)*np.sin(np.pi*T(.5)/.5)),
 'beep':nz(tone(1000,.18,8)),'groan':groan(),'groan2':groan(62,2.6),'roar':groan(105,1.3),'thud':thud(),'thump':thud(.35,120),
 'squeak':nz(sweep(900,1500,.5,3)*(.6+.4*np.sin(2*np.pi*38*T(.5)))),'squeaktoy':nz(seq([(0,sweep(700,1700,.16,4)),(.2,sweep(1600,800,.2,5))],.5)),
 'wind':nz(bp(noise(6),150,600)*(.5+.5*np.sin(2*np.pi*.23*T(6)))*np.sin(np.pi*T(6)/6)),
 'buzz':nz(np.sign(np.sin(2*np.pi*100*T(2.6)))*np.where((T(2.6)%.4<.1)|(T(2.6)>1),1,.1)*np.exp(-T(2.6)*.7)*.4+.2*bp(noise(2.6),2000,7000)*(T(2.6)%.4<.06)),
 'sting':sting(),'mop':mop(),'pop':nz(sweep(380,900,.09,14)),'ding':nz(seq([(0,bell(1318,.7)),(.09,bell(1760,.8))],1)),'stamp':nz(seq([(0,thud(.3,160)),(0,.5*bp(noise(.12),1000,6000)*np.exp(-T(.12)*40))],.4)),
 'click':nz(bp(noise(.05),1500,8000)*np.exp(-T(.05)*110)),'clunk':nz(seq([(0,thud(.35,170)),(.01,.35*bell(420,.4)),(0,.4*bp(noise(.06),800,5000)*np.exp(-T(.06)*70))],.5)),
 'splash':nz(bp(noise(1.2),400,4500)*env(T(1.2),.03,3.5)),'crash':crash(),'wah':nz(seq([(0,tone(311,.3,2,(1,.5,.3,.2))),(.3,tone(293,.3,2,(1,.5,.3,.2))),(.6,sweep(277,247,.8,2)+.4*sweep(554,494,.8,2))],1.4)),
 'plip':nz(seq([(0,sweep(500,1300,.08,12)),(.07,.4*sweep(900,1700,.06,18))],.16)),'creak':nz(bp((np.cumsum(55+45*np.sin(2*np.pi*1.1*T(1)))/SR%1<.08)*1.,500,2500)*np.sin(np.pi*T(1))),
 'drip':nz(seq([(0,sweep(1500,600,.05,10)),(.05,sweep(600,1700,.12,14))],.3)),'scream':scream(),'chomp':nz(seq([(0,thud(.12,260)),(.02,bp(noise(.08),900,5000)*np.exp(-T(.08)*50))],.2)),
 'scratch':nz(sweep(1800,120,.45,3)*.6+bp(noise(.45),600,5000)*np.exp(-T(.45)*7)*.4),'whoosh':nz(bp(noise(.7),300,2500)*np.sin(np.pi*T(.7)/.7)**3),
 'wheels':nz(lp(noise(.95),900)*(.5+.5*np.sign(np.sin(2*np.pi*17*T(.95))))*np.minimum(1,T(.95)*3)),'sigh':nz(bp(noise(1.1),500,1800)*np.sin(np.pi*T(1.1)/1.1)**2),
 'busy':nz(seq([(i*.8,tone(425,.4,.1,(1,))) for i in range(5)],4.1)),'type':nz(seq([(i*.13+R.uniform(0,.03),bp(noise(.03),1500,7000)*np.exp(-T(.03)*150)) for i in range(12)],1.8)),
 'snap':nz(seq([(0,bp(noise(.08),700,6000)*np.exp(-T(.08)*60)),(0,thud(.2,300))],.3)),'slap':nz(bp(noise(.16),700,5000)*np.exp(-T(.16)*32)),
 'flick':nz(seq([(a,np.sign(np.sin(2*np.pi*100*T(.09)))*.5) for a in(0,.4,1.0)],1.3)),'heart':nz(seq([(0,thud(.3,70)),(.24,.7*thud(.3,62))],.7)),'step':nz(seq([(i*.05,thud(.2,150+i*12)*(1-i*.1)) for i in range(6)],.7)),
}
# added for part 2, on their own random stream so part 1 keeps its sounds
_R=R;R=np.random.default_rng(11)
S.update({'tape':nz(bp(noise(.6),1800,7000)*(.5+.5*np.sign(np.sin(2*np.pi*46*T(.6))))*np.minimum(1,(.6-T(.6))*8)),'rip':nz(bp(noise(.4),900,8000)*(.4+.6*np.abs(np.sin(2*np.pi*33*T(.4))))*np.minimum(1,T(.4)*5)),
 'rustle':nz(seq([(a,bp(noise(.16),1800,8000)*np.sin(np.pi*T(.16)/.16)**2*g) for a,g in((0,.7),(.13,1),(.34,.6),(.46,.9))],.7)),'rattle':nz(seq([(i*.062,thud(.07,300+40*(i%3))+.4*bp(noise(.07),1500,6000)*np.exp(-T(.07)*60)) for i in range(18)],1.25)),
 'boing':nz(sweep(150,420,.42,5)*(1+.5*np.sin(2*np.pi*22*T(.42)))),'sizzle':nz(bp(noise(1.5),2500,9000)*(.5+.5*lp(R.standard_normal(int(1.5*SR)),40)/.05).clip(0,1.5)*np.sin(np.pi*T(1.5)/1.5)**.5),
 'down':nz(sweep(420,40,1.1,1.5)+.3*sweep(840,80,1.1,2)),'up':nz((sweep(60,420,.7,.4)+.3*sweep(120,840,.7,.6))*np.minimum(1,(.7-T(.7))*6)),'tread':nz(seq([(i*.38,thud(.16,140)) for i in range(4)],1.5))})
# added for parts 4 to 6
R=np.random.default_rng(23)
def motor(d,f0,f1):
    t=T(d);p=np.cumsum(np.interp(t,[0,d],[f0,f1]))/SR;return lp((p%1*2-1)*(.7+.3*np.sin(2*np.pi*p/2)),420)+.25*lp(noise(d)[:len(t)],300)
S.update({'starter':nz(seq([(i*.17,motor(.13,38,46)) for i in range(8)],1.5)),'engine':nz(np.r_[motor(.7,34,70),motor(3.3,70,58)]*np.minimum(1,(4-T(4))*1.2)[:len(np.r_[motor(.7,34,70),motor(3.3,70,58)])]),'idle':nz(motor(3,40,41)*np.minimum(1,(3-T(3))*3)),
 'horn':nz(seq([(0,tone(349,.3,1,(1,.6,.5,.4,.3))+tone(440,.3,1,(1,.6,.5,.4,.3))),(.38,tone(349,.6,1,(1,.6,.5,.4,.3))+tone(440,.6,1,(1,.6,.5,.4,.3)))],1.1)),
 'latch':nz(seq([(0,lp(noise(.7),700)*np.sin(np.pi*T(.7)/.7)),(.62,thud(.6,70)),(.62,.4*bell(190,.7)),(.95,.5*thud(.2,240))],1.5)),'hum':nz((np.sin(2*np.pi*100*T(5))+.4*np.sin(2*np.pi*200*T(5))+.3*lp(noise(5),400))*np.sin(np.pi*T(5)/5)**.6),
 'birds':nz(seq([(a,sweep(f,f*1.35,.09,8)) for a,f in((0,2600),(.13,2900),(.26,2600),(1.1,3300),(1.22,3000),(2.1,2600),(2.23,2900),(2.36,3300),(3.2,3100),(3.32,2700))],3.8)),'skid':nz(bp(noise(.7),900,3200)*(.5+.5*np.sin(2*np.pi*70*T(.7)))*np.minimum(1,(.7-T(.7))*5)),
 'play':nz(seq([(0,bp(noise(.05),1500,8000)*np.exp(-T(.05)*110)),(.04,.7*thud(.12,260))],.25))})
R=_R
LV={'starter':.45,'engine':.5,'idle':.3,'horn':.3,'latch':.75,'hum':.12,'birds':.16,'skid':.3,'play':.6,'tape':.2,'rip':.35,'rustle':.35,'rattle':.35,'boing':.35,'sizzle':.22,'down':.4,'up':.35,'tread':.5,'chime':.5,'scream':.6,'crash':.8,'thud':.8,'heart':.95,'groan':.42,'groan2':.42,'roar':.6,'sting':.45,'mop':.3,'wind':.4,'buzz':.2,'beep':.3,'ding':.35,'pop':.3,'busy':.15,'squeak':.15,'creak':.4}
fx=np.zeros((N,2));vo=np.zeros((N,2));mu=np.zeros((N,2))
def add(bus,t,x,g=1.,pan=0.):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)];bus[i:i+len(x),0]+=x*g*(1-max(0,pan));bus[i:i+len(x),1]+=x*g*(1+min(0,pan))
for b in beats:
    for k,o,g in b.get('sfx',[]):add(fx,b['start']+o,S[k],g*LV.get(k,.5),R.uniform(-.25,.25) if k!='chime' else 0)
# stand-in voices
F0=dict(mek=150,yi=265,tawan=178,keng=140,mark=200,thep=108,zom=74,door=400,mgr=125);FM=dict(a=(800,1250),i=(330,2200),u=(350,850),e=(520,1900),o=(520,950))
def blip(f,v,d):
    t=T(d);p=np.cumsum(f*(1+.06*np.sin(np.pi*t/d)))/SR;s=np.zeros(len(t))
    for h in range(1,int(4200/f)):
        q=h*f;a=sum(np.exp(-((q-c)/w)**2) for c,w in zip(FM[v],(170,240)))+.05;s+=a/h**.4*np.sin(2*np.pi*h*p)
    return nz(s*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.03))
if '--no-mumble' not in sys.argv and '--voice' not in sys.argv:
    for b in beats:
        if not b.get('t'):continue
        slow=b['id'] in('chEnd','chE','suit3');words=b['t'].split(' ');tot=sum(len(w)+2 for w in words);t=b['start']
        for w in words:
            wd=b['d']*(len(w)+2)/tot;live=b['d']*len(w)/tot*.94;n=max(1,round(len(w)/2.7));sd=live/n
            for i in range(n):
                f=F0[b['who']]*(.6 if b['id'] in('chEnd','chE') else 1)*(1.1-.2*i/n)*R.uniform(.93,1.08);add(vo,t+i*sd,blip(f,'aiueo'[R.integers(5)],min(sd*(.95 if slow else .82),.5)),.15 if b.get('vo') else .23)
            t+=wd
if '--voice' in sys.argv:
    import subprocess;raw=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[sys.argv.index('--voice')+1],'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    v=np.frombuffer(raw,np.float32).reshape(-1,2)[:N];vo[:len(v)]+=v*.8
# music: see music.py; 'stop' is silence
import music
sec=[(max(0,b['start']-b.get('pre',0)),b['mus']) for b in beats if b.get('mus')]+[(B['total'],'stop')]
G=dict(night=.8,chase=.9,lull=.8,tense=.85)
for (a,m),(z,_) in zip(sec,sec[1:]):
    if m=='stop' or z-a<.2:continue
    x=music.play(m,z-a,SR);t=np.arange(len(x))/SR;x=x*(np.minimum(1,t/(1.2 if m in('night','eerie','lull','tense','ending','sad','dawn') else .02))*np.minimum(1,(t[-1]-t)/(.06 if m=='chase' else .6)))[:,None]
    i=int(a*SR);x=x[:max(0,N-i)];mu[i:i+len(x)]+=x*G.get(m,.75)
# duck music, and effects a little, under speech
g=np.ones(N)
for b in beats:
    if b.get('t'):g[int(b['start']*SR):int(b['end']*SR)]=.36
w=int(.12*SR);c=np.cumsum(np.r_[np.full(w,g[0]),g,np.full(w,g[-1])]);g=((c[2*w:]-c[:-2*w])/(2*w))[:N]
rms=lambda a:20*np.log10((a[np.abs(a).max(1)>.01]**2).mean()**.5)
print('dB while sounding: fx %.1f voice %.1f music %.1f'%(rms(fx*.8),rms(vo) if vo.any() else -99,rms(mu)))
mx=fx*.8*(.4+.6*g[:,None])+vo+mu*g[:len(mu),None];
# small room
rv=np.zeros_like(mx)
for dl,gg in((.031,.12),(.047,.09),(.071,.06)):k=int(dl*SR);rv[k:]+=mx[:-k,::-1]*gg
mx=np.tanh((mx+rv)*1.15);mx*=.89/np.abs(mx).max()
with wave.open(sys.argv[2],'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes((mx*32767).astype('<i2').tobytes())
print('audio',N/SR,'peak',np.abs(mx).max(),'rms',(mx**2).mean()**.5)
