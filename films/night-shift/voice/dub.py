"""Dub part 1: python3 dub.py fetch|cut|build <workdir>
fetch  asks Gemini for the batches in takes/ that are missing (one request each; 10 a day are free)
cut    splits every batch into <workdir>/lines/<beat id>.wav and prints what was heard on each line
build  writes ../part1/durations.js and <workdir>/voice.wav, for ../part1/make.sh out.mp4 voice.wav
--draft uses the Flash-Lite model (its own quota) and keeps its batches in <workdir>/draft, never in takes/.
A batch holds many lines of one role; cut finds the lines by transcribing the batch with word times."""
import difflib,json,os,re,subprocess as sp,sys
from concurrent.futures import ThreadPoolExecutor as Pool
import numpy as np
import gemini
H=os.path.dirname(os.path.abspath(__file__));T=H+'/takes/';P=H+'/../part'+os.environ.get('PART','1')+'/';SR=24000
# chosen by the user (mek, yi, tawan, keng, mark, thep); door, mgr and zom are stand-in choices
V=dict(mek='Enceladus',yi='Sulafat',tawan='Fenrir',keng='Umbriel',mark='Puck',thep='Algenib',door='Leda',mgr='Schedar',zom='Charon')
LOG='A tired young Thai night-shift clerk, deadpan and dry, speaking low into a voice recorder'
SAY='A tired young Thai night-shift clerk, deadpan and polite, talking to a customer'
YI='A warm, friendly young Thai woman, casual, hiding that she feels unwell'
WH='Whispering urgently, frightened'
# batch: [(beat id, style)]; the text comes from beats.js. The *0 batches are the takes the user picked from.
B={
 'mek0':['cold','cl2'],'yi0':['yi2','wh1'],'tawan0':['ta2','cl3'],'keng0':['ke2','suit5'],'mark0':['ma2',None],'thep0':['th2','cl1'],
 'mek1':[('rec','Whispering into a voice recorder'),*[(i,LOG) for i in 'sales in5 out200 notbuy name award award2 rule rule1 rule2 rule3 rule4 yi1 ta1 ke1 ma1 th1 th3'.split()]],
 'mek2':[*[(i,SAY) for i in 'yi3 ke3 suit1 suit2 wh2'.split()],*[(i,LOG) for i in 'freeze ph1 ph3 one1 mop1 bl2'.split()],('end1','Whispering into a voice recorder'),('end2',LOG),('end3','Low, slow and grave')],
 'yi1':[('yi4',YI),('cl5','Shouting in alarm'),('q','Quiet and afraid, trying to sound casual')],
 'tawan1':[('suit4','An irritated young Thai delivery rider, blunt street speech, fed up'),('all','Hushed, shaken'),('wh3','Yelping in pain')],
 'keng1':[('ke4','A sweaty, over-polite Thai insurance salesman, nervous smile in the voice'),('bl1','Nervous, brushing it off')],
 'mark1':[('cl4','Screaming to his live viewers'),('wh4','A feverish teenage Thai livestreamer, weak but cheerful')],
 'thep1':[('hero','A boastful older Thai security guard, gruff, slow and proud'),('a','Gruff, grim and quiet')],
 'zom1':[('suit3','Hoarse, dead, rasping monotone, very slow')],
 'extra1':[('ch0','Bright, cheerful recorded shop greeting'),('ph2','Flat, passive-aggressive manager reading out a text message'),('ph4','Flat, passive-aggressive manager reading out a text message')],
 'mek3':[('yi3',SAY),('wh3','Yelping loudly in pain')],
}
RETAKE=dict(yi3='mek3',wh3='mek3') # lines used from a later batch instead of the first one
MARK0='อันนี้ไม่ใช่คอนเทนต์นะครับ! อันนี้ของจริง!' # second line of that take, not the script's wording, so it is dropped
# shots that need time to play out even if the line is said faster
MIN=dict(ph1=5.5,ph4=3.4,mop1=5.7,th3=3.2,ph3=2.5,wh3=1.2,chEnd=3.4,suit3=4)
def beats():return json.loads(sp.check_output(['node','-e',"global.window={};require('./durations.js');const m=require('./beats.js');console.log(JSON.stringify({b:m.BEATS,t:m.TOTAL}))"],cwd=P))
BT={b['id']:b for b in beats()['b']}
DRAFT='--draft' in sys.argv
take=lambda k:(W+'draft/' if DRAFT and not k.endswith('0') else T)+k+'.flac'
ids=lambda k:[i if i is None or isinstance(i,str) else i[0] for i in B[k]]
text=lambda i:BT[i]['t'] if i else MARK0
def fetch(k):
    f=take(k)
    if os.path.exists(f):return
    n=len(B[k]);it=[(text(i)+(' <long pause>' if j<n-1 else ''),s) for j,(i,s) in enumerate(B[k])];who=[BT[i]['who'] for i,_ in B[k]]
    if len(set(who))>1:it=[(*x,w) for x,w in zip(it,who)];v={w:V[w] for w in dict.fromkeys(who)}
    else:v=V[who[0]]
    try:gemini.say(it,v,W+k+'.wav',*(['gemini-3.8-flash-lite-tts'] if DRAFT else []))
    except RuntimeError as e:return print(k,'FAILED',e)
    sp.run(['ffmpeg','-v','error','-y','-i',W+k+'.wav',f],check=True);print(k,'ok')
def pcm(f,*flt):return np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,*flt,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32)
def save(f,x):sp.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','1','-ar',str(SR),'-i','-',f],input=x.astype(np.float32).tobytes(),check=True)
def silences(x):
    """[(start, end)] of quiet stretches, measured against the take's own loudness"""
    h=SR//100;r=np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1));q=r<np.percentile(r,90)*.04;o=[];s=None
    for i,v in enumerate([*q,False]):
        if v and s is None:s=i
        elif not v and s is not None:o.append((s/100,i/100));s=None
    return o
clean=lambda s:re.sub(r'[^\u0E00-\u0E7Fa-z0-9]','',s.lower())
def relisten(k,x):
    """Transcribe stretch by stretch: on a whole batch the transcriber sometimes skips a sentence."""
    e=[0,*[(a+b)/2 for a,b in silences(x) if b-a>=.7],len(x)/SR];o=[]
    for n,(a,b) in enumerate(zip(e,e[1:])):
        f=f'{W}{k}.part{n}.wav';save(f,x[int(a*SR):int(b*SR)]);o+=[(w,s+a,t+a) for w,s,t in gemini.words(f,'audio/wav')];os.remove(f)
    return o
def cut(k,again=False):
    f=take(k)
    if not os.path.exists(f):return [(k,None,0,'missing')]
    j=W+k+'.words.json'
    if not os.path.exists(j):json.dump(gemini.words(f,'audio/flac'),open(j,'w'))
    x=pcm(f)
    if again:json.dump(relisten(k,x),open(j,'w'))
    ws=json.load(open(j));D=len(x)/SR;L=ids(k);tx=[clean(text(i)) for i in L]
    heard='';own=[]
    for n,(w,_,_) in enumerate(ws):c=clean(w);heard+=c;own+=[n]*len(c)
    M=[m for m in difflib.SequenceMatcher(None,''.join(tx),heard,False).get_matching_blocks() if m.size]
    def at(p,side): # word heard at script position p, or the nearest matched one before (side<0) / after it
        for m in(reversed(M) if side<0 else M):
            if side<0 and m.a<=p:return own[m.b+min(p-m.a,m.size-1)]
            if side>0 and m.a+m.size>p:return own[m.b+max(0,p-m.a)]
        return 0 if side<0 else len(ws)-1
    S=silences(x);cuts=[0.];p=0
    for t in tx[:-1]:
        p+=len(t);a,b=ws[at(p-1,-1)],ws[at(p,1)]
        c=[(min(e,b[2]+.4)-max(s,a[1]),s,e) for s,e in S if e>a[1] and s<b[2]+.4 and s>cuts[-1]]
        g=max(c) if c else (0,a[2],b[1]);cuts.append((g[1]+g[2])/2)
    cuts.append(D);out=[];low=False
    for n,i in enumerate(L):
        a,b=cuts[n],cuts[n+1]
        # trim quiet ends, keep a little air
        for s,e in S:
            if s<=a+.03<e:a=max(a,e-.06)
            if s<b<=e+.03:b=min(b,s+.12)
        y=x[int(a*SR):int(b*SR)].copy();n5=int(.01*SR);y[:n5]*=np.linspace(0,1,n5);y[-n5:]*=np.linspace(1,0,n5)
        h=''.join(w for w,s,e in ws if cuts[n]<=(s+min(e,s+.4))/2<cuts[n+1])
        q=difflib.SequenceMatcher(None,tx[n],clean(h),False).ratio();low|=q<.6
        if i and (RETAKE.get(i,k)==k or not os.path.exists(take(RETAKE[i]))):save(f'{W}lines/{i}.wav',y)
        out.append((k,i,len(y)/SR,f'{q:.2f} {text(i)}  =>  {h}'))
    return cut(k,True) if low and not again else out
def tight(x,keep=.4):
    """Shorten pauses inside a line to keep seconds; the model likes to leave a second or two between phrases."""
    o=[];p=0
    for a,b in silences(x):
        if a>.05 and b<len(x)/SR-.05 and b-a>keep:m=int((a+keep/2)*SR);n=int((b-keep/2)*SR);o.append(x[p:m]);p=n
    return np.concatenate([*o,x[p:]])
def level(x): # same loudness for every line, by the loud half of its frames
    h=SR//50;r=np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1));y=x*.24/np.sqrt((np.sort(r)[len(r)//2:]**2).mean());return np.where(np.abs(y)>.6,np.sign(y)*(.6+.35*np.tanh((np.abs(y)-.6)/.35)),y)
def build():
    if not os.path.exists(W+'lines/ch0.wav'):raise SystemExit('door line missing')
    sp.run(['ffmpeg','-v','error','-y','-i',W+'lines/ch0.wav','-af',f'asetrate={int(SR*.62)},aresample={SR},vibrato=f=4:d=.35',W+'lines/chEnd.wav'],check=True)
    src=lambda b:W+'lines/'+('ch0' if b['who']=='door' and b['id']!='chEnd' else b['id'])+'.wav'
    say=[b for b in BT.values() if b.get('t')];miss=[b['id'] for b in say if not os.path.exists(src(b))]
    if miss:raise SystemExit('lines missing: '+' '.join(miss))
    A={b['id']:level(pcm(src(b)) if b['who']=='zom' or b['id']=='chEnd' else tight(pcm(src(b)))) for b in say}
    d={i:round(max(len(a)/SR+.05,MIN.get(i,0)),2) for i,a in A.items()}
    open(P+'durations.js','w').write('// seconds per beat id, written by ../voice/dub.py from the real voice takes\nwindow.DURATIONS='+json.dumps(d)+';\n')
    z=beats();o=np.zeros(int((z['t']+1)*SR))
    for b in z['b']:
        if b['id'] in A:a=A[b['id']];i=int(b['start']*SR);o[i:i+len(a)]+=a
    save(W+'voice.wav',o);print('voice.wav %.1fs, %d lines'%(z['t'],len(A)))
if __name__=='__main__':
    W=os.path.abspath(sys.argv[2])+'/';os.makedirs(W+'lines',exist_ok=True);os.makedirs(W+'draft',exist_ok=True)
    if sys.argv[1]=='fetch':
        with Pool(3) as p:list(p.map(fetch,[k for k in B if not k.endswith('0')]))
    elif sys.argv[1]=='cut':
        with Pool(3) as p:
            for r in p.map(cut,B):
                for k,i,d,h in r:print(k,i,'%.2fs'%d,h)
    else:build()
