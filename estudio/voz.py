import asyncio,edge_tts,pathlib,re,subprocess,sys,os
from pathlib import Path
regras={'SDLC':'ésse dê éle cê','CSV':'cê ésse vê','AC-1':'a cê um','AC-2':'a cê dois','CLI':'cê éle i','CI':'cê i','Eve':'Ívi','OpenRAG':'Ôupen rég','RAG':'rég','MCP':'ême cê pê','ID':'i dê','API':'a pê i','SDK':'ésse dê cá','ACL':'a cê éle','WIP':'uíp','PR':'pê érre','OpenAPI':'ôupen a pê i','DEMO-42':'dêmo quarenta e dois','Foreman':'Fórman','brain':'brêin','eval':'ivál','run':'rân','hook':'rúqui','harness':'rárness','skill':'esquíl','chunks':'tchânks','chunk':'tchânk','embedding':'embédin','embeddings':'embédins','stream':'estrím','workflow':'uôrk flou','deploy':'diplói','build':'bíld','sandbox':'sénd bóks','Langflow':'léng flou','OpenSearch':'ôupen sêrch','OCR':'ó cê érre','Docling':'dóclin','logs':'lógues','login':'lóguin','bug':'bâg','gate':'guêit','worktree':'uârk trí','pull request':'púl ricuést','rollback':'rôul bék','checkpoint':'tchéque point','chat':'tchét','commit':'comít'}
def fala(s):
    return re.sub(r'\b('+'|'.join(regras)+r')\b',lambda m:regras[m[0]],s)
async def job(i, frase):
    arq=Path('audio')/('%03d.mp3'%i)
    if arq.exists() and arq.stat().st_size>2000:return
    async with lim:
        for n in range(5):
            try:
                await asyncio.wait_for(edge_tts.Communicate(fala(frase),'pt-BR-AntonioNeural',rate='+4%').save(str(arq)+'.tmp'),35)
                os.replace(str(arq)+'.tmp',arq)
                print(i,flush=True)
                await asyncio.sleep(.35)
                return
            except Exception as e:
                print(i,str(e)[:100],flush=True)
                await asyncio.sleep(3+n*3)
async def main():
    global lim
    lim=asyncio.Semaphore(3)
    txt=[]
    for p in sorted(Path('.').glob('parte*.txt')):
        for line in p.read_text(encoding='utf8').splitlines():
            if not line.strip():continue
            campos=line.split('|')
            assert len(campos)==6,line
            for beat in campos[3:]:
                assert len(beat.split('~'))==4,beat
                txt.append(beat.split('~')[-1])
    await asyncio.gather(*(job(i,s) for i,s in enumerate(txt)))
asyncio.run(main())
