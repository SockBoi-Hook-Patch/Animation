"""Gemini TTS. Reads the key from GEMINI_API_KEY and hands it to curl on stdin, never on the command line."""
import base64,json,os,subprocess as sp
URL='https://generativelanguage.googleapis.com/v1beta/interactions'
def say(items,voice,out,model='gemini-3.8-flash-tts'):
    """items: [(text, style)] spoken in order by one voice; writes a WAV. One call = one request of the free quota."""
    key=os.environ.get('GEMINI_API_KEY')
    if not key:raise SystemExit('GEMINI_API_KEY is not set in this session')
    c=[dict(type='text',text=t,**({'annotations':[{'type':'speech_metadata','style':s}]} if s else {})) for t,s in items]
    body={'model':model,'input':[{'type':'user_input','content':c}],'response_format':{'type':'audio'},'generation_config':{'speech_config':[{'voice':voice}]}}
    r=sp.run(['curl','-sS','-K','-','-m','170','-w','\n%{http_code}',URL,'-H','content-type: application/json','-d',json.dumps(body)],input='header = "x-goog-api-key: %s"\n'%key,capture_output=True,text=True)
    b,_,h=r.stdout.rpartition('\n')
    if h!='200':raise RuntimeError(f'HTTP {h}: {b[:500]} {r.stderr[:200]}')
    a=[x for s in json.loads(b)['steps'] for x in s.get('content',[]) if x.get('type')=='audio']
    if not a:raise RuntimeError('no audio in the reply: '+b[:300])
    open(out,'wb').write(base64.b64decode(a[-1]['data']))
