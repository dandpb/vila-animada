from pathlib import Path
from zipfile import ZipFile,ZIP_STORED
import json,subprocess
import os
root=Path(os.getenv('CURSO','../edicao2'))
aulas=json.loads(Path('dados.json').read_text(encoding='utf8'))
filme=root/'Vila-dos-agentes.mp4'
probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_chapters','-show_streams','-of','json',str(filme)]))
assert len(probe['chapters'])==len(aulas)==60
t=0
for a,c in zip(aulas,probe['chapters']):
    assert a['title'] in c['tags']['title']
    assert abs(float(c['start_time'])-t/24)<.005
    t+=sum(a['frames'])
assert int(probe['streams'][0]['nb_frames'])==t
assert abs(float(probe['streams'][1]['duration'])-t/24)<.05
assert all(k not in Path('qc-v2.log').read_text(encoding='utf8') for k in ['black_start','freeze_start','silence_start','Error'])
file=root/'Vila-dos-agentes-offline.zip'
with ZipFile(file,'w',compression=ZIP_STORED) as z:
    for p in [*root.glob('*.woff2'),*root.glob('LICENCA*'),root/'index.html',root/'aulas.js',root/'pratica.js',root/'LEIA-ME.md',filme,*sorted((root/'filmes').glob('*.mp4')),*sorted((root/'filmes').glob('*.jpg'))]:
        z.write(p,'Vila-dos-agentes/'+p.relative_to(root).as_posix())
with ZipFile(file) as z:
    assert z.testzip() is None and len(z.namelist())==129
print('OK',t,'frames',len(probe['chapters']),'chapters',file.stat().st_size,'bytes')
