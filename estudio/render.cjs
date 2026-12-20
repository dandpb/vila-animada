const fs=require('fs'),{spawn}=require('child_process'),{once}=require('events'),list=require('./dados.json'),{frame}=require('./arte.cjs');
async function make(e){
const name=(process.env.DEST || '../edicao2/filmes/')+String(e.n).padStart(2,'0')+'.mp4'
if (process.env.DEMO){
for(let b=0;b<3;b++){let t=e.frames[b]/24;fs.writeFileSync('prev'+e.n+'-'+b+'.jpg',frame(e,b,t*.78,t).toBuffer('image/jpeg',92))}
return}
const proc=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1280x720','-r','24','-i','-','-i','audio/voz'+e.n+'.wav','-c:v','libx264','-threads','3','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','112k','-ar','48000','-movflags','+faststart',name],{stdio:['pipe','ignore','inherit'],windowsHide:true})
const done=once(proc,'exit')
for(let b=0;b<3;b++)for(let f=0;f<e.frames[b];f++){
let cv=frame(e,b,f/24,e.frames[b]/24)
if(!b&&f==Math.floor(e.frames[0]*.89))fs.writeFileSync(name.replace('mp4','jpg'),cv.toBuffer('image/jpeg',89))
if(!proc.stdin.write(cv.data()))await once(proc.stdin,'drain')
}
proc.stdin.end()
if((await done)[0])throw Error(name)
console.log(e.n,new Date().toISOString())
}
(async()=>{for(let i=+process.argv[2];i<=+process.argv[3];i+=+(process.argv[4]||1))await make(list[i-1])})()

