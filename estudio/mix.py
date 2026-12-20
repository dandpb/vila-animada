import sys,os,math,json,wave
sys.path.insert(0,'deps')
import miniaudio as ma,numpy as np
from pathlib import Path
R=24000
all=[]
for f in sorted(Path('.').glob('parte*.txt')):
    for row in f.read_text(encoding='utf8').splitlines():
        if not row.strip():continue
        title,joke,focus,*beats=row.split('|')
        beats=[b.split('~') for b in beats]
        n=len(all)+1
        frames=[]
        parts=[]
        for j,(k,a,d,s) in enumerate(beats):
            audio=ma.decode_file(f'audio/{(n-1)*3+j:03}.mp3',nchannels=1,sample_rate=R)
            voice=np.asarray(audio.samples).astype(float)/32768
            lead=5500 if j==0 else 2800
            frames.append(math.ceil((lead+len(voice)+(11000 if j==2 else 3400))/1000))
            raw=np.zeros(frames[-1]*1000)
            raw[lead:lead+len(voice)]=voice
            def note(start,freq,amp,length=.26):
                dst=raw[int(start*R):int((start+length)*R)]
                t=np.arange(len(dst))/R
                dst+=amp*(np.sin(2*np.pi*t*freq)+.22*np.sin(4*np.pi*t*freq))*np.minimum(1,120*t)*np.exp(-t*5/length)
            root=[392,440,523,494,330][(n+j)%5]
            note(0,root,.066)
            if j==0:note(.1,root*1.5,.049)
            hit=.56*len(raw)/R
            note(hit,root*.5,.048)
            note(hit+.084,root*(.75 if k in ['fail','jam','broken','lock'] else 1.5),.046)
            if j==2:
                for l,r in enumerate([1,1.25,1.5]):note(len(raw)/R-.57+.11*l,392*r,.056,.38)
            parts.append(raw)
        track=np.concatenate(parts)
        with wave.open(f'audio/voz{n}.wav','wb') as w:
            w.setparams((1,2,R,len(track),'NONE',''))
            w.writeframes((track/max(abs(track).max(),.05)*28500).astype('<i2').tobytes())
        all.append(dict(n=n,title=title,focus=focus,joke=joke,beats=beats,frames=frames))
Path('dados.json').write_text(json.dumps(all,ensure_ascii=False),encoding='utf8')
print(len(all),sum(sum(a['frames']) for a in all)/24)
