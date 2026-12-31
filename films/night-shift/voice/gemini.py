"""Gemini TTS. Reads the key from GEMINI_API_KEY and hands it to curl on stdin, never on the command line."""
import base64,json,os,re,subprocess as sp,tempfile,time
URL='https://generativelanguage.googleapis.com/v1beta/interactions'
def post(body):
    key=os.environ.get('GEMINI_API_KEY')
    if not key:raise SystemExit('GEMINI_API_KEY is not set in this session')
    f=tempfile.NamedTemporaryFile('w',suffix='.json');json.dump(body,f);f.flush()
    for n in range(6):
        r=sp.run(['curl','-sS','-K','-','-m','170','-w','\n%{http_code}',URL,'-H','content-type: application/json','-d','@'+f.name],input='header = "x-goog-api-key: %s"\n'%key,capture_output=True,text=True)
        b,_,h=r.stdout.rpartition('\n')
        # The free tier allows 3 requests a minute; the 429 says how long to wait. Longer waits (daily quota) fail at once.
        m=re.search(r'retry in ([\d.]+)s',b) if h=='429' else None
        if not m or float(m[1])>90 or n==5:break
        time.sleep(float(m[1])+1)
    if h!='200':raise RuntimeError(f'HTTP {h}: {b[:500]} {r.stderr[:200]}')
    return [x for s in json.loads(b)['steps'] for x in s.get('content',[])]
def say(items,voice,out,model='gemini-3.8-flash-tts'):
    """items: [(text, style)] spoken in order by one voice, or [(text, style, speaker)] with voice={speaker: voice} for two.
    Writes a WAV. One call = one request of the free quota."""
    c=[]
    for t,s,*w in items:
        m=dict(type='speech_metadata',**({'style':s} if s else {}),**({'speaker':w[0]} if w else {}))
        c.append(dict(type='text',text=t,**({'annotations':[m]} if len(m)>1 else {})))
    sc={'speakers':[dict(speaker=k,voice=v) for k,v in voice.items()]} if isinstance(voice,dict) else [{'voice':voice}]
    a=[x for x in post({'model':model,'input':[{'type':'user_input','content':c}],'response_format':{'type':'audio'},'generation_config':{'speech_config':sc}}) if x.get('type')=='audio']
    if not a:raise RuntimeError('no audio in the reply')
    open(out,'wb').write(base64.b64decode(a[-1]['data']))
def words(audio,mime):
    """[(word, start, end)] heard in an audio file. Uses the transcription model, which has its own quota."""
    r=post({'model':'gemini-transcribe-1','input':[{'type':'audio','data':base64.b64encode(open(audio,'rb').read()).decode(),'mime_type':mime}],
        'generation_config':{'transcription_config':{'language_codes':['th-TH'],'mode':{'type':'verbatim','timestamp_granularities':['word']}}}})
    return [(w['text'],float(w['start_offset'][:-1]),float(w['end_offset'][:-1])) for x in r for w in x.get('annotations',[]) if 'start_offset' in w]
