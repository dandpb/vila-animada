const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
const url=require('url').pathToFileURL(require('path').resolve(process.env.CURSO||'../edicao2','index.html')).href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
 const p=await browser.newPage({viewport:{width:1440,height:935},offline:true}),errs=[]
 p.on('pageerror',e=>errs.push(String(e)));p.setDefaultTimeout(7500)
 await p.goto(url);await p.waitForFunction(()=>v.readyState>=1);await p.evaluate(()=>{v.muted=true})
 await p.screenshot({path:'inicio2.jpg'})
 assert.equal(await p.locator('#lista button').count(),60)
 await p.fill('#busca','WIP')
 await p.click('#lista button');await p.waitForFunction(()=>i===5&&v.currentTime>.05)
 await p.click('#passos button:nth-child(2)');await p.waitForFunction(()=>v.currentTime>marcas[1]&&v.currentTime<marcas[2])
 await p.evaluate(()=>v.currentTime=v.duration-.15);await p.waitForFunction(()=>v.ended)
 assert.equal(await p.evaluate(()=>i),5)
 await p.click('#proxima');await p.waitForFunction(()=>i===6&&v.currentTime>.06);assert.equal(await p.inputValue('#busca'),'')
 await p.evaluate(()=>v.currentTime=v.duration-.12);await p.waitForFunction(()=>i===7&&v.currentTime>.06)
 console.log('Busca, navegação, seleção de cena e avanço no módulo OK')
 for(const j of [19,43,59]){
   if(j==43)await p.setViewportSize({width:390,height:844})
   await p.evaluate(j=>abrir(j,true),j);await p.waitForFunction(()=>v.currentTime>.04)
   await p.evaluate(()=>v.currentTime=v.duration-.15);await p.waitForSelector('#fim[open]')
   assert.equal(await p.evaluate(()=>i),j)
   await p.screenshot({path:'fim'+j+'.jpg'})
   await p.click('#revisar')
   for(let q=0;q<5;q++){
    const key=await p.evaluate(()=>perguntas[mod(i)][quest].correct)
    assert.equal(await p.evaluate(()=>$('numero').textContent===nomes[mod(i)]+' · '+(quest+1)+' de 5'),true)
    await p.locator('#respostas button').nth(key).click()
    assert.match(await p.innerText('#explica'),/^Acertou! /)
    assert.equal(await p.evaluate(()=>pontos),q+1)
    await p.click('#avanca')
   }
   await p.waitForSelector('#fim[open]');await p.click('#continuar')
   await p.waitForFunction(j=>i===(j+1)%60,j)
   console.log('Fim '+(j+1)+': questionário, 5 acertos e continuação OK')
 }
 await p.goto(url+'#34');await p.reload();await p.waitForFunction(()=>i===33&&v.readyState>=1)
 await p.screenshot({path:'movel2.jpg'})
 await p.click('#experimento');await p.click('#cenario button:nth-child(4)');await p.screenshot({path:'pratica2.jpg'})
 await p.keyboard.press('Escape')
 await p.click('#quiz')
 await p.locator('#respostas button').nth(await p.evaluate(()=>(perguntas[1][0].correct+1)%3)).click()
 assert.match(await p.innerText('#explica'),/^Confira/)
 await p.keyboard.press('Escape')
 const report=await p.evaluate(async()=>{
 let count=0,max=0
 for(let j=0;j<60;j++){
   abrir(j,false)
   await new Promise((ok,fail)=>{v.onloadedmetadata=ok;v.onerror=()=>fail('Vídeo '+j)})
   if(Math.abs(v.duration-aulas[j].frames.reduce((a,b)=>a+b)/24)>.08||v.videoWidth!==1280||v.videoHeight!==720)throw Error('Duração ou resolução '+j)
   if($('passos').children.length!==3||$('texto').children.length!==3||document.body.scrollWidth>innerWidth)throw Error('layout '+j)
   $('experimento').click()
   const rows=cenarios[j],d=$('pratica')
   if(rows.length<3||rows[0]!==$('desafio').textContent)throw Error('experimento '+j)
   for(const btn of $('cenario').children){
    btn.click()
    const r=$('resultado')
    if(!r.innerText.trim()||r.innerText.includes('undefined')||!r.innerText.includes(btn.textContent))throw Error('saída '+j)
    max=Math.max(max,d.scrollWidth-d.clientWidth);count++
   }
   d.close()
 }
 return {exemplos:count,excessoHorizontal:max}
 })
 assert.equal(report.excessoHorizontal,0);assert.equal(report.exemplos,142);assert.deepEqual(errs,[])
 console.log('60 vídeos, 15 perguntas, 142 alternativas, desktop e 390 px, offline OK',report)
 }finally{await browser.close()}
})()
