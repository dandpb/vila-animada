"""Montagem offline. Execute a partir de estudio após renderizar os curtas."""
from pathlib import Path
import json, os, subprocess, wave
dest = Path(os.getenv("CURSO","../edicao2"))
subprocess.run(["node","colecao.cjs"],check=True)
dur=0
with wave.open("mix-completo.wav","wb") as out:
    out.setparams((1,2,24000,0,"NONE",""))
    for a in json.loads(Path('dados.json').read_text(encoding='utf8')):
        clip=dest/"filmes"/f"{a['n']:02}.mp4"
        nframes=sum(a["frames"])
        meta=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_entries","stream=nb_frames,codec_name,duration","-of","json",str(clip)]))['streams']
        assert int(meta[0]["nb_frames"])==nframes and meta[1]["codec_name"]=="aac", clip
        with wave.open(f"audio/voz{a['n']}.wav","rb") as src:
            assert src.getnframes()==nframes*1000
            out.writeframes(src.readframes(src.getnframes()))
        dur+=nframes
film=str(dest/'Vila-dos-agentes.mp4')
subprocess.run(["ffmpeg","-y","-v","error","-f","concat","-safe","0","-i","filmes.txt","-i","mix-completo.wav","-i","capitulos.txt","-map","0:v","-map","1:a","-map_metadata","2","-map_chapters","2","-c:v","copy","-c:a","aac","-ar","48000","-b:a","112k","-movflags","+faststart",film],check=True)
with open("qc-v2.log","w") as f:
    subprocess.run(["ffmpeg","-hide_banner","-nostats","-i",film,"-vf","blackdetect=d=0.08:pix_th=0.08,freezedetect=n=0.0005:d=0.6","-af","silencedetect=noise=-48dB:d=2.0,volumedetect","-f","null","-"],stderr=f,check=True)
print("Quadros",dur)
