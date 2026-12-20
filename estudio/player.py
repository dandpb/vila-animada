from pathlib import Path
page=Path('anterior/index.html').read_text(encoding='utf8')
def change(old,new):
    global page
    assert old in page,old
    page=page.replace(old,new)
change('25 min 13 s','25 min 29 s')
change('</style>',"""
#fim p,#pratica p{margin:14px 0}#fim footer{display:flex;flex-wrap:wrap;gap:14px}
#experimento{background:white}#cenario{display:flex;gap:8px;flex-wrap:wrap}
#cenario button{border:2px solid var(--ink);border-radius:10px;padding:9px 12px}
#cenario button[aria-pressed="true"]{background:var(--accent)}
#resultado{min-height:168px;margin:18px 0 0;border-top:2px dashed #ced4db;padding-top:13px}
#resultado b{display:block;font:26px/1.25 Baloo}
#resultado .dado{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:12px 0}
#resultado .dado span{display:inline-block;padding:7px 10px;background:#ecf2f6;border-radius:9px}
#resultado .dado span:last-child{background:var(--accent)}
#resultado .dado i{font:22px Baloo}
dialog{width:min(590px,94vw);max-height:92dvh;overflow-y:auto}
.dialogx{float:right;font-size:28px;line-height:1}
#controle{flex-wrap:wrap}#controle label{margin-left:auto}#avanca:not([hidden]){display:inline-block}
#passos{display:flex;gap:6px;flex-wrap:wrap;margin-top:14px}
#passos button{font:15px Nunito;border:1px solid #8793a1;border-radius:10px;padding:6px 10px}
#passos button[aria-current=true]{background:var(--ink);color:white}
#texto button{display:block;text-align:left;font:16px/1.45 system-ui;margin:10px 0;padding:12px;background:white;border-radius:10px;border-left:5px solid var(--accent)}
#lista button[aria-current=true]{background:#fff1bc}
@media(max-width:670px){#controle label{margin:8px auto 0 0}#controle{justify-content:flex-start}dialog{padding:19px}#passos button{font-size:14px}#controle .action{font-size:14px}}
</style>""")
change('<hr><div class="row"><button class="action" id="quiz">Revisar módulo</button>', '''<div id="passos" aria-label="Rever uma cena"></div><hr><div id="controle" class="row"><button class="action" id="experimento">Experimentar</button><button class="action" id="quiz">Revisar módulo</button>''')
change('<dialog id="teste">','''<dialog id="fim" aria-labelledby="nomefim"><button class="dialogx" aria-label="Fechar" onclick="this.parentNode.close()">×</button><span class="kicker">Fim do módulo</span><h2 id="nomefim"></h2><p>Relembre o que acabou de assistir com cinco perguntas comentadas.</p><footer><button id="revisar" class="action">Revisar agora</button><button id="continuar" class="action"></button></footer></dialog>
<dialog id="pratica" aria-labelledby="desafio"><button class="dialogx" aria-label="Fechar" onclick="this.parentNode.close()">×</button><span class="kicker" id="nomepratica"></span><h2 id="desafio"></h2><p>Mude a entrada e compare os resultados.</p><div id="cenario"></div><div id="resultado" aria-live="polite"></div></dialog>
<dialog id="teste" aria-labelledby="enunciado">''')
change('<script src="aulas.js"></script>','<script src="aulas.js"></script><script src="pratica.js"></script>')
change('function abrir(j,play){','''let retorno=false,marcas=[]
function rever(k){
  const src=v.src,seg=marcas[k]
  function ir(){if(src===v.src){v.currentTime=seg;v.play().catch(()=>{})}}
  if(v.readyState>0)ir();else v.addEventListener('loadedmetadata',ir,{once:true})
}
function sinal(){Array.from($('passos').children).forEach((el,k)=>el.setAttribute('aria-current',v.currentTime>=marcas[k]&&v.currentTime<(marcas[k+1]??Infinity)))}
v.ontimeupdate=sinal
function abrir(j,play){''')
change("$('texto').replaceChildren(...a.beats.map(b=>{let p=document.createElement('p');p.textContent=b[3];return p}))","""marcas=a.frames.map((_,k)=>a.frames.slice(0,k).reduce((s,f)=>s+f,0)/24)
$('texto').replaceChildren(...a.beats.map((b,k)=>btn(b[3],()=>rever(k))))
$('passos').replaceChildren(...marcas.map((s,k)=>btn('Cena '+(k+1)+' · 0:'+pad(Math.floor(s)),()=>rever(k))))
sinal()
$('quiz').textContent='Revisar '+['SDLC','Eve','OpenRAG'][mod(j)]""")
change("if(m!=-1&&m!=mod(i))m=-1","""if(m!=-1&&m!=mod(i))m=-1
if(!limpo([a.title,a.focus,nomes[mod(i)],...a.beats.map(b=>b[3])].join(' ')).includes(limpo($('busca').value.trim())))$('busca').value=''""")
change("if(i<59&&$('auto').checked)abrir(i+1,true);else lista()}","""lista()
if([19,43,59].includes(i)){fronteira();return}
if($('auto').checked&&!$('busca').value.trim())abrir(i+1,true)}
function fronteira(){
 $('nomefim').textContent=nomes[mod(i)]
 $('continuar').textContent=i==59?'Voltar ao início':'Seguir para '+nomes[mod(i+1)]
 if(!$('fim').open)$('fim').showModal()
}
$('continuar').onclick=()=>{$('fim').close();abrir((i+1)%60,i!==59)}
$('revisar').onclick=()=>{$('fim').close();revisao(true)}
$('experimento').onclick=()=>{v.pause();demonstrar(i);$('pratica').showModal()}""")
change("$('quiz').onclick=()=>{v.pause();quest=pontos=0;pergunta();$('teste').showModal()}","""function revisao(voltar){retorno=voltar;v.pause();quest=pontos=0;pergunta();$('teste').showModal()}
$('quiz').onclick=()=>revisao(false)
$('teste').onclose=()=>{if(retorno){retorno=false;fronteira()}}""")
change("function pergunta(){","function pergunta(){\n$('teste').scrollTop=0")
Path('../edicao2/index.html').write_text(page,encoding='utf8')
