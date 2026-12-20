from pathlib import Path
import hashlib,json,os,subprocess,zipfile
root=Path(os.getenv('CURSO','../edicao2')).resolve()
def digest(f):
    with f as stream:
        return hashlib.file_digest(stream,'sha256').hexdigest()
with zipfile.ZipFile(root/'Vila-dos-agentes-offline.zip') as z:
    assert len(z.namelist())==129
    for name in z.namelist():
        assert name.startswith('Vila-dos-agentes/')
        path=root/name.split('/',1)[1]
        assert path.resolve().is_relative_to(root)
        assert digest(z.open(name))==digest(path.open('rb')),name
print('129 arquivos coincidem com o ZIP')
def packets(path):
    # Compare os pixels decodificados. A remuxagem pode inserir parâmetros H.264 nos quadros-chave.
    text=subprocess.check_output(['ffmpeg','-v','error','-threads','3','-i',str(path),'-map','0:v:0','-fps_mode','passthrough','-f','framehash','-hash','adler32','-']).splitlines()
    return [row.rsplit(b',',1)[-1].strip() for row in text if not row.startswith(b'#')]
movie=packets(root/'Vila-dos-agentes.mp4')
offset=0
for e in json.loads(Path('dados.json').read_text(encoding='utf8')):
    data=packets(root/'filmes'/f"{e['n']:02d}.mp4")
    assert len(data)==sum(e['frames'])
    assert movie[offset:offset+len(data)]==data,e['n']
    offset+=len(data)
assert offset==len(movie)
print('Vídeo de todos os 60 capítulos idêntico aos curtas.',offset,'quadros.')
