#!/usr/bin/env python3
"""Sound for the style sampler: python3 audio.py <dub workdir with lines/*.wav> <out.wav>
Same take of the dub in every character style; the music is the shop's own chime tune, re-scored to suit each look."""
import json,os,re,sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
H=os.path.dirname(os.path.abspath(__file__));W=os.path.abspath(sys.argv[1])+'/';OUT=os.path.abspath(sys.argv[2])
sys.path[:0]=[H+'/../part1',H+'/../voice']
src=open(H+'/../part1/audio.py').read();i=src.index('T=lambda d');j=src.index('fx=np.zeros')
SR=44100;R=np.random.default_rng(5);exec(src[i:j])
import music as M;from music import Cue
sys.argv=['x','cut',W];import dub
def voice(i):
    x=dub.tight(dub.pcm(W+'lines/'+i+'.wav'),.25);x=dub.level(x);n=int(len(x)*SR/24000);return np.interp(np.arange(n)*24000/SR,np.arange(len(x)),x)
SQ,SAW,ORG,BANJO,TPT,TBN,SLAP,EP,SYNB,SBR,KOTO,OBOE,PNO,BRASS=80,81,16,105,56,57,36,4,38,62,107,68,0,61
# one original 8-bar tune on the chime notes C G A E; (beat, pitch, length)
TUNE=[[(0,84,.5),(.5,79,.5),(1,81,.5),(1.5,88,1)],[(0,86,.5),(.5,84,.5),(1,81,1)],[(0,77,.5),(.5,81,.5),(1,84,.5),(1.5,81,.5)],[(0,83,.5),(.5,79,.5),(1,74,.9)],[(0,84,.5),(.5,79,.5),(1,81,.5),(1.5,88,1)],[(0,89,.5),(.5,88,.5),(1,84,.9)],[(0,86,.5),(.5,81,.5),(1,79,.5),(1.5,83,.5)],[(0,84,1.8)]]
CH=[(36,[60,64,67]),(45,[57,60,64]),(41,[57,60,65]),(43,[59,62,67]),(36,[60,64,67]),(41,[57,60,65]),(43,[59,62,65]),(36,[60,64,67])]
def band(bpm,lead,chord,bass,drum='pop',oct=0,rev=50,lv=92,cv=70,stac=.9,swing=0,arp=False,minor=False):
    c=Cue(bpm,rev);l=c.inst(lead,lv,76);k=c.inst(chord,cv,48);b=c.inst(bass,96)
    f=lambda p:p-1 if minor and p%12 in(4,9,11) else p
    sw=lambda t:t+(swing if t%1==.5 else 0)
    for q in range(int(11/(c.b*2))+2):
        r,ch=CH[q%8];t=q*2
        c.n(b,t,.8,f(r),84);c.n(b,t+1,.6,f(r+7 if r<41 else r-5),70)
        if arp:
            for z in range(8):c.n(k,t+z/4,.3,f(ch[[0,1,2,1][z%4]]),58)
        else:
            for z in(.5,1.5):c.n(k,t+sw(z),.35,[f(x) for x in ch],58)
        for o,p,d in TUNE[q%8]:c.n(l,t+sw(o),d*stac,f(p)+oct,78)
        if drum:
            if drum=='pop':c.dr(t,36,70);c.dr(t+1,38,58);[c.dr(t+sw(z/2),42,34) for z in range(4)]
            if drum=='rock':c.dr(t,36,82);c.dr(t+.75,36,60);c.dr(t+1,40,80);[c.dr(t+z/2,42,46) for z in range(4)]
            if drum=='thai':c.dr(t,61,60);c.dr(t+.5,60,44);c.dr(t+1,62,60);c.dr(t+1.5,60,52);c.dr(t+1,81,46);c.dr(t,80,36)
            if drum=='brush':c.dr(t+1,37,34);[c.dr(t+sw(z/2),42,24) for z in range(4)]
    return c
B={'roblox':(126,SQ,M.MAR,SLAP),'sims':(108,M.VIBE,M.NYL,M.UPB,'brush',0,60,92,84,.9,.16),'ps2':(98,SAW,EP,SYNB,'rock',-12,40,70,74,.7,0,False,True),'clay':(118,M.XYL,M.PIZZ,M.TUBA),'voxel':(84,PNO,M.PAD,M.UPB,None,0,110,90,60),'brick':(128,M.GLOCK,M.MAR,M.PIZZ),'lowpoly':(100,M.BOX,SAW,SYNB,'pop',0,60,96,44,.9,0,True,True),
 't-stick':(132,M.CLAR,BANJO,M.TUBA),'t-kurz':(104,M.VIBE,M.MAR,SYNB,'brush',0,90,90,70,.9,0,True),'t-cel':(122,SBR,EP,SYNB,'rock',0,70,80,80),'t-manga':(150,KOTO,M.TREM,M.UPB,'rock',0,40,104,50,.8,0,False,True),'t-rubber':(144,M.CLAR,PNO,M.TUBA,'brush',0,20,96,84,.7,.16),'t-pixel':(140,SQ,SQ,SQ,'pop',0,0,76,46,.7,0,True),'t-crayon':(100,M.FLUTE,M.NYL,M.UPB,None,0,60),'t-water':(80,M.FLUTE,M.HARP,M.STR,None,0,110,80,80,1,0,True),'t-paper':(96,M.CEL,M.HARP,M.UPB,None,0,100,96,76,1,0,True),'t-neon':(112,SAW,SAW,SYNB,'rock',0,90,60,40,.9,0,True,True),'t-pop':(138,TPT,ORG,SLAP,'rock',-12,40,84,70,.6),'t-mid':(126,M.VIBE,M.CLAR,M.UPB,'brush',0,40,96,54,.7,.16),'t-puppet':(104,OBOE,M.XYL,M.UPB,'thai',0,30,92,80,.9,0,True),'t-vox':(116,PNO,M.PIZZ,M.UPB,'brush',0,40,86,84,.7),
 'g-graph':(110,M.MAR,EP,SYNB,'brush',-12,60,80,60),'g-map':(112,M.PIZZ,M.MAR,M.UPB,'brush',0,50,90,70,.8,0,False,True),'g-cook':(92,M.CEL,EP,SYNB,'brush',0,80,80,70),'g-dan':(66,PNO,M.PAD,M.STR,None,-12,120,76,66,1,0,False,True),'g-mini':(72,PNO,M.PAD,M.UPB,None,0,110,76,56),'g-horizon':(66,M.STR,M.PAD,M.STR,None,-12,120,86,70,1,0,False)}
FX={'scene':[('chime',.1,.9),('slide',.05,.8),('groan',.7,.8),('squeak',2.0,.6),('groan2',3.55,.7),('mop',3.5,.6),('mop',5.9,.5),('chomp',7.95,1),('chomp',8.45,1),('chomp',8.95,1),('chomp',9.4,1),('groan',8.0,.4)],
 'g-graph':[('type',.4,.3),('pop',4.15,1),('pop',5.95,1),('ding',3.85,.6)],'g-map':[('groan',1.1,.5),('groan2',3.4,.5),('pop',6.5,1),('thud',6.9,.5),('groan',8,.6)],'g-cook':[('whoosh',.6,.6),('whoosh',4.5,.6),('clunk',5.35,.9),('ding',5.7,1)],'g-dan':[('pop',.2,.6),('heart',6.3,.8),('heart',7.3,.8)],'g-mini':[('plip',1.65,.8),('plip',3.95,.8),('click',3.7,.8),('splash',5.5,.5),('plip',5.75,.8),('plip',7.55,.8),('ding',8.2,.5)],'g-horizon':[('wind',.2,.8),('wind',4,.6)]}
L=json.load(open(H+'/styles.json'));N=10*SR
def one(s):
    k=s['id'];M.CUES[k]=lambda d:band(*B[k]);m=M.play(k,10,SR);v=np.zeros(N);f=np.zeros((N,2))
    def put(b,t,x):i=int(t*SR);x=x[:max(0,N-i)];b[i:i+len(x)]+=x if b.ndim==1 else x[:,None]
    if s.get('lines'):
        V=[]
        for l in s['lines']:
            if l[0]=='sales2':continue
            V.append((l[0],l[2]))
    else:V=[('ch0',.2),('cl1',1.85),('cl2',3.65),('cl3',7.8)]
    for i,t in V:put(v,t,voice(i))
    for n,t,g in FX.get(k,FX['scene']):put(f,t,S[n]*g*LV.get(n,.5))
    e=np.sqrt(np.convolve(v**2,np.ones(SR//12)/(SR//12),'same'));e=np.convolve(np.minimum(1,e/.03),np.ones(SR//6)/(SR//6),'same');d=1-.62*e
    if k=='t-rubber': # old optical track
        q=(v+m.mean(1)*d*.8+f.mean(1)*.6);q=bp(q,250,3600);q=nz(q,.55)+.004*R.standard_normal(N);o=np.stack([q,q],1)
    else:o=v[:,None]*1.05+m*d[:,None]*.95+f*.55*(1-.4*e)[:,None]
    r=int(.12*SR);o[:int(.03*SR)]*=np.linspace(0,1,int(.03*SR))[:,None];o[-r:]*=np.linspace(1,0,r)[:,None];return o*.17/np.sqrt((o**2).mean())
with ThreadPoolExecutor(2) as p:x=np.concatenate(list(p.map(one,L)))
x=np.tanh(x)
import wave
with wave.open(OUT,'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes((x/np.abs(x).max()*.97*32767).astype('<i2').tobytes())
print(len(L),'styles',len(x)/SR,'s')
for s in L:
    if s['id'] not in B:print('no music',s['id'])
