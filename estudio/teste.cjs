const {chromium}=require('playwright-core'),url=require('url').pathToFileURL(require('path').resolve('../index.html')).href,assert=require('node:assert/strict')
;(async()=>{
let b=await chromium.launch({channel:'chrome',headless:true})
try{
let p=await b.newPage({viewport:{width:1440,height:900}}),errs=[]
p.on('pageerror',e=>errs.push(String(e)))
p.setDefaultTimeout(6500)
await p.goto(url);await p.waitForFunction(()=>document.querySelector('video').readyState>=1)
await p.screenshot({path:'desktop.jpg'})
assert.equal(await p.locator('#lista button').count(),60)
await p.fill('input[type=search]','embeddings');await p.click('#lista button:first-of-type');await p.waitForFunction(()=>document.querySelector('video').currentTime>.1)
await p.fill('#busca','');await p.evaluate(()=>abrir(18,true))
await p.waitForFunction(()=>v.currentTime>.05);await p.evaluate(()=>v.currentTime=v.duration-.25)
await p.waitForFunction(()=>i===19&&v.currentTime>.1)
for(let j of [0,21,46]){
await p.evaluate(j=>abrir(j,false),j)
await p.click('#quiz')
for(let l=0;l<5;l++){
await p.locator('#respostas button').nth(l%3).click()
assert.ok((await p.textContent('#explica')).length>35)
await p.click('#avanca')
}
}
await p.setViewportSize({width:390,height:844});await p.goto(url+'#48');await p.reload();await p.waitForFunction(()=>v.readyState>=1);await p.screenshot({path:'mobile.jpg'})
assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
let clips=await p.evaluate(async()=>{
let out=[];for(let j=0;j<60;j++){
abrir(j,false)
await new Promise((ok,fail)=>{v.onloadedmetadata=ok;v.onerror=()=>fail('erro '+j)})
let dif=Math.abs(v.duration-aulas[j].frames.reduce((a,b)=>a+b)/24)
if(dif>.08||v.videoWidth!==1280||v.videoHeight!==720)throw Error(j+' '+dif)
out.push(v.duration)}
return out})
console.log(clips.length,'arquivos, 15 questões, busca, reprodução contínua, celular',errs)
assert.equal(errs.length,0)
}finally{await b.close()}
})()

