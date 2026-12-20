const fs=require('fs'),list=require('./dados.json'),[eve,rag,sd]=require('./quiz.json')
const root=process.env.CURSO || '../edicao2';
let concat='ffconcat version 1.0\n',meta=';FFMETADATA1\ntitle=Vila dos agentes\n',t=0
for(let e of list){
const file=String(e.n).padStart(2,'0'),f=e.frames.reduce((a,b)=>a+b);
concat+="file '"+root+"/filmes/"+file+".mp4'\nduration "+(f/24).toFixed(8)+"\n"
meta+='[CHAPTER]\nTIMEBASE=1/24\nSTART='+t+'\nEND='+(t+f)+'\ntitle='+file+' • '+e.title+'\n'
t+=f
}
fs.writeFileSync('filmes.txt',concat)
fs.writeFileSync('capitulos.txt',meta)
fs.writeFileSync(root+'/aulas.js','const aulas='+JSON.stringify(list)+',perguntas='+JSON.stringify([sd,eve,rag])+';')
for(let name of ['baloo-2','nunito']){
fs.copyFileSync('node_modules/@fontsource/'+name+'/files/'+name+'-latin-800-normal.woff2',root+'/'+name+'.woff2')
fs.copyFileSync('node_modules/@fontsource/'+name+'/LICENSE',root+'/LICENCA-'+name+'.txt')
}
console.log(t,t/24)
