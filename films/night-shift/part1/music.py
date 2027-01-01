"""Score for part 1, played by fluidsynth with the FluidR3 GM soundfont (MIT licence; apt install fluidsynth fluid-soundfont-gm).
play(name, seconds, sr) -> stereo float array. Every cue is original and built on the shop's door chime, C G A E."""
import os,struct,subprocess as sp,tempfile
import numpy as np
SF=next((p for p in('/usr/share/sounds/sf2/FluidR3_GM.sf2','/usr/share/soundfonts/FluidR3_GM.sf2') if os.path.exists(p)),None)
PIANO,CEL,GLOCK,BOX,VIBE,MAR,XYL,NYL,UPB,TREM,PIZZ,HARP,STR,TUBA,BSN,CLAR,FLUTE,PAD,CHOIR=0,8,9,10,11,12,13,24,32,44,45,46,48,58,70,71,73,89,52
class Cue:
    def __init__(s,bpm,rev=70):s.b=60/bpm;s.ev=[];s.ch={};s.rev=rev
    def inst(s,prog,vol=100,pan=64):
        c=[i for i in range(16) if i!=9][len(s.ch)];s.ch[c]=(prog,vol,pan);return c
    def n(s,c,t,d,p,v=80): # t, d in beats; a list plays a chord
        for q in (p if isinstance(p,(list,tuple)) else [p]):s.ev.append((t*s.b,max(.05,d*s.b),c,q,int(max(1,min(127,v)))))
    def dr(s,t,p,v=60):s.n(9,t,.2,p,v)
def midi(c,end):
    T=960;ev=[] # 480 ticks a beat at 120 bpm = 960 ticks a second
    for ch,(p,vol,pan) in {**c.ch,9:(0,100,64)}.items():ev+=[(0,0,bytes([0xC0|ch,p])),(0,1,bytes([0xB0|ch,7,vol])),(0,1,bytes([0xB0|ch,10,pan])),(0,1,bytes([0xB0|ch,91,c.rev]))]
    R=np.random.default_rng(3)
    for t,d,ch,p,v in c.ev:
        if t>=end:continue
        t=max(0,t+R.normal(0,.006));v=int(max(1,min(127,v+R.normal(0,4))));ev+=[(int(t*T),3,bytes([0x90|ch,p,v])),(int(min(t+d,end+.5)*T)+1,2,bytes([0x80|ch,p,0]))]
    ev.sort(key=lambda e:(e[0],e[1]));o=b'';l=0
    def vl(x):
        r=[x&127];x>>=7
        while x:r.insert(0,x&127|128);x>>=7
        return bytes(r)
    for t,_,m in ev:o+=vl(t-l)+m;l=t
    o+=vl(0)+b'\xff\x2f\x00';return b'MThd'+struct.pack('>IHHH',6,0,1,480)+b'MTrk'+struct.pack('>I',len(o))+o
bars=lambda d,c,n=4:range(int(d/(c.b*n))+2)
# --- cues: f(seconds) -> Cue
def night(d): # music box under the stars: the chime, in A minor
    c=Cue(76,100);bx=c.inst(BOX,100,76);pad=c.inst(PAD,70);ce=c.inst(CEL,70,40);hp=c.inst(HARP,70,50);bs=c.inst(UPB,70)
    ch=[(45,[57,60,64,67]),(41,[57,60,64,65]),(38,[53,57,60,65]),(40,[56,59,62,64])]
    me=[[(0,84),(1,79),(2,81),(3,88)],[(0,84),(1.5,83),(2,81)],[(0,77),(1,81),(2,84),(3,81)],[(0,80),(2,83)],[(0,84),(1,79),(2,81),(3,88)],[(0,89),(1,88),(2,84)],[(0,86),(1,84),(2,81),(3,77)],[(0,76),(1,80),(2,83),(3,88)]]
    for b in bars(d,c):
        r,k=ch[b%4];t=b*4;c.n(pad,t,4.1,k,46);c.n(bs,t,3,r,48)
        for i,q in enumerate([0,1,2,3,2,1,2,3]):c.n(hp,t+i/2,1,k[q],38)
        if b>=1:
            for o,p in me[(b-1)%8]:c.n(bx,t+o,1.5,p,70)
            if b%2==0:c.n(ce,t+3.5,1,me[(b-1)%8][0][1]+12,34)
    return c
def shop(d): # cosy shop: nylon guitar, vibes, upright bass, brushes
    c=Cue(104,55);g=c.inst(NYL,86,44);v=c.inst(VIBE,94,80);b_=c.inst(UPB,100);gl=c.inst(GLOCK,46,90)
    ch=[(36,[60,64,67,71]),(33,[61,64,67,69]),(38,[60,62,65,69]),(43,[59,62,65,69]),(40,[59,62,64,67]),(33,[60,64,67,69]),(38,[60,62,65,69]),(43,[59,62,65,67])]
    me=[[(0,84,1),(1,79,.66),(1.66,81,.34),(2,88,2)],[(.66,85,.34),(1,81,1),(2.66,79,.34),(3,76,1)],[(0,77,1),(1,81,.66),(1.66,84,.34),(2,86,1.6)],[(.66,83,.34),(1,79,1),(2,74,1),(3,79,.8)],[(0,83,.66),(.66,79,.34),(1,76,1),(2.66,79,.34),(3,83,.9)],[(0,84,1.5),(2,81,.66),(2.66,79,.34),(3,76,1)],[(0,77,.66),(.66,76,.34),(1,74,.66),(1.66,77,.34),(2,81,1),(3,84,.8)],[(0,83,.66),(.66,81,.34),(1,79,2.4)]]
    for b in bars(d,c):
        r,k=ch[b%8];t=b*4;n=ch[(b+1)%8][0]
        for q,p in enumerate([r,r+7,r+12 if r<41 else r-5,n+(1 if n<r else -1)]):c.n(b_,t+q,.85,p,72)
        for o,w in((1,52),(1.66,34),(3,54),(3.66,30)):c.n(g,t+o,.4,k,w)
        if b>=1:
            for o,p,l in me[(b-1)%8]:c.n(v,t+o,l,p,70)
        if b>=9 and b%2:c.n(gl,t+2,1,me[(b-1)%8][0][1]+12,40)
        c.dr(t,36,44);c.dr(t+2,36,38)
        for q in range(4):c.dr(t+q,42,30);c.dr(t+q+.66,42,20)
        for q in(1,3):c.dr(t+q,37,34)
    return c
def guests(d): # tiptoe march: pizzicato, clarinet and bassoon swap the tune
    c=Cue(116,55);p=c.inst(PIZZ,104,46);cl=c.inst(CLAR,74,78);bn=c.inst(BSN,70,54);m=c.inst(MAR,84,90);g=c.inst(GLOCK,44,30)
    ch=[(41,[57,60,65]),(38,[57,62,65]),(43,[58,62,67]),(36,[58,60,64])]
    me=[[(0,77,.5),(.5,72,.5),(1,74,.5),(1.5,81,1),(3,79,.4),(3.5,77,.4)],[(0,74,.5),(.5,77,.5),(1,81,1),(2.5,80,.4),(3,81,.8)],[(0,82,.5),(.5,79,.5),(1,74,1),(2,79,.5),(2.5,77,.5),(3,74,.8)],[(0,72,.4),(.5,76,.4),(1,79,.4),(1.5,82,.9),(3,84,.6)]]
    for b in bars(d,c):
        r,k=ch[b%4];t=b*4;w=(b//4)%3
        for q,x in((0,r),(2,r+7 if r<41 else r-5)):c.n(p,t+q,.4,x,84)
        for q in(1,3):c.n(p,t+q,.3,k,54)
        for o,x,l in me[b%4]:
            if w==0:c.n(m,t+o,l,x,66)
            elif w==1:c.n(cl,t+o,l*.8,x,62)
            else:c.n(bn,t+o,l*.7,x-24,70);c.n(g,t+o,l,x+12,30)
        if w and b%2:c.n(m,t+3.5,.3,k[2]+12,44)
        c.dr(t+1,37,30);c.dr(t+3,37,32);c.dr(t+3.5,37,20)
        for q in range(8):c.dr(t+q/2,70,26 if q%2 else 16)
    return c
def eerie(d): # crooked little waltz while the lamps go out
    c=Cue(96,110);bx=c.inst(CEL,92,76);s=c.inst(TREM,60,50);p=c.inst(PIZZ,78,40);f=c.inst(FLUTE,50,90);h=c.inst(CHOIR,40)
    ch=[(45,[60,64,69]),(44,[59,64,68]),(41,[60,65,68]),(40,[59,62,68])];me=[[(0,84),(1,79),(2,80)],[(0,88)],[(0,84),(1,80),(2,77)],[(0,83),(2,76)]]
    for b in bars(d,c,3):
        r,k=ch[(b//2)%4];t=b*3;c.n(p,t,.6,r,62)
        if b%2==0:c.n(s,t,6,[r+12,k[0]],40);c.n(h,t,6,k[1:],26)
        if b>=2:
            for q in(1,2):c.n(p,t+q,.3,k,34)
            for o,x in me[b%4]:c.n(bx,t+o,1.2,x,60)
            if b%8==7:c.n(f,t,2.6,[75],34)
    return c
def chase(d): # silly gallop
    c=Cue(164,40);tu=c.inst(TUBA,92);x=c.inst(XYL,92,84);p=c.inst(PIZZ,104,44);s=c.inst(STR,72);cl=c.inst(CLAR,70,30)
    ch=[(33,[57,60,64]),(33,[57,60,64]),(38,[57,62,65]),(40,[56,59,64]),(41,[57,60,65]),(36,[55,60,64]),(38,[57,62,65]),(40,[56,62,64])]
    me=[[84,79,81,88,84,81,79,76],[81,None,84,83,81,None,76,None],[86,81,82,89,86,82,81,77],[80,None,83,82,80,None,76,None],[89,84,86,93,89,86,84,81],[88,84,83,79,76,79,84,88],[86,85,86,89,88,86,84,81],[83,80,83,86,88,None,88,None]]
    for b in bars(d,c):
        r,k=ch[b%8];t=b*4
        for q in(0,2):c.n(tu,t+q,.6,r if q==0 else r+(7 if r<38 else -5),80)
        for q in range(4):c.n(p,t+q+.5,.25,k,66)
        for i,n in enumerate(me[b%8]):
            if n:c.n(x,t+i/2,.3,n,76);(b//8)%2 and c.n(cl,t+i/2,.4,n-12,58)
        if b%4==3:c.n(s,t,3.6,[q+12 for q in k],58)
        for q in range(4):c.dr(t+q,36 if q%2==0 else 38,58 if q%2==0 else 46);c.dr(t+q+.5,42,34)
        if b%8==7:
            for i in range(8):c.dr(t+2+i/4,38,36+i*5)
    return c
def sneaky(d): # after the joke: bassoon and pizzicato shrug
    c=Cue(92,60);bn=c.inst(BSN,88,54);p=c.inst(PIZZ,98,76);m=c.inst(MAR,70,90)
    for b in bars(d,c):
        t=b*4;r,k=[(36,[55,60,64]),(41,[57,60,65]),(38,[57,60,66]),(43,[55,59,65])][b%4]
        for o,x,l in[[(0,48,.4),(.5,43,.4),(1,45,.4),(1.5,52,.9),(3,50,.5)],[(0,53,.4),(.5,48,.4),(1,50,.4),(1.5,57,.9),(3,56,.3),(3.5,55,.3)],[(0,54,.9),(1,57,.4),(1.5,54,.4),(2,50,1)],[(0,55,.4),(1,53,.4),(2,50,.4),(3,47,.6)]][b%4]:c.n(bn,t+o,l,x,76)
        for q in(1,2.5,3):c.n(p,t+q,.3,k,50)
        if b%2:c.n(m,t+3.5,.3,k[2]+12,50);c.n(m,t+3.75,.3,k[2]+17,46)
        c.dr(t+1,37,24);c.dr(t+3,37,26)
    return c
def lull(d): # one in the morning: piano lullaby, the chime slowed down
    c=Cue(66,110);pn=c.inst(PIANO,92);pad=c.inst(PAD,72);s=c.inst(STR,48,44);bx=c.inst(BOX,58,90)
    ch=[(41,[60,64,69]),(36,[60,64,67]),(38,[60,65,69]),(45,[60,64,67]),(41,[60,64,69]),(43,[59,62,67]),(45,[60,64,69]),(40,[59,62,68])]
    me=[[(0,84),(1,79),(2,81),(3,88)],[(0,86),(1.5,84),(2,79)],[(0,77),(1,81),(2,84)],[(0,83),(2,79)],[(0,84),(1,79),(2,81),(3,88)],[(0,91),(1.5,89),(2,86)],[(0,84),(1,83),(2,81)],[(0,80),(2,76)]]
    for b in bars(d,c):
        r,k=ch[b%8];t=b*4;c.n(pad,t,4.2,k,42);c.n(s,t,4.2,[r+12],34)
        for i,q in enumerate([r,k[0]-12 if k[0]-12>r else k[0],k[0],k[1],k[2],k[1],k[0],k[1]]):c.n(pn,t+i/2,1.2,q,40 if i else 50)
        for o,x in me[b%8]:c.n(pn,t+o,1.4,x,62)
        if b%4==3:c.n(bx,t+3,1.5,me[b%8][0][1]+12,44)
    return c
def tense(d): # everyone looks at everyone
    c=Cue(80,90);s=c.inst(TREM,86,50);p=c.inst(PIZZ,90,70);h=c.inst(CHOIR,56);bx=c.inst(BOX,70,90)
    for b in bars(d,c):
        t=b*4;u=min(b,4);c.n(s,t,4.1,[45,52,57+u],42+u*7);c.n(h,t,4.1,[60+u,64],30+u*6)
        for q in range(4):c.n(p,t+q,.3,33+(q==3),56+u*6)
        c.n(bx,t+1,2,[84,79,80,87][b%4],46)
    return c
def ending(d): # the recorder theme again, with strings under it
    c=night(d);c.b=60/72;c.ev=[];s=[k for k in c.ch];bx,pad,ce,hp,bs=s;st=c.inst(STR,84,54);tr=c.inst(TREM,60,80)
    ch=[(45,[57,60,64]),(41,[57,60,65]),(38,[57,62,65]),(40,[56,62,64])];me=[[(0,84),(1,79),(2,81),(3,88)],[(0,89),(1.5,88),(2,84)],[(0,86),(1,84),(2,81),(3,77)],[(0,76),(1,80),(2,83),(3,88)]]
    for b in bars(d,c):
        r,k=ch[b%4];t=b*4;u=min(b,5);c.n(st,t,4.2,[r,*k],40+u*7);c.n(pad,t,4.1,k,44)
        for i,q in enumerate([0,1,2,1]*2):c.n(hp,t+i/2,1,k[q]+12,40)
        for o,x in me[b%4]:c.n(bx,t+o,1.6,x,76)
        if b>2:c.n(tr,t,4.1,[r+24],34+u*4)
    return c
def sad(d): # Yi's theme: the chime turned round, piano alone, then a cello line
    c=Cue(60,105);p=c.inst(PIANO,96,58);s=c.inst(STR,62,76);v=c.inst(42,78,50);m=c.inst(BOX,50,84)
    ch=[(41,[57,60,64]),(43,[59,62,67]),(40,[55,59,64]),(45,[57,60,64]),(38,[57,60,65]),(43,[55,59,65]),(36,[55,60,64]),(40,[56,59,62])]
    me=[[(0,76),(1,72),(2,67),(3,69)],[(0,71),(1.5,74),(2,79)],[(0,76),(2,71)],[(0,72),(1,71),(2,69)],[(0,69),(1,72),(2,77),(3,76)],[(0,74),(2,71)],[(0,72),(1,67),(2,64)],[(0,68),(2,71)]]
    for b in bars(d,c):
        r,k=ch[b%8];t=b*4;c.n(p,t,3.8,r,44)
        for i,q in enumerate([0,1,2,1]):c.n(p,t+i+.5,1.2,k[q],34)
        if b>=1:
            for o,x in me[(b-1)%8]:c.n(p,t+o,1.7,x,58)
        if b>=2:c.n(s,t,4.2,k,min(50,26+b*4))
        if b>=4:c.n(v,t,3.9,[r+12+(0 if b%2 else 7)],50)
        if b%4==3:c.n(m,t+2,2,[84],34)
    return c
def dawn(d): # six in the morning: the chime in a major key at last
    c=Cue(84,95);g=c.inst(NYL,84,46);f=c.inst(FLUTE,66,78);s=c.inst(STR,66,64);b=c.inst(UPB,80);m=c.inst(GLOCK,46,90)
    ch=[(48,[55,60,64]),(45,[57,60,64]),(41,[57,60,65]),(43,[55,59,62])];me=[[(0,84),(1,79),(2,81),(3,88)],[(0,84),(2,81)],[(0,81),(1,84),(2,89),(3,88)],[(0,86),(2,83)]]
    for q in bars(d,c):
        r,k=ch[q%4];t=q*4;c.n(b,t,2,r-12,60);c.n(s,t,4.1,k,min(56,30+q*5))
        for i,z in enumerate([0,1,2,1,0,1,2,1]):c.n(g,t+i/2,.9,k[z],46)
        if q>=1:
            for o,x in me[(q-1)%4]:c.n(f,t+o,1.1,x-12,58);c.n(m,t+o,1,x,28)
    return c
def jingle(d): # title and next-part card
    c=Cue(104,80);v=c.inst(VIBE,100,76);g=c.inst(NYL,84,48);b=c.inst(UPB,96);gl=c.inst(GLOCK,60,90)
    for o,x in((0,84),(1,79),(1.66,81),(2,88),(4,91)):c.n(v,o,2,x,74)
    for o,r,k in((0,36,[60,64,67,71]),(2,43,[59,62,65,69]),(4,36,[60,64,67,74])):c.n(b,o,1.8,r,76);c.n(g,o,2,k,56)
    c.n(gl,4,3,96,46);return c
CUES=dict(sad=sad,dawn=dawn,night=night,shop=shop,guests=guests,eerie=eerie,chase=chase,sneaky=sneaky,lull=lull,tense=tense,ending=ending,jingle=jingle)
def play(name,secs,sr):
    if not SF:raise SystemExit('music needs fluidsynth and its soundfont: apt-get install -y fluidsynth fluid-soundfont-gm')
    with tempfile.TemporaryDirectory() as d:
        open(d+'/m.mid','wb').write(midi(CUES[name](secs),secs))
        sp.run(['fluidsynth','-ni','-q','-r',str(sr),'-g','.6','-o','synth.chorus.active=0','-T','wav','-O','s16','-F',d+'/m.wav',SF,d+'/m.mid'],check=True,stdout=sp.DEVNULL,stderr=sp.DEVNULL)
        x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',d+'/m.wav','-f','f32le','-ac','2','-ar',str(sr),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
    n=int(secs*sr);x=x[:n];x=np.pad(x,((0,max(0,n-len(x))),(0,0)));h=sr//10;r=np.sqrt((x[:len(x)//h*h].reshape(-1,h*2)**2).mean(1));return x*.1/(np.sqrt((r[r>r.max()*.1]**2).mean())+1e-9)
if __name__=='__main__': # python3 music.py <dir>  writes every cue, 24 s each
    import sys,wave
    os.makedirs(sys.argv[1],exist_ok=True)
    for k in CUES:
        x=play(k,24 if k!='jingle' else 5,44100)
        with wave.open(f'{sys.argv[1]}/{k}.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(44100);f.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
        print(k,'peak %.2f'%np.abs(x).max())
