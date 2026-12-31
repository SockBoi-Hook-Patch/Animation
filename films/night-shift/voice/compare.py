"""Numbered comparison clip: python3 compare.py <workdir> <out.mp4> [--only 1,2] [--dry]
One request per candidate. Takes already in <workdir> are reused, so a rerun only fetches what is missing.
--dry uses a tone in place of speech, to check the slates without a key."""
import json,os,subprocess as sp,sys
from concurrent.futures import ThreadPoolExecutor as Pool
import gemini
HERE=os.path.dirname(os.path.abspath(__file__));F=os.path.join(HERE,'../part1/fonts/')
W,OUT=map(os.path.abspath,sys.argv[1:3]);DRY='--dry' in sys.argv;os.makedirs(W,exist_ok=True)
only=set(map(int,sys.argv[sys.argv.index('--only')+1].split(','))) if '--only' in sys.argv else None
# role: (name, colour, [(line, style)])
R={
 'mek':('เมฆ','#29e08d',[('ผมขอเล่าตั้งแต่ต้นนะครับ เพราะพอพี่ฟังจบ พี่ต้องตัดสินใจเองว่าจะเปิดประตูห้องเย็นหรือเปล่า','A tired young Thai night-shift clerk, deadpan and dry, speaking low into a voice recorder'),('ปิดไม่ได้ครับ! ร้านเราเปิดยี่สิบสี่ชั่วโมง!','Shouting in panic, yet still reciting shop policy')]),
 'yi':('หยี','#ff9ec4',[('เมฆ ขอยืนข้างตู้แช่แป๊บนึงนะ คืนนี้มันร้อน','A warm, friendly young Thai woman, casual, hiding that she feels unwell'),('มันมาตามเสียง เมฆ ปิดเสียงประตูได้ไหม','Whispering urgently, frightened')]),
 'tawan':('ตะวัน','#ff9a3d',[('พี่ มีพลาสเตอร์ไหม เอาแบบถูกสุด บริษัทเขาไม่เบิกให้','An irritated young Thai delivery rider, blunt street speech, fed up'),('พี่! มันจะกินหัวพี่อยู่แล้ว!','Yelling in alarm')]),
 'keng':('เก่ง','#7db8ff',[('น้องครับ น้องมีประกันชีวิตหรือยัง','A sweaty, over-polite Thai insurance salesman, nervous smile in the voice'),('ไม่เมาหรอก นั่นหน้าคนทำงานออฟฟิศปกติ','Flat, world-weary certainty')]),
 'mark':('มาร์ค','#c79bff',[('ทุกคนครับ ตอนนี้ผมมาหายาลดไข้ กดหัวใจให้กำลังใจผมด้วยนะครับ','A teenage Thai livestreamer, feverish but forcing bright streamer energy'),('อันนี้ไม่ใช่คอนเทนต์นะครับ! อันนี้ของจริง!','Screaming to his live viewers')]),
 'thep':('เทพ','#ffe14d',[('กาแฟดำ ไม่ใส่น้ำตาล สมัยพี่เป็นทหาร พี่กินแบบนี้ทุกวัน','A boastful older Thai security guard, gruff, slow and proud'),('ปิดประตู! ปิดประตูเร็ว!','Barking orders, voice cracking with fear')]),
}
C=[('mek','Zubenelgenubi'),('mek','Iapetus'),('mek','Enceladus'),('yi','Sulafat'),('yi','Aoede'),('tawan','Fenrir'),('tawan','Orus'),('keng','Achird'),('keng','Umbriel'),('mark','Puck'),('mark','Sadachbia'),('thep','Algenib'),('thep','th-th-storyteller-1')]
S=[]
for i,(r,v) in enumerate(C,1):
    if only and i not in only:continue
    n,c,l=R[r];S.append(dict(no=i,voice=v,role=n,color=c,lines=[t for t,_ in l],items=l,o=f'{W}/{i:02d}_{r}_{v}'))
def take(s):
    w=s['o']+('.dry' if DRY else '')+'.wav';s['wav']=w
    if os.path.exists(w):return
    try:
        if DRY:sp.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','sine=300:d=2',w],check=True)
        else:gemini.say(s['items'],s['voice'],w)
    except RuntimeError as e:print(s['no'],s['voice'],'FAILED',e)
with Pool(2) as p:list(p.map(take,S))
S=[s for s in S if os.path.exists(s['wav'])]
if not S:raise SystemExit('no takes')
font=lambda n:'file://'+os.path.abspath(F+n)
html=f'''<meta charset=utf8><style>@font-face{{font-family:K;src:url({font('kanit-thai-700-normal.woff2')});unicode-range:U+0E00-0E7F}}@font-face{{font-family:L;src:url({font('kanit-latin-700-normal.woff2')})}}
body{{margin:0;background:#10152b;color:#fff;font-family:K,L;display:flex;align-items:center;gap:50px;height:720px;padding:0 70px;box-sizing:border-box}}#n{{font-size:280px;color:#ffe14d;line-height:1;min-width:330px;text-align:center}}#r{{font-size:76px;line-height:1.3}}#v{{font-size:30px;color:#8e9ac0}}#t{{font-size:34px;margin-top:28px;color:#dfe5f5;line-height:1.5}}#t p{{margin:0 0 16px}}</style><div id=n></div><div><div id=r></div><div id=v></div><div id=t></div></div>'''
open(W+'/c.html','w').write(html);json.dump(S,open(W+'/s.json','w'))
open(W+'/c.cjs','w').write('''const {chromium}=require('playwright');const S=require('./s.json');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file://'+__dirname+'/c.html');for(const s of S){await p.evaluate(async s=>{n.textContent=s.no;r.textContent=s.role;r.style.color=s.color;v.textContent=s.voice;t.replaceChildren(...s.lines.map(x=>Object.assign(document.createElement('p'),{textContent:x})));await document.fonts.ready},s);await p.screenshot({path:s.o+'.png'})}await b.close()})()''')
sp.run(['node',W+'/c.cjs'],check=True)
def enc(s):
    d=float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',s['wav']]))
    sp.run(['ffmpeg','-v','error','-y','-loop','1','-framerate','10','-i',s['o']+'.png','-i',s['wav'],'-af','loudnorm=I=-16:TP=-1.5,aresample=48000,adelay=500:all=1,apad','-ac','2','-c:v','libx264','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-t',str(d+1.2),s['o']+'.mp4'],check=True)
with Pool(4) as p:list(p.map(enc,S))
open(W+'/l.txt','w').write('\n'.join(f"file '{s['o']}.mp4'" for s in S))
sp.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',W+'/l.txt','-c','copy',OUT],check=True)
for s in S:print(s['no'],s['role'],s['voice'])
