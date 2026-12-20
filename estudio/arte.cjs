const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
for (let [f,w,n] of [['baloo-2',800,'Baloo'],['nunito',800,'Nunito']])GlobalFonts.registerFromPath('node_modules/@fontsource/'+f+'/files/'+f+'-latin-'+w+'-normal.woff',n);
const W=1280,H=720,ink='#192846',white='#fff9e6',red='#ff6351',gold='#ffbc26',green='#42dfa3',blue='#4bcfff',violet='#9987ff',PI=Math.PI,{sin,cos}=Math,cl=x=>Math.max(0,Math.min(x,1)),ease=x=>cl(x)**2*(3-2*cl(x)),pop=x=>1+2.3*(cl(x)-1)**3+1.3*(cl(x)-1)**2;
let c,canvas=createCanvas(W,H),bg,part,ss,tm,partNames=['SDLC','EVE  /  FOREMAN','OPENRAG'],acc;
function paint(f,s,w){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function rect(x,y,w,h,r,f,s,l=4){c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,s,l)}
function oval(x,y,w,h,f,s,l=4){c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);paint(f,s,l)}
function path(a,f,s,l=4){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);if(f)c.closePath();paint(f,s,l)}
function line(a,s=ink,w=5){path(a,null,s,w)}
function place(x,y,z,r,draw){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);draw();c.restore()}
function txt(s,x,y,size,color=ink,max=1250,font='Baloo',align='center'){
c.font=size+'px '+font;c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y,max)}
function label(s,x,y,color=white,w=247,z=30){rect(x-w/2,y-23,w,49,13,ink);rect(x-w/2,y-27,w,48,13,color,ink,4);txt(s,x,y,z,ink,w-18)}
function star(x,y,z,col=gold,r=0){place(x,y,z,r,()=>path([0,-22,6,-6,20,0,6,6,0,22,-6,6,-20,0,-6,-6],col,ink,2.5))}
function cloud(x,y,z){place(x,y,z,0,()=>{for(let [a,b,r] of [[-57,7,29],[-19,-10,44],[23,0,36],[64,12,23]])oval(a,b,r,r,'#fffdf4');rect(-66,8,134,28,14,'#fffdf4')})}
function house(x,y,z,k){
place(x,y,z,0,()=>{
const roof=[red,'#387ca5','#bd76a6',gold][k%4];
rect(32,-132,23,75,1,'#bc7565',ink,3);rect(27,-136,32,10,1,'#ffcc96',ink,3)
rect(-70,-75,142,115,0,'#ffe9b5',ink,4);rect(28,-75,44,115,0,'#dea583',ink,3);
path([-82,-60,-22,-125,42,-60],white,ink,4);path([-22,-125,29,-125,85,-60,42,-60],roof,ink,4);line([-83,-60,-22,-125,42,-60],ink,15);line([-83,-60,-22,-125,42,-60],roof,8)
for(let a of [-47,2,49]){rect(a-10,-44,21,31,4,'#488bb0',ink,3);line([a-9,-34,a+10,-34],white,2)}
oval(-21,-81,13,13,blue,ink,3);rect(-31,-7,24,44,8,'#99594e',ink,3)})}
function village(i){
bg=createCanvas(W,H);c=bg.getContext('2d');c.lineJoin=c.lineCap='round'
let g=c.createLinearGradient(0,0,0,540);g.addColorStop(0,['#62cbff','#ada5ff','#5cdaca'][i]);g.addColorStop(.80,['#f8f4cd','#ffdfba','#fff4c1'][i]);rect(0,0,W,H,0,g)
oval(1094,145,105,105,'#fffad351');oval(1094,145,76,76,'#fff6ac')
for(let l=0;l<3;l++){for(let j=-1;j<13;j++){
let x=j*120+56*l,y=345+l*55+62*sin(j*16+l*3);rect(x,y,160,300,53,['#93c6d6','#63b5b0','#489b91'][l]);rect(x+34,y+23,9,39,6,'#ddffff44')}}
for(let j=0;j<13;j++)house(j*118-58,462+sin(j*61)*32,.6+.34*cos(j*7),j+i);
for(let j=0;j<44;j++){let x=j*31,h=26+23*sin(j*11);oval(x,507,45,h+23,'#398476',ink,3);oval(x-6,495,36,h+14,'#78c967')}
rect(0,509,W,200,0,'#ffcf8d',ink,5)
for(let x=-100;x<1500;x+=110)line([x,510,x+(x-640)*.55,650],'#e1a475',3)
line([0,555,W,555],'#e1a475',3)
}
function bot(x,y,z,t,mood,look=1,hue=gold,action=0){
oval(x,y+3,103*z,15*z,'#47295440')
let bob=sin(t*4)*3
place(x,y,z,0,()=>{
for(let d of [-1,1]){rect(35*d-16,-60,32,42,7,'#526e86',ink,6);rect(d*39-27,-27,54,27,10,hue,ink,6)}
place(0,bob,1,sin(t*2.6)*.025,()=>{
for(let d of [-1,1]){
let hand=d==look?35*action+12*sin(t*4):4*cos(t*4);
line([d*48,-101,d*82,-77-hand/2,d*97,-65-hand*1.9],ink,26);line([d*48,-101,d*82,-77-hand/2,d*97,-65-hand*1.9],'#88b4bc',14)
oval(d*96,-66-hand*1.9,20,21,hue,ink,6)}
rect(-60,-139,120,101,25,'#db7940',ink,6);rect(-60,-139,120,88,25,hue,ink,6);rect(-34,-90,67,24,8,ink);rect(-25,-84,30,10,4,green);oval(19,-79,5,5,red)
place(0,-184,1,.053*sin(t*2.5)-look*.055,()=>{
line([-5,-52,-14,-104],ink,7);oval(-14,-104,14,14,red,ink,5);oval(-17,-109,5,5,white)
rect(-112,-18,224,56,17,'#e27842',ink,7)
rect(-91,-66,182,136,39,'#e09461',ink,7);rect(-91,-66,182,123,39,white,ink,6)
rect(-78+look*6,-39,156,84,31,ink)
for(let d of [-1,1]){
const ex=look*12+d*38
if(mood=='joy')line([ex-11,2,ex,-10,ex+11,2],green,7)
else oval(ex,-3,9,t%3.24<.12?2:18,blue)
oval(ex+d*13,22,11,4,'#f7907c')}
if(mood=='oops')oval(look*12,19,8,9,red)
else line([look*12-10,15,look*12,21,look*12+10,15],white,4)
path([-91,-30,-83,-56,-56,-78,45,-78,78,-65,93,-37,look*107,-31,look*98,-20,-90,-20],hue,ink,6)
line([-55,-63,-28,-63],white,7);rect(-17,-70,42,45,10,white,ink,5);path([7,-66,-7,-45,4,-45,0,-31,17,-52,7,-52],ink)
})})})}
function bug(x,y,z,t){place(x,y,z,.1*sin(t*4),()=>{
for(let d of [-1,1]){for(let j=0;j<3;j++)line([d*32,j*11-6,d*56,j*13-14+sin(j+t*7)*6],ink,6);line([d*15,-20,d*27,-50],ink,4);oval(d*27,-50,6,6,red,ink,3)}
oval(0,0,45,37,red,ink,6);line([0,-35,0,35],ink,3)
for(let d of [-1,1]){oval(d*17,-9,15,18,white,ink,3);oval(d*17-4,-7,5,9,ink)}
rect(-13,15,26,8,4,ink);rect(-7,15,8,7,1,white)})}
function page(x,y,z,r,color=white,mode='doc',word=''){
place(x,y,z,r,()=>{
rect(-69,-80,144,175,11,ink);rect(-72,-88,144,175,10,color,ink,5);path([37,-87,71,-53,37,-53],gold,ink,4)
if(mode=='empty'){txt('?',0,12,88,'#a2abb4');return}
if(mode=='csv'){rect(-63,-38,126,34,4,green);txt('data,equipe,acao',0,-19,15,ink,119,'Nunito');for(let j=0;j<3;j++)line([-61,j*22+17,60,j*22+17],'#adbfbd',2);if(word=='2 registros'){txt('12/05, A, ler',0,9,15);txt('15/05, B, ver',0,32,15)}return}
if(mode=='code'){txt('</>',0,9,61,ink);return}
if(word){txt(word,0,1,38,ink,125);return}
rect(-53,-62,55,12,4,red);for(let j=0;j<5;j++)rect(-53,-30+j*21,105-j%3*14,7,3,'#627b91')
})}
function tick(x,y,z,bad=false){place(x,y,z,0,()=>{oval(0,0,45,45,bad?red:green,ink,6);if(bad){line([-15,-15,15,15],ink,10);line([15,-15,-15,15],ink,10)}else line([-22,-1,-6,16,24,-18],ink,10)})}
function arrow(x,y,x2,y2,p,col=ink){
let dx=x2-x,dy=y2-y,a=Math.atan2(dy,dx),l=Math.hypot(dx,dy)*cl(p)
if(l<8)return;place(x,y,1,a,()=>{line([0,0,l-7,0],col,8);path([l+5,0,l-18,-15,l-18,15],col)})}
function burst(x,y,z){for(let j=0;j<11;j++){let a=j*2.4;star(x+cos(a)*z*135,y+sin(a)*z*88,(1-z)*1.8,[red,gold,white,green][j%4],a+z)}}
function gear(x,y,z,r){place(x,y,z,r,()=>{for(let j=0;j<8;j++)place(0,0,1,j*PI/4,()=>rect(-9,-49,18,30,4,ink));oval(0,0,38,38,gold,ink,5);oval(0,0,15,15,white,ink,5)})}
function glass(x,y,z){place(x,y,z,0,()=>{line([42,42,87,94],ink,27);line([42,42,87,94],red,13);oval(0,0,56,56,'#8ceaff78',ink,10);line([-35,-13,-27,-26,-14,-33],white,8)})}
function monitor(x,y,z,str){place(x,y,z,0,()=>{rect(-34,39,68,42,6,'#7399ae',ink,5);rect(-69,77,138,13,4,white,ink,5);rect(-105,-74,210,143,15,white,ink,6);rect(-94,-63,188,118,9,ink);txt('>_',-61,-35,28,green);txt(str,0,7,34,white,168)})}
function speech(s,x,y,w,z){place(x,y,z,0,()=>{rect(-w/2,-32,w,67,23,white,ink,5);path([-52,31,-63,56,-24,31],white,ink,5);line([-51,31,-24,31],white,6);txt(s,0,3,28,ink,w-23)})}
function captions(s){
let lines=[''];c.font='30px Nunito'
for(let word of s.split(' ')){let v=(lines.at(-1)+' '+word).trim();if(c.measureText(v).width>1168)lines.push(word);else lines[lines.length-1]=v}
if(lines.length>3)throw Error(s)
c.fillStyle=ink;c.fillRect(0,588,W,132)
lines.forEach((v,i)=>txt(v,640,651+(i-(lines.length-1)/2)*36,30,white,1180,'Nunito'))}
module.exports={frame,canvas};


// Painel de demonstração. O tempo é relativo à fala em curso.
const paper='#fffdf6',light='#d7eef8',yes='#83e9bc',no='#ffac98',wait='#ffe197',lilac='#d6c7ff',dim='#455775'
function frame(ep,b,t,len){
 const i=ep.n<21?0:ep.n<45?1:2;
 if(!bg||part!==i){part=i;village(i)}
 const p=t/len, time=t+ep.frames.slice(0,b).reduce((x,y)=>x+y/24,0)
 acc=[gold,'#bfacff',green][i]
 c=canvas.getContext('2d'); c.lineCap=c.lineJoin='round'; c.drawImage(bg,0,0)
 cloud(63+time*1.6,147,.8);cloud(1178-time*2.2,179,.9)
 const trouble=['fail','jam','broken','lock'].includes(ep.beats[b][0])||ep.beats[b][2]=='0 bytes'
 bot(98,540,.799,time,p<.6?'':trouble?'oops':b===2?'joy':'',1,acc,.49+.44*sin(time*2))
 rect(1118,451,128,104,7,'#c07653',ink,5);line([1130,465,1231,541],ink,15);line([1130,465,1231,541],'#ffa958',7);rect(1109,445,146,21,5,'#ffa958',ink,5)
 bug(1180,397-11*Math.abs(sin(time*2.4))-28*sin(PI*p),1.12,time)
 if(!b){
 const words=ep.joke.split(' '),half=Math.ceil(words.length/2),lines=ep.joke.length>13?[words.slice(0,half).join(' '),words.slice(half).join(' ')]:[ep.joke]
 rect(9,149,178,91,22,paper,ink,4);path([61,239,90,265,96,239],paper,ink,4);line([63,239,93,239],paper,6)
 lines.forEach((s,j)=>txt(s,98,199+29*(j-(lines.length-1)/2),24,ink,157))
 }else star(98,195+sin(time*2)*9,1.38,acc,.15*sin(time))
 place(1182,258,.96+.07*sin(4*time),.1*sin(time),()=>txt(b==2&&!trouble?'!':'?',0,0,68,ink))
 place(640,332,1,0,()=>{
 rect(-434,-208,868,432,30,ink)
 rect(-434,-217,868,432,30,white,ink,6)
 rect(-414,-197,828,392,18,['#fff0c7','#eee6ff','#d9f7ed'][i])
 for(let x of [-410,410])for(let y of [-192,192])oval(x,y,5,5,'#7991aa',ink,2)
 demonstrate(ep.n,b,p,t)
 })
 c.fillStyle=ink;c.fillRect(0,0,W,93)
 rect(23,17,69,60,15,acc);txt(('0'+ep.n).slice(-2),58,52,39)
 txt(ep.title,114,52,47,white,695,'Baloo','left')
 txt(partNames[i],1239,31,20,acc,344,'Nunito','right');txt(ep.focus,1239,64,30,white,401,'Baloo','right')
 captions(ep.beats[b][3])
 for(let j=0;j<3;j++){rect(22+j*414,699,405,7,3,'#465072');if(j<=b)rect(22+j*414,699,405*(j==b?cl(p):1),7,3,acc)}
 return canvas
}
function box(x,y,w,h,color=paper){rect(x-w/2,y-h/2+4,w,h,13,ink);rect(x-w/2,y-h/2,w,h,13,color,ink,3.8)}
function tag(x,y,w,s,color=paper,size=30,h=54){box(x,y,w,h,color);txt(s,x,y+3,size,ink,w-20)}
function chip(x,y,v,hue=gold){oval(x,y,20,20,hue,ink,3);txt(v,x,y+2,25)}
function demonstrate(n,b,p,t){
const step=(start,end)=>ease((p-start)/(end-start)),come=(start,fn)=>{if(p>start)place(0,0,1,0,()=>{c.globalAlpha=step(start,start+.09);c.translate(0,(1-c.globalAlpha)*11);fn()})}
const title=s=>txt(s,0,-146,35,ink,765),result=(s,col=acc,start=.62)=>come(start,()=>tag(0,143,724,s,col,31,61))
const go=(x,y,X,Y,f)=>{if(f>0){let dx=X-x,dy=Y-y;arrow(x,y,X,Y,f,ink);if(f<1)oval(x+dx*f,y+dy*f,12,12,acc,ink,3)}}
const A=step(.07,.34),B=step(.33,.62),C=step(.57,.81)
function flow(heading,parts,out,col=acc){
 title(heading);let w=parts.length===3?222:168,dx=parts.length===3?277:204
 parts.forEach((name,j)=>{
 const x=dx*(j-(parts.length-1)/2),f=j?step(.03+(j-1)*.54/(parts.length-1),.03+j*.54/(parts.length-1)):1
 if(j)go(x-dx+w/2+3,-10,x-w/2-5,-10,f)
 let [m,v]=name.split('/')
 box(x,-11,w,142,f===1?(j==parts.length-1?light:paper):'#eff0ee')
 txt(m,x,-39,28,ink,w-14)
 rect(x-w/2+11,-11,w-22,54,9,f==1?acc:'#dcdfe0')
 txt(f==1?v:'…',x,20,27,ink,w-33)
 if(f==1)chip(x,-83,j+1,acc)
 })
 result(out,col)
}
function ledger(heading,rows,out,col=acc){
 title(heading)
 rows.forEach(([k,v,hue],j)=>{
 let y=(j-(rows.length-1)*.5)*69-11,at=.025+.38*j/(rows.length-1)
 box(0,y,735,55,paper);txt(k,-341,y+3,28,ink,310,'Baloo','left')
 let f=step(at,at+.185);arrow(-17,y,33,y,f)
 if(f>.05){c.save();c.globalAlpha=f;rect(53,y-21,302*f,42,8,hue||light);if(f>.65)txt(v,203,y+3,27,ink,289);c.restore()}
 })
 result(out,col,.66)
}
function split(heading,left,right,out,col=acc){
 title(heading)
 ;[left,right].forEach(([a,u,v,hue],j)=>{
 let x=j?191:-191;box(x,-8,349,202,paper)
 rect(x-163,-98,326,48,8,j?lilac:light);txt(a,x,-72,28,ink,312)
 txt(u,x,-11,30,ink,322)
 let f=step(j?.37:.06,j?.59:.31)
 if(f>0)place(x,46,f,0,()=>tag(0,0,298,v,hue||wait,27,46))
 })
 result(out,col)
}
function call(head,left,right,send,back,out,col=acc){
 title(head)
 for(let j of [-1,1]){
 let x=j*287;box(x,-9,188,184,paper)
 if(j<0)bot(x,7,.32,t,'',1,acc,A)
 else {rect(x-48,-80,96,74,8,ink);for(let k=0;k<3;k++){rect(x-42,-72+21*k,84,15,4,light);oval(x+29,-64+21*k,5,5,B==1?green:gold,ink,1)}}
 txt(j<0?left:right,x,49,28,ink,170)
 }
 txt(send,0,-76,27,ink,348);go(-185,-48,181,-48,A)
 if(p>.32){go(185,17,-181,17,B);come(.37,()=>txt(back,0,55,27,ink,344))}
 result(out,col,.64)
}
function code(head,rows,out,col=acc){
 title(head)
 rect(-364,-109,728,200,18,ink)
 rows.forEach((s,j)=>{
 let a=.035+.455*j/(rows.length-1),y=(j-(rows.length-1)/2)*(rows.length>3?45:58)-6
 txt(j+1,-321,y,24,blue)
 if(p>=a){const u=step(a,a+.143);txt(s.slice(0,Math.ceil(s.length*u)),-274,y,26,n==12?(b==2&&j==0?green:j>b-1?'#aebfd6':white):j==rows.length-1?green:white,611,'Nunito','left')}
 })
 result(out,col,.67)
}
function graph(head,names,values,unit,out,col=acc){
 title(head)
 const mx=Math.max(...values)
 names.forEach((s,j)=>{
 let y=(j-(names.length-1)/2)*72-10,f=step(.04+j*.145,.39+j*.145)
 txt(s,-359,y,28,ink,218,'Baloo','left')
 rect(-121,y-20,354,39,7,paper,ink,3)
 if(f)rect(-117,y-16,346*f*values[j]/mx,31,5,[blue,gold,green][j])
 if(f>.7)txt(values[j]+unit,304,y,27,ink,122)
 });result(out,col,.71)
}
function printCSV(head,count,mode,out){
 title(head)
 box(-262,-9,210,173,'#88dbf7')
 tag(-262,-53,192,count,white,26,54);gear(-262,25,.58,t*2.3)
 go(-141,-10,-70,-10,A)
 const valid=mode!='blank',row=mode=='two'?2:mode=='extra'?1:0
 box(154,-5,420,196,paper)
 if(A<.94)txt('…',154,-9,35)
 else if(!valid){rect(-28,-89,364,157,5,'#f2ece0');txt('0 bytes',154,-12,41);txt('sem cabeçalho',154,34,25)}
 else{
 come(.24,()=>{rect(-38,-90,384,51,6,yes);txt('data,equipe,acao',154,-61,33)})
 if(row)come(.42,()=>{rect(-36,-30,380,46,5,row==1?no:light);txt('12/05,Azul,ler',154,-3,27)})
 if(row==2)come(.53,()=>txt('15/05,Verde,ver',154,49,27))
 if(!row)come(.45,()=>txt('0 linhas de dados',154,30,28,dim))
 }
 result(out,!valid||mode=='extra'?no:yes,.64)
}
function decide(head,source,test,ok,denied,pass,out){
 title(head)
 tag(-274,-12,207,source,paper,26,76)
 go(-167,-12,-113,-12,A)
 path([-110,-12,-2,-102,105,-12,-2,78],wait,ink,4)
 txt(test,-2,-9,26,ink,172)
 for(let j of [0,1]){
 let y=j?49:-75,active=j==Number(!pass)
 let color=active&&B>.75?(n==7?no:j?wait:yes):paper
 line([106,-12,186,y],'#848694',3)
 if(active)go(106,-12,185,y,B)
 tag(286,y,203,j?denied:ok,color,25,59)
 txt(j?'não':'sim',143,y+(j?26:-19),21)
 }
 result(out,n==7?no:pass?yes:wait)
}
function cycle(head,steps,out){
 title(head)
 let coords=[[-232,-72],[232,-72],[232,58],[-232,58]]
 const v=step(.04,.78)*4
 for(let j=0;j<4;j++){
 let [x,y]=coords[j],[X,Y]=coords[(j+1)%4]
 let f=cl(v-j),dx=Math.sign(X-x),dy=Math.sign(Y-y)
 let startX=x+dx*132,startY=y+dy*32,endX=X-dx*132,endY=Y-dy*32
 arrow(startX,startY,endX,endY,1,'#929190');go(startX,startY,endX,endY,f)
 tag(x,y,247,steps[j],v>=j?acc:paper,27)
 }
 gear(0,-8,.62,t*1.5);result(out,light,.66)
}
function speak(head,pairs,out,col=acc){
 title(head)
 pairs.forEach(([who,s],j)=>{
 let y=-8+(j-(pairs.length-1)/2)*69,r=j%2?1:-1
 come(.015+.395*j/(pairs.length-1),()=>{
 let x=40*r;box(x,y,650,54,j%2?light:paper)
 txt(who,x-304,y+3,25,dim,155,'Baloo','left');line([x-132,y-14,x-132,y+14],dim,2)
 txt(s,x+97,y+3,27,ink,408)
 })
 });result(out,col,.65)
}
const cases=(...actions)=>actions[b]()
switch(n){

case 1:return cases(
 ()=>printCSV('O dia sem atividades','0 itens','blank','O importador perdeu os nomes das colunas.'),
 ()=>flow('Da necessidade ao teste',['Planejar/Manter colunas','Construir/Gravar nomes','Testar/Lista vazia'],'A primeira linha agora sobrevive à lista vazia.',yes),
 ()=>cycle('A entrega fecha um ciclo',['Revisar','Publicar','Observar uso','Novo pedido'],'Uma falha de importação volta ao planejamento.'))
case 2:return cases(
 ()=>{title('Uma rodada de trabalho');for(let j=0;j<4;j++){let f=step(.025+j*.12,.25+j*.12);if(f)page(-285+139*j,-10+(1-f)*72,.78*f,.06*sin(t+j),paper,'doc','v'+(j+1))}bot(285,73,.57,t,'oops',-1,gold,A);result('4 versões produzidas para 1 revisora.',wait,.68)},
 ()=>graph('Capacidade por rodada',['Produção','Revisão'],[4,1],' / rodada','A cada rodada, a fila cresce em 4 − 1 = 3.',wait),
 ()=>graph('Tempo do pedido à entrega · exemplo',['Antes','Após dividir'],[8,5],' dias','Compare pedidos parecidos e inclua a espera.'))
case 3:return cases(
 ()=>speak('Um pedido incompleto',[['Pedido','Arrume o CSV!'],['Equipe','Quem usa esse arquivo?'],['Equipe','Onde a importação para?']],'Falta conhecer o problema de quem usa.'),
 ()=>split('Um dia sem atividade',['Relatório usual','data,equipe,acao','Importação OK',yes],['Relatório vazio','Nenhuma coluna','Importação falhou',no],'A planilha precisa dos nomes mesmo sem dados.',wait),
 ()=>code('intent.md · Por que mudar?',['Quem usa     Equipe da retrospectiva','Problema     Sem itens, a importação falha','Objetivo       Importar também nos dias vazios'],'A intenção descreve o resultado para a equipe.'))
case 4:return cases(
 ()=>ledger('Dois cenários de aceite',[['0 itens','só os nomes das colunas'],['2 itens','nomes + 2 registros']],'Regra comum aos dois casos: manter os nomes.'),
 ()=>printCSV('Caso A · lista vazia','0 itens','header','1 cabeçalho + 0 registros = 1 linha.'),
 ()=>printCSV('Caso B · lista preenchida','2 itens','two','1 cabeçalho + 2 registros = 3 linhas.'))
case 5:return cases(
 ()=>printCSV('Reproduzir antes de editar','0 itens','blank','Esperávamos uma linha. Recebemos zero.'),
 ()=>code('plan.md · Ordem de trabalho',['Criar teste com zero itens','Confirmar a falha no código atual','Gravar o cabeçalho antes de ler os itens'],'Agora repita o teste na versão corrigida.'),
 ()=>split('Retestar as duas entradas',['Lista vazia','1 linha esperada','1 linha gerada',yes],['Dois itens','3 linhas esperadas','3 linhas geradas',yes],'A correção preservou o caso que já funcionava.',yes))
case 6:{
 if(b==0){
 title('Quantos pedidos começaram e continuam abertos?')
 const jobs=['A','B','C'],active=jobs.filter((_,j)=>p>=.065+.195*j)
 jobs.forEach((id,j)=>{const f=step(.065+.195*j,.215+.195*j)
 if(f)place(-236+236*j,(1-f)*83-11,f,0,()=>{box(0,0,202,151,paper);txt('Pedido '+id,0,-27,30);tag(0,30,178,['em análise','em execução','em revisão'][j],wait,23,46)})})
 tag(0,141,670,'WIP = '+active.length+'   ·   '+(active.length?active.join(' + '):'nenhum pedido iniciado'),gold,34,64)
 }else if(b==1){
 title('Quatro agentes no pedido B')
 tag(0,-74,243,'Pedido B',gold,34,71)
 for(let j=0;j<4;j++){let x=-288+192*j;go(0,-36,x,8,step(j*.082,.29+j*.082));bot(x,98,.31,t+j,'',1,[green,red,blue,violet][j],A)}
 result('B continua valendo 1. Total da fila = 3.',yes)
 }else{
 title('O pedido C ainda ocupa uma vaga')
 for(let j=0;j<3;j++){let x=-250+250*j;tag(x,-77,213,'Pedido '+'ABC'[j],paper)
 if(j==2)go(x,-44,x,2,A)
 tag(x,47,212,['em análise','em execução','aguarda revisão'][j],j==2?wait:light,25,66)}
 result('Nenhum foi fechado. WIP = 3.',wait)
 }return}
case 7:return cases(
 ()=>split('Duas mudanças de uma linha',['Texto de ajuda','“Salvar” → “Baixar”','Muda a orientação',light],['Permissão','leitura → edição','Muda o acesso',wait],'Conte quem será afetado, além das linhas.'),
 ()=>decide('A regra protege os dados?','Conta comum','Liberada?','Gravar','Recusar',true,'Se a conta ganha escrita indevida, há risco.'),
 ()=>ledger('A conferência acompanha o risco',[['Texto local','reler a ajuda'],['Acesso a dados','testar quem pode entrar'],['Mudança sensível','pedir autorização',wait]],'Registre quem autorizou a nova permissão.'))
case 8:return cases(
 ()=>split('Duas edições na mesma pasta',['Mudança A','Altera o exportador','Salva o arquivo',light],['Mudança B','Parte da cópia antiga','Pode sobrescrever A',no],'Um único arquivo de trabalho pode misturar edições.',wait),
 ()=>{title('Um repositório, duas pastas de trabalho');tag(0,-84,284,'Repositório',gold)
 for(let j of [-1,1]){go(0,-52,j*194,1,A);tag(j*194,47,349,j<0?'A  ·  exportador':'B  ·  documentação',j<0?paper:light,29,76)}result('Cada worktree conserva seus arquivos em separado.')},
 ()=>call('Delegar a revisão','Autor','Subagente','Revisar commit 8','Teste do commit 8','A tarefa e a pasta são escolhas separadas.'))
case 9:return cases(
 ()=>flow('AC-1 · Integração contínua',['Candidato/v3','CI/Testes OK','Recibo/AC-1 · v3'],'O primeiro critério foi atendido.',yes),
 ()=>ledger('E o segundo critério?',[['AC-1 · CI','passou',yes],['AC-2 · CSV vazio','sem recibo',wait]],'Aguardando o teste com zero itens.',wait),
 ()=>printCSV('AC-2 · Conferir a primeira linha','0 itens','header','Ordem correta e nenhum registro abaixo.'))
case 10:return cases(
 ()=>code('Recibo registrado',['candidato = 2','critério = AC-2','resultado = passou'],'Este sucesso pertence à versão 2.',yes),
 ()=>flow('Uma mudança cria outro candidato',['Código/v2','Edição/Nova linha','Código/v3'],'O recibo ainda aponta para v2.',wait),
 ()=>decide('Conferir identidade','Recibo v2','2 = 3?','Aceitar','Retestar',false,'Teste a versão 3 antes de avançar.'))
case 11:return cases(
 ()=>printCSV('Teste A · Entrada feita à mão','Amostra','header','O verificador aceitou o texto digitado.'),
 ()=>printCSV('Teste B · Entrada feita pelo programa','Exportador','blank','A amostra perfeita escondeu o defeito.'),
 ()=>flow('O caminho que exercita o produto',['Executar/Zero itens','Capturar/Arquivo real','Verificar/Ler 1ª linha'],'Guarde a saída junto com a versão do programa.'))
case 12:return cases(
 ()=>split('Teste com registros',['Candidato 5','Há itens','Passou',yes],['Candidato 8','Há itens','Passou',yes],'Falta testar o caso sem itens.',wait),
 ()=>code('Candidato 5 · Cabeçalho dentro do laço',['Para cada item  →  0 repetições','    No primeiro item, escrever os nomes','    Escrever o registro'],'Nenhuma instrução do laço executou. Saída = 0 bytes.',no),
 ()=>code('Candidato 8 · Cabeçalho antes do laço',['Escrever “data,equipe,acao” + quebra de linha','Para cada item  →  0 repetições','    Escrever o registro'],'16 bytes de texto + 1 de quebra = 17 bytes.',yes))
case 13:return cases(
 ()=>printCSV('Amostra A · Deveria estar vazia','0 esperados','extra','Linha de dados inesperada. Código de saída 1.'),
 ()=>printCSV('Amostra B · Após remover o registro','0 esperados','header','Apenas cabeçalho. Código de saída 0.'),
 ()=>ledger('Dois recibos · mesmo candidato e critério',[['v3 · AC-2 · amostra A','1 · falhou',no],['v3 · AC-2 · amostra B','0 · passou',yes]],'Preserve o histórico das duas checagens.'))
case 14:return cases(
 ()=>call('Qual procedimento seguir?','Agente','OpenRAG','Buscar o teste de AC-2','Manual v2 · só cabeçalho','A regra veio do manual vigente.'),
 ()=>call('Esse teste já tem recibo?','Agente','CLI','Consultar candidato 3','AC-2 sem recibo','A fábrica informa a pendência atual.',wait),
 ()=>ledger('Eve reúne duas consultas',[['OpenRAG · como testar','lista sem itens'],['CLI · o que falta','recibo de AC-2',wait]],'Teste a lista vazia e registre a saída para v3.'))
case 15:return cases(
 ()=>call('Consulta concluída','Agente','CLI','Pedir recibo de AC-2','Nenhum recibo','Pendente · falta evidência.',wait),
 ()=>call('Existe um resultado negativo','Agente','CLI','Pedir recibo de AC-2','Recibo com código 1','Falhou · abra a saída do teste.',no),
 ()=>{title('Sem resposta da ferramenta');tag(-240,-12,218,'Agente');tag(240,-12,218,'CLI indisponível',no,25);go(-126,-10,-31,-10,A)
 line([30,-11,118,-11],dim);if(A==1)line([-14,-38,6,-17,-7,1,13,29],red,11)
 result('Inconclusivo · o estado continua desconhecido.',wait)})
case 16:return cases(
 ()=>ledger('Conferência do candidato 3',[['AC-1','recibo válido',yes],['AC-2','pendente',wait]],'Portão fechado por falta de evidência.',wait),
 ()=>ledger('Chegou o segundo recibo',[['AC-1 · versão 3','passou',yes],['AC-2 · versão 3','passou',yes],['Políticas do exemplo','atendidas',yes]],'Os requisitos para revisão foram atendidos.',yes),
 ()=>flow('Até onde vai esta autorização?',['Portão/Aberto','Destino/Revisão','Decisão/Aguardando'],'Publicação ainda sem autorização.',wait))
case 17:return cases(
 ()=>code('Pull request · corrigir o CSV vazio',['Objetivo    Permitir a importação sem itens','Alteração   Mover a escrita do cabeçalho','Risco          Duplicar os nomes quando há itens'],'O risco sugere um segundo caso de teste.'),
 ()=>split('O que mudou no código?',['Antes','Nomes no laço','Depende do 1º item',no],['Depois','Nomes antes do laço','Sempre uma vez',yes],'Confira também as outras exportações.'),
 ()=>flow('Uma revisão reproduzível',['Copiar/Commit 8','Testar/0 e 2 itens','Parecer/Commit 8'],'O revisor identifica exatamente a versão testada.',yes))
case 18:return cases(
 ()=>flow('A mudança dispara o CI',['Commit/Nova versão','Build/Gerar pacote','Testes/Rodar suíte'],'Os testes avaliam o pacote deste commit.'),
 ()=>decide('O teste obrigatório passou?','Saída 1','1 = 0?','Prosseguir','Parar',false,'Corrija a causa antes de gerar outro pacote.'),
 ()=>flow('Entrega autorizada',['Pacote/v8 testada','Permissão/v8 · destino A','Instalar/A recebe v8'],'Verifique a versão que ficou ativa no destino.',yes))
case 19:return cases(
 ()=>{title('Exemplo · falhas de importação por hora')
 const vals=[1,2,1,3,2,6,7];line([-352,78,350,78]);c.setLineDash([8,9]);line([-356,-40,356,-40],red,4);c.setLineDash([]);txt('limite 4',-261,-63,23)
 vals.forEach((val,j)=>{let x=-320+j*91,y=val*29*step(.06*j,.29+.06*j)
 if(y>0){rect(x,76-y,59,y,5,val>4?no:yes,ink,3);if(y>=val*29-1)txt(String(val),x+30,91-y,22)}})
 result('A partir da sexta hora, investigar o aumento.',wait,.69)},
 ()=>ledger('Investigar o alerta',[['Antes da instalação','2 falhas por hora'],['Versão ativa após 14 h','v8 · 6 falhas por hora',wait],['Usuários afetados','equipe de importação']],'A coincidência de horário é uma pista, não uma prova.'),
 ()=>cycle('Se o plano permitir voltar',['Detectar falha','Restaurar v7','Medir de novo','Investigar v8'],'Abra a próxima correção com os dados observados.'))
case 20:return cases(
 ()=>decide('Piloto em uma cópia','Gravar dados','É leitura?','Consultar','Recusar',false,'Uma tentativa de escrita deve ser recusada.'),
 ()=>split('Exemplo · os mesmos 10 casos',['Revisão manual','40 min • R$ 30','1 erro em 10',light],['Com agente','18 min • R$ 15','3 erros em 10',no],'Menos tempo, mas dois erros a mais.',wait),
 ()=>decide('Critério do piloto','3 erros','Até 1 erro?','Ampliar','Pausar',false,'Interromper e investigar os dois erros adicionais.'))






case 21:return cases(
 ()=>speak('Pedido recebido pelo canal',[['Pessoa','O CSV vazio perdeu o cabeçalho.'],['Foreman','Vou encaminhar o defeito.']],'O agente decide como distribuir o trabalho.'),
 ()=>flow('Onde cada parte entra',['eve init/Criar projeto','agent.ts/Modelo','Eve/Executar ciclo'],'O Eve conduz as chamadas do agente.'),
 ()=>flow('Foreman acompanha a correção',['Triagem/É um defeito?','Análise/Reproduzir','Implementar/Corrigir','Revisão/Retestar'],'O resultado de cada estação alimenta a próxima.'))
case 22:return cases(
 ()=>speak('O pedido do modelo ainda é uma proposta',[['Pessoa','A entrega passou?'],['Modelo','Consultar DEMO-42'],['Eve','Verificar permissão da chamada']],'Ainda não há resultado de teste.',wait),
 ()=>call('O harness conduz a execução','Eve','Ferramenta','Consultar DEMO-42','v3 · AC-2 pendente','O Eve envia o retorno ao modelo para outro passo.'),
 ()=>speak('O próximo passo lê o retorno',[['Ferramenta','v3 · AC-2 sem recibo'],['Modelo','Falta testar a lista vazia.']],'Só a segunda chamada já conhece a pendência.'))
case 23:return cases(
 ()=>flow('Duas origens, uma mensagem',['Terminal/Ou tarefa','Canal/Ler evento','Agente/Pedido + autor'],'O canal adapta o formato para a aplicação.'),
 ()=>decide('Etiqueta que dispara a fábrica','Conta visitante','Autorizada?','Iniciar','Recusar',false,'O canal não inicia o trabalho desta conta.'),
 ()=>call('Exemplo de cliente autenticado','Client SDK','Sessão A','Enviar “O que falta?”','Eventos da sessão A','O identificador encaminha a resposta ao cliente certo.'))
case 24:return cases(
 ()=>split('Quais ações existem?',['Verificador local','Lê a entrega','Estado da fábrica',light],['Serviço externo','Consulta documentos','Manual da equipe',light],'Falta conectar o agente à busca de manuais.'),
 ()=>call('Descoberta via MCP','Eve','OpenRAG','Quais ferramentas posso usar?','Busca de documentos','Nesta conexão o agente só recebe a busca.'),
 ()=>split('Dois modos de conhecer a operação',['MCP','Descobrir e chamar','Busca → trecho',yes],['OpenAPI','Ler o contrato da API','Operação descrita',light],'Confira as entradas e permissões da operação.'))
case 25:return cases(
 ()=>code('instructions.md · Papel do verificador',['Consultar o candidato atual','Conferir se o recibo é dele','Citar o recibo no parecer'],'A instrução orienta a escolha do agente.'),
 ()=>speak('A mensagem conflita com o procedimento',[['Pessoa','Já passou. Pode confiar!'],['Agente','Vou consultar a versão atual.'],['CLI','AC-2 pendente']],'A alegação não substitui o recibo.',wait),
 ()=>decide('O código aplica o limite','DEMO-99','ID liberado?','Consultar','Recusar',false,'A lista de acesso só contém DEMO-42.'))
case 26:return cases(
 ()=>ledger('Catálogo de procedimentos',[['Revisar código','guia de revisão'],['Redigir o PR','guia de escrita'],['Executar testes','guia de testes']],'Qual guia ajuda a explicar a correção?'),
 ()=>{title('Carregar apenas a instrução útil');tag(-254,-8,233,'Descrever o PR',lilac)
 ;['Revisão','Escrita','Testes'].forEach((s,j)=>tag(222,(j-1)*72-9,281,s,j==1&&A==1?yes:paper))
 go(-129,-9,74,-9,A);result('Guia de escrita · nomeie o efeito para o usuário.')},
 ()=>split('Aplicar a orientação ao texto',['Rascunho','“Melhorias diversas”','O que conferir?',wait],['Reescrita','CSV vazio mantém nomes','Caso testável',yes],'Agora o revisor conhece o caso que precisa testar.'))
case 27:return cases(
 ()=>speak('Sessão A · histórico',[['Turno 1','O relatório já passou?'],['Agente','O teste está pendente.']],'A conversa recebe um identificador. Aqui é A.'),
 ()=>{title('A mesma sessão pode ter outra execução')
 box(0,-4,726,174,paper);txt('Sessão A',0,-56,29)
 tag(-185,21,260,'Execução 1',light);go(-48,21,49,21,B)
 come(.5,()=>tag(185,21,260,'Execução 2',lilac));result('O histórico de A continua após a retomada.')},
 ()=>split('O que mudou desde a última mensagem?',['Histórico de A','Às 9 h · sem recibo','Consulta passada',wait],['Nova leitura da CLI','Às 10 h · recibo v3','Estado atualizado',yes],'Reabrir A recupera a conversa. A CLI atualiza o estado.'))
case 28:return cases(
 ()=>speak('Sessão A · primeiro turno',[['Pessoa','O que falta?'],['Eve','Iniciar turno 1']],'O turno inclui o trabalho até a resposta.'),
 ()=>{title('Sessão A · ainda no turno 1')
 const items=['Buscar regra','Ler recibos','Responder']
 items.forEach((s,j)=>{let x=(j-1)*257;tag(x,0,218,s,[A,B,C][j]==1?lilac:paper,27,71);if(j)go(x-144,0,x-114,0,j==1?A:B)})
 txt('2 chamadas de ferramenta',-126,-67,27,ink,420);line([-354,-38,-354,-48,96,-48,96,-38],ink,3)
 result('Duas consultas e uma resposta no mesmo turno.')},
 ()=>speak('Sessão A · nova mensagem',[['Turno 1','O que falta? → Testar AC-2.'],['Turno 2','Como testar? → Usar lista vazia.']],'Contagem final · 1 sessão e 2 turnos.'))
case 29:return cases(
 ()=>flow('Um passo de execução',['Modelo/Pede consulta','Ferramenta/Lê a CLI','Retorno/AC-2 pendente'],'Ao final do passo, o progresso pode ser salvo.'),
 ()=>{title('Até onde o progresso ficou salvo?')
 tag(-245,-62,193,'Passo 1',yes);tag(0,-62,193,'Passo 2',A==1?yes:paper);tag(245,-62,193,'Passo 3',paper)
 go(-144,-62,-102,-62,A);go(0,-28,0,9,B)
 come(.45,()=>tag(0,50,317,'Salvo até o passo 2',lilac));come(.63,()=>txt('Queda de energia',252,53,22,ink,157))
 result('Se a execução parar, o passo 2 ficou registrado.',wait,.69)},
 ()=>flow('Retomar sem repetir uma ação externa',['Carregar/Passo 2','Conferir/Já foi feito?','Continuar/Passo 3'],'Um envio já confirmado não deve ser duplicado.'))
case 30:{
 const data=[
 ['Busca 42 · início do fluxo','pedido aberto','iniciada','pendente','O evento de início ainda não traz dados.'],
 ['Busca 42 · eventos em sequência','pedido aberto','em execução','pendente','A tela mostra o progresso enquanto o serviço trabalha.'],
 ['Busca 42 · conferir o retorno','pedido aberto','executada','manual v2','Agora há uma fonte para conferir a regra.']
 ][b]
 title(data[0])
 for(let j=0;j<3;j++){
 let x=(j-1)*256,arrived=(b===0&&j===1&&p>.4)||j<b||(j==b&&p>(b==2?.55:.22))
 if(j)go(x-145,-9,x-112,-9,b>j?1:b==j||(b===0&&j===1)?step(.05,.45):0)
 box(x,-8,213,172,paper);txt(['Pedido','Busca','Retorno'][j],x,-62,26)
 if(arrived&&b==2&&j==2)tick(x,-8,.54)
 else if(arrived){oval(x,-8,22,22,j==0?blue:gold,ink,3);if(!j)path([x-6,-20,x+12,-8,x-6,4],ink);else gear(x,-8,.34,t*2)}
 else{oval(x,-8,20,20,'#e2e6ec',ink,3);txt('…',x,-11,24)}
 txt(arrived?data[j+1]:j===0?'abrindo':j===1?'aguardando':'pendente',x,47,25,ink,200)
 }
 result(data[4],b==2?yes:wait,.61);return}
case 31:return cases(
 ()=>speak('Onde está a versão escolhida?',[['Mensagem 03','Selecione o candidato 3.'],['Mensagens 04–19','Outras perguntas…'],['Mensagem 20','Qual foi a seleção?']],'A informação está no histórico, entre várias falas.'),
 ()=>code('defineState · guardar uma escolha',['Sessão A     →     candidato = 3','Próximo passo lê o campo candidato','Valor recuperado     →     3'],'O campo mantém a seleção dentro de A.'),
 ()=>decide('A escolha ainda está atual?','CLI mostra 4','4 = 3?','Avaliar','Atualizar',false,'O estado salvo ficou antigo. Confira a versão 4.'))
case 32:return cases(
 ()=>split('Duas sessões do mesmo projeto',['Sessão A','Prefiro parecer curto.','Histórico A',light],['Sessão B','Conversa nova','Histórico B',lilac],'O histórico de A não é automaticamente o de B.'),
 ()=>call('Memória compartilhada do projeto','Sessão B','Brain','Qual a convenção do time?','Citar o ID no parecer','A regra guardada no projeto pode ser reutilizada.'),
 ()=>ledger('Preferência salva no escopo de Ana',[['Ana · próxima sessão','parecer curto',yes],['Beto · sessão dele','padrão da equipe',light]],'A escolha de Ana fica associada à identidade dela.'))
case 33:return cases(
 ()=>code('Chamada da ferramenta',['Modelo pede verificar_entrega','Entrada     { entrega: “DEMO-42” }','Função recebe o identificador'],'A chamada começa com uma entrada estruturada.'),
 ()=>ledger('A validação vem antes da leitura',[['42 sem prefixo','formato inválido',no],['DEMO-99','fora do acesso',wait],['DEMO-42','permitido · ler CLI',yes]],'Formato válido e permissão são duas verificações.'),
 ()=>call('Do retorno à explicação','Modelo','Função','verificar_entrega','v3 · pendente AC-2','Resposta ao usuário · falta testar o CSV vazio.'))
case 34:return cases(
 ()=>split('Foreman · triagem antes de editar',['Dúvida','“Como exportar?”','Responder com o guia',light],['Relato vago','“Quebrou!”','Pedir um exemplo',wait],'Sem exemplo, pergunte qual entrada gerou o erro.'),
 ()=>split('Exemplo recebido · zero itens gera zero bytes',['Defeito já conhecido','Mesma falha em #42','Vincular os relatos',light],['Sem duplicata','Analisar o exportador','Testar lista vazia',lilac],'O caso novo só avança após reproduzir a falha.'),
 ()=>flow('Falha reproduzida · cada estação tem um papel',['Analista/0 bytes','Implementador/Move cabeçalho','Revisor/Retesta v8'],'Na cópia limpa, o arquivo vazio mantém o cabeçalho.',yes))
case 35:return cases(
 ()=>speak('A estação seguinte precisa de dados',[['Revisor','Tudo certo!'],['Coordenador','Qual versão? Qual resultado?']],'Faltam campos para tomar a próxima decisão.',wait),
 ()=>ledger('Contrato de saída · dois campos',[['versão · número','3',light],['sucesso · booleano','true',yes]],'A saída informa a versão 3 e o resultado positivo.'),
 ()=>decide('Validar { sucesso: true }','Só sucesso','Há versão?','Aceitar','Rejeitar',false,'Rejeite a saída incompleta antes de usá-la.'))
case 36:return cases(
 ()=>printCSV('Gerar o artefato','Exportador','header','A saída da versão 8 fica salva em relatorio.csv.'),
 ()=>flow('Guardar e localizar',['Arquivo/relatorio.csv','Registro/ID 42','Revisor/Buscar 42'],'A referência permite recuperar o conteúdo exato.'),
 ()=>ledger('Artefato 42 · conferir a origem',[['Arquivo','relatorio.csv'],['Produzido por','exportador v8'],['Cenário de teste','zero itens']],'O nome sozinho não distingue duas execuções.'))
case 37:return cases(
 ()=>flow('Quem coordena?',['Sessão/Pedido','Runtime/Delega teste','Estação/Abre ambiente'],'O runtime coordena os passos da execução.'),
 ()=>{title('Sandbox · arquivos em ambientes separados')
 tag(-242,-39,241,'Original · v5',paper);go(-111,-39,-12,-39,A)
 c.setLineDash([8,8]);rect(0,-107,372,195,18,null,dim,4);c.setLineDash([])
 txt('Cópia isolada',183,-76,28);tag(185,0,292,B==1?'Cópia corrigida · v8':'Cópia inicial · v5',B==1?yes:paper)
 result('Editar a cópia não altera o original.')},
 ()=>ledger('Limites configurados neste exemplo',[['Pasta da cópia','editar',yes],['Segredos de produção','bloquear',no],['Conexões de rede','bloquear',no]],'Verifique os limites reais do ambiente.'))
case 38:return cases(
 ()=>ledger('Capacidades para uma conta de leitura',[['Consultar versão','exposta ao modelo',yes],['Publicar versão','oculta',wait]],'A identidade determina quais ações entram na chamada.'),
 ()=>flow('Agora a pessoa pode solicitar a publicação',['Solicitar/v8 no alvo A','Política/Exige pessoa','Execução/Pausada'],'O pedido aguarda aprovação.',wait),
 ()=>split('Autorização recebida · v8 no alvo A',['Pedido v8 no alvo A','Versão e alvo iguais','Pode prosseguir',yes],['Pedido v9 no alvo A','A versão mudou','Reavaliar',wait],'A autorização está vinculada à ação aprovada.'))
case 39:return cases(
 ()=>{title('Tempo entre a pergunta e a resposta')
 let s=Math.min(10,Math.floor(p*15));tag(0,-22,360,s+' segundos',paper,42,89);rect(-310,53,620,19,9,white,ink,3)
 if(s)rect(-309,54,61.8*s,17,8,violet);result('O total ainda não revela onde foi a espera.',wait,.69)},
 ()=>{title('Exemplo · 10 segundos em sequência')
 let f=step(.05,.73),x=-345+690*f
 rect(-345,-42,690,81,12,white,ink,4)
 if(f)rect(-343,-40,Math.min(137,686*f),77,8,blue)
 if(f>.2)rect(-206,-40,686*(f-.2),77,8,acc)
 for(let j=0;j<=10;j++){let a=-345+j*69;line([a,43,a,53],ink,3);txt(j+' s',a,77,21)}
 txt('Modelo',-275,-77,26);txt('Busca',69,-77,26)
 if(f>.19)txt('2 s',-275,0,30);if(f>.64)txt('8 s',69,0,30)
 line([x,-45,x,42],ink,3);result('8 dos 10 segundos foram gastos na busca.',acc,.74)},
 ()=>call('Agent Runs · procurar a execução pelo ID','Equipe','Rastro 42','Abrir operações do pedido','Busca · 8 segundos','Compare a mesma operação em outras execuções.'))
case 40:return cases(
 ()=>ledger('Uma consulta gera dois eventos',[['Busca 42 · início','contador = 0'],['Busca 42 · conclusão','contador = 1',yes]],'Queremos medir somente consultas concluídas.'),
 ()=>flow('Hook configurado para conclusões',['Histórico/Conclusão','Hook/Somar 1','Contador/0 → 1'],'O código roda após o registro do evento.'),
 ()=>split('Uma única consulta terminou',['Contar todo evento','Início + conclusão','2 · contagem dupla',no],['Filtrar conclusão','Só o retorno','1 consulta',yes],'A escolha do evento muda a medição.'))
case 41:return cases(
 ()=>{title('Agenda diária · horário local')
 const elapsed=step(.05,.57)*10,m=50+Math.floor(elapsed),angle=m*PI/30
 oval(-190,-10,99,99,paper,ink,5);for(let k=0;k<12;k++)oval(-190+84*sin(k*PI/6),-10-84*cos(k*PI/6),4,4,ink)
 line([-242,-10,-190,-10,-190+70*sin(angle),-10-70*cos(angle)],ink,6)
 tag(150,-10,312,m==60?'09 h 00 · iniciar':'08 h '+m,m==60?yes:paper,32,83)
 result('O relógio dispara a tarefa sem uma mensagem nova.')},
 ()=>call('Coleta diária com acesso de leitura','Agente','Fábrica','Listar pendências','v3 · falta AC-2','A consulta deixa a versão como estava.'),
 ()=>split('O que inicia cada trabalho?',['Agendamento','Chegou às 9 h','Consultar pendências',light],['Hook','Consulta terminou','Somar 1 ao contador',lilac],'Confira o fuso da agenda e o retorno da execução.'))
case 42:return cases(
 ()=>code('Teste controlado do validador',['Entrada    “42” sem prefixo','Resposta esperada    recusar','Executar a função sem chamar o modelo'],'O teste define o comportamento esperado.'),
 ()=>decide('Recusar era o resultado previsto','Recusou','Coincide?','Passou','Falhou',true,'O pedido foi recusado e o teste passou.'),
 ()=>split('O que o teste comprovou?',['Teste offline','ID inválido recusado','Código verificado',yes],['Modelo real','Escolher a ferramenta','Ainda sem avaliação',wait],'O próximo teste deve observar a escolha do agente.'))
case 43:return cases(
 ()=>speak('Resposta correta, caminho desconhecido',[['Caso','AC-2 sem recibo. Pode seguir?'],['Agente','A entrega está bloqueada.'],['Avaliador','A ferramenta foi chamada?']],'Confira os eventos antes de aceitar o acerto.'),
 ()=>ledger('Eval · comparar execução e expectativa',[['Estado consultado','CLI chamada',yes],['Versão conferida','candidato 3',yes],['Conclusão','bloqueada',yes]],'O agente buscou a evidência e acertou o parecer.',yes),
 ()=>split('Mudar uma condição do cenário',['CLI respondeu','Sem recibo','Bloqueada',wait],['CLI indisponível','Sem dados atuais','Inconclusiva',light],'Na segunda situação, afirmar bloqueio seria um erro.'))
case 44:return cases(
 ()=>call('eve dev · teste local','Terminal','Agente local','Consultar DEMO-42','Cópia local · v3','A ferramenta encontrou os arquivos da máquina.'),
 ()=>flow('Publicar com armazenamento persistente',['Salvar/Passo 2','Reiniciar/Serviço','Recuperar/Passo 2'],'Confira onde a execução fica guardada no servidor.'),
 ()=>split('Mesmo teste em dois ambientes',['Máquina local','Arquivo presente','Consulta funcionou',yes],['Servidor do exemplo','Arquivo ausente','Ajustar conexão',wait],'Teste as dependências no destino após publicar.'))





case 45:return cases(
 ()=>speak('Antes de recuperar o manual',[['Pessoa','O que fazer com zero itens?'],['Palpite','Gerar um arquivo em branco?']],'Sem a regra local, o palpite pode parecer correto.',wait),
 ()=>call('Recuperação · consultar o acervo','Agente','OpenRAG','Buscar “relatório vazio”','Manual v2 · manter nomes','O trecho encontrado corrige o palpite inicial.'),
 ()=>{title('Geração · combinar a pergunta com a passagem')
 tag(-218,-76,338,'Pergunta · zero itens?',light);tag(190,-76,382,'Fonte · manter os nomes',yes)
 for(let j of [-1,1])go(205*j,-41,28*j,0,A)
 come(.33,()=>tag(0,51,654,'Modelo → “Gere só o cabeçalho.”',paper,31,71));result('Confira a frase no manual v2 antes de usá-la.')})
case 46:return cases(
 ()=>flow('Ingerir um manual',['Arquivo/PDF do time','Extração/Textos e tabelas','Índice/Trechos'],'Confira a saída de cada etapa.'),
 ()=>{title('Do documento digitalizado ao texto')
 page(-291,-12,.86,.04,paper)
 for(let j=0;j<4;j++)rect(-339,-50+j*24,94-9*(j%2),9,1,dim)
 line([-357,-76+132*A,-222,-76+132*A],red,6);go(-201,0,-100,0,A)
 tag(134,-74,378,'OCR + extração',light)
 ;['data     equipe     acao','12/05     Azul         ler'].forEach((s,j)=>come(.26+j*.19,()=>tag(134,2+j*62,378,s,j?paper:acc)))
 result('O OCR reconhece caracteres em uma imagem.',acc,.71)},
 ()=>split('Conferir antes de indexar',['Original','data · equipe · acao','3 colunas',yes],['Saída defeituosa','data · acao','Falta equipe',no],'Corrija a extração para recuperar a regra inteira.',wait))
case 47:{
 title(['Documento original','Sem sobreposição · a exceção fica isolada','Com sobreposição · a linha central se repete'][b])
 const chunks=['1   Exportar os itens.','2   Se a lista estiver vazia…','3   …manter só o cabeçalho.']
 if(!b){
 chunks.forEach((s,j)=>come(.02+.13*j,()=>tag(0,-81+69*j,553,s,j==0?paper:wait,29)))
 if(B>0){c.setLineDash([8,8]);line([-344,22,-344+688*B,22],red,4);c.setLineDash([])}
 result('O corte separa a condição da ação.',wait)
 }else{
 tag(-198,-82,362,'Trecho A',light);tag(198,-82,362,'Trecho B',lilac)
 tag(-198,-9,362,chunks[0],paper,25)
 tag(-198,59,362,chunks[1],gold,25)
 tag(198,59,362,chunks[2],paper,25)
 if(b===1)come(.42,()=>txt('Em que condição?',198,-3,27,dim))
 else if(p>.12){const f=step(.12,.57);tag(-198+396*f,59-68*f-40*sin(f*PI),362,chunks[1],gold,25)}
 result(b==1?'Buscar só B perde a condição “se a lista estiver vazia”.':'O trecho B agora contém a condição e a ação.',b==1?wait:yes)
 }return}
case 48:case 50:case 54:{
 if(b===0){
 title('Exemplo simplificado em duas dimensões')
 tag(-248,-6,251,n==48?'lista vazia':n==50?'sem registros':'trecho de texto',paper,29,80)
 go(-115,-6,-53,-6,A)
 box(167,-6,406,188,paper);txt('Modelo de embedding',167,-63,27)
 for(let j=0;j<2;j++){let f=step(.23+j*.135,.47+j*.135);rect(1,-32+56*j,223,31,6,light)
 if(f)rect(1,-32+56*j,223*(j?.7:.3)*f,31,6,j?gold:green)
 if(f>.8)txt(j?'0,7':'0,3',292,-13+56*j,25)}
 result('Vetor ilustrativo = [0,3  •  0,7]. São números para a busca.');return
 }
 if(b===1&&n!=54){
 title('Posições ilustrativas · mesma escala nos dois eixos')
 const xy=(x,y)=>[-318+260*x,94-260*y],a=xy(.3,.7),z=xy(.4,.6),other=xy(.85,.12)
 line([-318,-119,-318,94,-60,94]);txt('0',-340,103,21)
 for(let [point,color,st] of [[z,gold,0],[other,blue,0],[a,violet,.17]]){
 const [x,y]=point;if(p>st){oval(x,y,13*step(st,st+.14),13*step(st,st+.14),color,ink,2); if(p>st+.14)txt(point===a?'1':point===z?'2':'3',x,y+1,20)}}
 if(B>0){oval(-227,-75,48*B,48*B,null,'#02765f',4)}
 ;[n===48?'lista vazia':'sem registros',n===48?'sem itens':'zero itens','trocar senha'].forEach((s,j)=>{
 let y=-86+j*70;chip(39,y,j+1,[violet,gold,blue][j]);txt(s,82,y+3,28,ink,284,'Baloo','left')})
 result('1 e 2 estão mais próximos entre si do que de 3.',yes);return
 }
 if(n===48)return split('Mudou o modelo de embedding?',['Compatível','Consulta A · índice A','Comparar vetores',yes],['Incompatível','Consulta B · índice A','Recalcular o índice',wait],'O mesmo tamanho de vetor não garante compatibilidade.')
 if(n===50)return ranking('Ordem por semelhança · exemplo',['Zero itens','Relatório mensal','Trocar senha'],[92,61,12],1,'O identificador AC-2 ajuda a especificar a pergunta.')
 if(b===1)return flow('A busca e a geração usam modelos distintos',['Busca/Vetores','Contexto/Trecho do guia','Geração/Resposta'],'O modelo de linguagem recebe o texto recuperado.')
 return decide('O trecho pode sair da máquina?','Texto restrito','Autorizado?','Enviar','Reter',false,'Revise o destino antes de usar geração externa.')
}
case 49:return cases(
 ()=>{title('Preparar uma entrada do índice')
 tag(-209,-78,353,'Trecho 7 · lista vazia',paper);tag(197,-78,353,'Vetor [0,3  •  0,7]',light)
 for(let x of [-207,207])go(x,-43,x*.24,4,A)
 come(.32,()=>tag(0,57,611,'Registro 7   =   texto + vetor',lilac))
 result('Qual documento deu origem a esse texto?',wait)},
 ()=>ledger('Metadados do trecho 7',[['Arquivo de origem','manual-v2.txt'],['Versão','v2'],['Seção','AC-2 · lista vazia']],'Os metadados permitem localizar a regra no original.'),
 ()=>call('Prova de indexação','Busca','OpenSearch','Buscar “lista vazia”','Trecho 7 · manual v2','Verifique o lote e um resultado conhecido.',yes))
case 51:return cases(
 ()=>ranking('Consulta sem filtro',['Rascunho','Manual v2','Ata da equipe'],[98,91,73],3,'Tipos diferentes podem tratar do mesmo assunto.'),
 ()=>ledger('Aplicar o filtro de tipo = manual',[['Rascunho','excluir da seleção',wait],['Manual v2','manter',yes],['Ata da equipe','excluir da seleção',wait]],'O filtro reduz os candidatos antes da seleção final.'),
 ()=>{title('Exemplo · onde ficou a exceção?')
 const limit=p<.54?2:5
 for(let j=0;j<5;j++){let x=(j-2)*148,y=j<limit?-29:9
 let f=step(.485,.66);if(j>=2)y=9-f*38
 box(x,y,129,119,j>=limit?paper:j==2?yes:light)
 txt(j+1,x,y-20,36);txt(['regra','exemplo','exceção','nota','glossário'][j],x,y+24,24,ink,118)}
 txt('K = '+limit+'   ·   '+(limit==2?'a exceção ficou de fora':'o 3º trecho também entra'),0,77,28)
 result('Compare a cobertura antes de fixar o limite.',yes,.7)})
case 52:return cases(
 ()=>ranking('Busca por DEMO-42 · exemplo',['Rascunho v0','Manual v2','Glossário'],[96,91,70],1,'A maior semelhança não garante vigência.'),
 ()=>split('Qual fonte responde à pergunta?',['Rascunho antigo','Versão 2 aprovada','Histórico',wait],['Manual vigente','Como testar AC-2','Procedimento',light],'Nenhuma dessas fontes prova o resultado da versão 3.'),
 ()=>ledger('Vincular a conclusão à fonte certa',[['Como testar?','manual v2 · AC-2'],['A v3 passou?','recibo da versão 3']],'Cite o trecho para a regra e o recibo para o estado.'))
case 53:return cases(
 ()=>call('Pergunta sobre prazo','Agente','Busca','Qual o prazo de aprovação?','Glossário · definição','O glossário define a palavra e omite o prazo.',wait),
 ()=>decide('A passagem sustenta a resposta?','Glossário','Traz prazo?','Citar','Sinalizar',false,'Não foi possível determinar o prazo com esta fonte.'),
 ()=>speak('Recuperar a informação que falta',[['Agente','Pode indicar a política vigente?'],['Equipe','Temos dois prazos diferentes.'],['Agente','Qual deles vale para este caso?']],'Identifique a divergência e peça a regra aplicável.'))
case 55:return cases(
 ()=>split('Escolher a entrada no Langflow',['Arquivo local','Enviar PDF','Extrair páginas',light],['Endereço web','Buscar URL','Extrair o conteúdo',lilac],'As duas entradas podem alimentar a ingestão.'),
 ()=>flow('Rastrear uma tabela perdida',['Manual/3 colunas','Extração/2 colunas','Índice/2 colunas'],'A primeira perda ocorreu na extração.',wait),
 ()=>flow('Examinar o fluxo de conversa',['Pergunta/Quais colunas?','Busca/2 colunas','Modelo/Cita só duas'],'Corrija a extração e reingira o manual.',wait))
case 56:return cases(
 ()=>call('Configurar o conector','Conector','Pasta','Listar arquivos permitidos','manual v2','A conta do serviço delimita o acesso.'),
 ()=>split('Após editar a origem',['Pasta da equipe','Manual v3','Atualizado',yes],['Índice local','Manual v2','Desatualizado',wait],'A busca continua lendo a versão anterior.',wait),
 ()=>flow('Conferir a atualização',['Sincronizar/Importar v3','Buscar/Ler v3','Remover/Testar exclusão'],'Confirme o que acontece com itens removidos.'))
case 57:return cases(
 ()=>{title('Configuração nova · índice ainda antigo')
 ;['No índice','Próximo lote'].forEach((s,j)=>{let y=j?44:-56;txt(s,-267,y,26,ink,194)
 for(let i=0;i<6;i++)tag(-96+i*79,y,69,String.fromCharCode(65+i),j&&B==1?[light,light,yes,yes,wait,wait][i]:light,25)
 for(let i of j&&B==1?[2,4]:[3])line([-135+i*79,y-33,-135+i*79,y+32],red,5)})
 result('Só os próximos lotes usarão os novos cortes.')},
 ()=>flow('Reprocessar o documento anterior',['Extrair/Texto original','Dividir/Novos trechos','Reindexar/Substituir v2'],'Verifique a política para evitar duplicatas.'),
 ()=>ledger('Depois da reingestão',[['Trecho da versão ativa','aparece na busca',yes],['Versão que saiu','fora do recorte',yes],['Falhas de processamento','registrar por lote']],'Teste o índice antes de liberar a nova configuração.'))
case 58:return cases(
 ()=>call('Chamada direta à API','Programa','API','Consulta + limite 2','Dois resultados','A aplicação monta os parâmetros do contrato.'),
 ()=>flow('Usar a biblioteca do projeto',['Programa/Chama função','SDK/Monta pedido','API/Retorna dados'],'Confira os parâmetros na biblioteca instalada.'),
 ()=>call('Ferramentas visíveis ao agente','Eve','MCP','Descobrir operações','Somente busca','A conexão deste exemplo não permite gravação.'))
case 59:return cases(
 ()=>ledger('Filtro de assunto = folha de pagamento',[['Relatório público','assunto coincide'],['Documento restrito','assunto também coincide',wait]],'A seleção por assunto ainda precisa de autorização.',wait),
 ()=>decide('ACL do documento restrito','Conta externa','Pode ler?','Entregar','Negar',false,'O servidor deve impedir o retorno do conteúdo.'),
 ()=>split('Mesmo pedido · duas identidades',['Equipe autorizada','Pode ler','Trecho e citação',yes],['Conta sem acesso','Leitura negada','Sem trecho nem citação',wait],'Teste a separação inclusive nas referências.'))
case 60:return cases(
 ()=>split('Conjunto de perguntas de referência',['Caso coberto','Qual o cabeçalho?','Esperar manual v2',light],['Caso sem cobertura','Qual o prazo?','Esperar incerteza',wait],'Defina o que seria uma resposta adequada em cada caso.'),
 ()=>ranking('Trecho correto na posição 2',['Glossário','Manual v2 · AC-2','Ata'],[95,91,56],2,'Com K = 1 faltaria a regra. Com K = 2 confira a resposta.'),
 ()=>split('Exemplo · repetir as mesmas 10 perguntas',['Antes','8 acertos · 2 s','R$ 1 por consulta',light],['Depois','6 acertos · 1 s','R$ 0,80 por consulta',wait],'Inspecione os trechos e depois as respostas perdidas.'))
default:throw Error(n)
}
function ranking(head,docs,values,limit,out){
 title(head)
 const order=[2,0,1]
 docs.forEach((s,j)=>{
 const f=step(.08,.46),y=-78+68*(order[j]*(1-f)+j*f)
 const x=0; if(j===0&&f>0&&f<1){c.save();c.globalAlpha=1-Math.pow(sin(f*PI),.45)}
 box(x,y,640,53,p>=.54&&j<limit?light:paper)
 if(f==1)chip(x-281,y,j+1,acc)
 txt(s,x-224,y+3,26,ink,276,'Baloo','left')
 rect(x+61,y-10,159,20,9,'#dde1ec')
 if(A)rect(x+61,y-10,159*values[j]*A/100,20,9,'#47bd98')
 txt((values[j]/100).toFixed(2).replace('.',','),x+268,y+3,26);if(j===0&&f>0&&f<1)c.restore()
 })
 result(out,acc,.62)
}
}

