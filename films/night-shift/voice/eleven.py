"""Dub a part with its ElevenLabs takes: [PART=2] python3 eleven.py <workdir> [check]
Part 1 uses eleven/, part 2 eleven2/ and so on; the door line is always the take in eleven/.
Each take is <name>.mp3 plus <name>.json (prompt, voice, and when every piece of text is spoken, as ElevenLabs reports it).
A take holds several lines with [pause] between them. This cuts them by those times, evens out loudness and pauses,
then writes ../part<n>/durations.js and <workdir>/voice.wav for ../part1/make.sh out.mp4 voice.wav.
check also transcribes every cut line with Gemini's transcriber and prints how close it is to the script."""
import difflib,glob,json,os,re,subprocess as sp,sys
import numpy as np
W=os.path.abspath(sys.argv[1])+'/';os.makedirs(W+'lines',exist_ok=True)
import dub
dub.W=W;SR=dub.SR;H=os.path.dirname(os.path.abspath(__file__))
TEMPO=dict(mek=1.0) # >1 speeds a role up without changing its pitch
N=os.environ.get('PART','1')
MIN={'1':dict(ph1=5.5,ph4=3.4,mop1=5.7,th3=3.2,ph3=2.5,wh3=1.2,chEnd=3.4,suit3=4,a=1.6,bl1=1.5),'2':dict(chE=3.4)}[N]
ID={} # text -> beat ids
for b in dub.BT.values():
    if b.get('t'):ID.setdefault(dub.clean(b['t']),[]).append(b['id'])
def spoken(words,L):
    s='';own=[];tag=False
    for w in words:
        if w['text'].startswith('['):tag=True
        if not tag:
            c=dub.clean(w['text']);s+=c;own+=[w]*len(c)
        if w['text'].endswith(']'):tag=False
    p=0;T=[]
    for t in L:
        i=s.index(t,p);p=i+len(t);T.append((own[i]['start'],own[p-1]['end']))
    return T
def heard(f,L):
    """Some voices come without times: listen to the take, then match what was heard against the script."""
    j=W+os.path.basename(f)+'.words.json'
    if not os.path.exists(j):
        import gemini
        json.dump(gemini.words(f,'audio/mpeg'),open(j,'w'))
    ws=json.load(open(j));s='';own=[]
    for w in ws:c=dub.clean(w[0]);s+=c;own+=[w]*len(c)
    M=[m for m in difflib.SequenceMatcher(None,''.join(L),s,False).get_matching_blocks() if m.size]
    def at(p,end):
        for m in(reversed(M) if end else M):
            if end and m.a<=p:return own[m.b+min(p-m.a,m.size-1)][2]
            if not end and m.a+m.size>p:return own[m.b+max(0,p-m.a)][1]
        return own[0][1] if end else own[-1][2]
    p=0;T=[]
    for t in L:T.append((at(p,False),at(p+len(t)-1,True)));p+=len(t)
    return T
def cut(f):
    d=json.load(open(f[:-3]+'json'));x=dub.pcm(f);D=len(x)/SR;out={}
    raw=re.sub(r'\[(?:long |short )?pause\]','|',d['prompt']);raw=re.sub(r'\[[^\]]*\]','',raw);L=[dub.clean(s) for s in raw.split('|') if s.strip()]
    T=spoken(d['words'],L) if d['words'] else heard(f,L)
    S=dub.silences(x);C=[0.]
    for (_,b),(a,_) in zip(T,T[1:]): # cut in the middle of the longest quiet stretch between two lines
        g=max((min(e,a+.3)-max(s,b-.6),max(s,b-.6),min(e,a+.3)) for s,e in [*S,(b,b)]);C.append((g[1]+g[2])/2 if g[0]>0 else (a+b)/2)
    C.append(D)
    for n,t in enumerate(L):
        a,b=C[n],C[n+1]
        for s,e in S: # trim quiet ends, keep a little air
            if s<=a+.03<e:a=min(b,max(a,e-.05))
            if a<s<b<=e+.03:b=s+.12
        y=x[int(a*SR):int(b*SR)].copy();k=min(len(y)//2,int(.012*SR));y[:k]*=np.linspace(0,1,k);y[-k:]*=np.linspace(1,0,k)
        for i in ID[t]:out[i]=y
    return out
def main():
    lines={}
    for f in sorted({H+'/eleven/door.mp3',*glob.glob(H+'/eleven'+(N if N!='1' else '')+'/*.mp3')}):lines.update(cut(f))
    BT=dub.BT;say=[b for b in BT.values() if b.get('t')]
    for i,y in lines.items():
        r=TEMPO.get(BT[i]['who'],1);y=dub.level(y if BT[i]['who']=='zom' else dub.tight(y,.32));f=f'{W}lines/{i}.wav';dub.save(f,y)
        if r!=1:sp.run(['ffmpeg','-v','error','-y','-i',f,'-af',f'atempo={r}',f+'.t.wav'],check=True);os.replace(f+'.t.wav',f)
    dr=[b['id'] for b in say if b['who']=='door'];last=dr[-1] # the last chime of a part is the slowed-down one
    sp.run(['ffmpeg','-v','error','-y','-i',f'{W}lines/{dr[0]}.wav','-af',f'asetrate={int(SR*.62)},aresample={SR},vibrato=f=4:d=.35',f'{W}lines/{last}.wav'],check=True);lines[last]=1
    if 'check' in sys.argv:
        import gemini
        from concurrent.futures import ThreadPoolExecutor
        def hear(i):
            try:h=''.join(w[0] for w in gemini.words(f'{W}lines/{i}.wav','audio/wav'))
            except Exception as e:h='?'+str(e)[:40]
            return f"{difflib.SequenceMatcher(None,dub.clean(BT[i]['t']),dub.clean(h),False).ratio():.2f} {len(dub.pcm(f'{W}lines/{i}.wav'))/SR:.2f}s {i} {BT[i]['t']} => {h}"
        with ThreadPoolExecutor(6) as P:
            for r in P.map(hear,[i for i in lines if BT[i]['who']!='door' or i==dr[0]]):print(r,flush=True)
    miss=[b['id'] for b in say if b['id'] not in lines]
    if miss:raise SystemExit('lines missing: '+' '.join(miss))
    A={b['id']:dub.pcm(f"{W}lines/{b['id']}.wav") for b in say}
    d={i:round(max(len(a)/SR+.05,MIN.get(i,0)),2) for i,a in A.items()}
    open(dub.P+'durations.js','w').write('// seconds per beat id, written by ../voice/eleven.py from the real voice takes\nwindow.DURATIONS='+json.dumps(d)+';\n')
    z=dub.beats();o=np.zeros(int((z['t']+1)*SR))
    for b in z['b']:
        if b['id'] in A:a=A[b['id']];i=int(b['start']*SR);o[i:i+len(a)]+=a
    dub.save(W+'voice.wav',o);print('voice.wav %.1fs, %d lines'%(z['t'],len(A)))
main()
