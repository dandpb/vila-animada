const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
for (let [f,w,n] of [['baloo-2',800,'Baloo'],['nunito',800,'Nunito']])GlobalFonts.registerFromPath('node_modules/@fontsource/'+f+'/files/'+f+'-latin-'+w+'-normal.woff',n);
const W=1280,H=720,ink='#192846',white='#fff9e6',red='#ff6351',gold='#ffbc26',green='#42dfa3',blue='#4bcfff',violet='#9987ff',PI=Math.PI,{sin,cos}=Math,cl=x=>Math.max(0,Math.min(x)),ease=x=>cl(x)**2*(3-2*cl(x)),pop=x=>1+2.3*(cl(x)-1)**3+1.3*(cl(x)-1)**2;
let c,canvas=createCanvas(W,H),bg,part,ss,tm,partNames=['SDLC','EVE  /  FOREMAN','OPENRAG'],acc;
function paint(f,s,w){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function rect(x,y,w,h,r,f,s,l=4){c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,s,l)}
function oval(x,y,w,h,f,s,l=4){c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);paint(f,s,l)}
function path(a,f,s,l=4){c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);if(f)c.closePath();paint(f,s,l)}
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
function frame(ep,b,t,len){
let i=ep.n<21?0:ep.n<45?1:2, [kind,a,d,s]=ep.beats[b], p=t/len, q=ease((p-.15)*2.1),finish=pop((p-.56)*6),bad=['jam','fail','lock','broken'].includes(kind)
if(!bg||part!==i){part=i;village(i)}
acc=[gold,'#cdb6ff',green][i]
c=canvas.getContext('2d');c.lineCap=c.lineJoin='round';c.drawImage(bg,0,0)
cloud(65+t*8,147,.84);cloud(959-t*6,179,1.03);cloud(523-t*4,118,.54)
let flip=b==1
c.save();if(flip){c.translate(1280,0);c.scale(-1,1)}
bot(159,548,1.10+.025*sin(t*2),t,bad&&q>.7?'oops':q>.87?'joy':'',1,acc,.52+.4*sin(t*2.9))
rect(1096,455,116,92,7,'#c07653',ink,5);line([1106,466,1201,535],ink,15);line([1106,466,1201,535],'#ffa958',7);rect(1086,444,136,21,5,'#ffa958',ink,5)
bug(1154,398-12*Math.abs(sin(t*3))-32*sin(PI*q),1.05,t)
c.restore()
speech(b===0?ep.joke:b==1?'E se…?':bad?'Opa!':'Entendi!',flip?1108:171,158,b==0?310:215,pop(t*3+.52))
if(q>.65)place(flip?123:1157,287,finish||.1,sin(t*6)*.11,()=>txt(bad?'!':b==2?'♥':'?',0,0,66,ink))
const X=670,Y=298
place(flip?610:X,297, .96+.04*ease(t*1.7)+.012*sin(t*1.3),0,()=>{
rect(-352,-162,704,379,34,ink);rect(-354,-171,704,378,35,'#fff6d9',ink,6)
rect(-334,-151,664,338,22,i==0?'#fff0c7':i==1?'#eee6ff':'#d9f7ed')
for(let x of [-329,325])for(let y of [-145,181]){oval(x,y,7,7,'#7991aa',ink,2);line([x-3,y+2,x+3,y-2],ink,2)}
let r=sin(t*3)*.06,h=sin(t*3)*6,L=-163,R=163
let show=pop((p-.32)*4),u=ease(p*3),v=ease((p-.35)*2.8)
function both(f,g){place(L,h,1,r,f);if(show>0)place(R,-h,show,-r,g);arrow(-65,0,64,0,q)}
switch(kind){
case 'print':
rect(-283,-65,227,143,20,'#4787a9',ink,6);rect(-266,-119,193,106,9,white,ink,5)
txt(a,-170,-66,29,ink,165);rect(-284,-26,229,64,12,blue,ink,5);oval(-252,3,8,8,green,ink,3)
rect(-83,-6,24,74,5,ink);gear(-177,44,.74,t*2)
c.save();c.beginPath();c.rect(-58,-143,360,280);c.clip();page(-155+316*q,-12*sin(q*PI),1.26,r*q,white,d=='0 bytes'?'empty':'csv',d);c.restore()
if(q==1&&d=='0 bytes')bug(224,43,.73,t);break
case 'scan':case 'search':
if(kind=='search')for(let j=0;j<4;j++)page(-217+j*74,0,.86,j*.06-.15,['#ffc88d',white,'#abe8ff',white][j])
else if(['CLI','alerta'].includes(a))monitor(-142,0,1,a)
else page(-130,0,1.25,r,white,a=='alteração'?'code':'doc')
page(161,0,.001+1.14*show,-r,white,'doc',d.split(' ')[0])
glass(-197+353*q+22*sin(t*3),-14+33*sin(6*p),1.08);break
case 'queue':case 'jam':
rect(-289,39,573,49,24,'#7b98ab',ink,5)
for(let j=0;j<11;j++)gear(-256+j*51,63,.39,t*2)
for(let j=0;j<4;j++){let x=-247+ease((p-j*.081)*1.6)*(393-j*101)
page(x,-28,.72,j%2?r:-r,white,'doc',kind=='queue'?String(j+1):'')}
if(kind=='jam'){rect(226,-114,20,156,6,ink);tick(232,-53,.93,true)}else bot(232,22,.49,t,'joy',-1,red,.7)
break
case 'stamp':case 'check':case 'fail':
page(-143,h,1.15,r,white,'doc',a.length<10?a:'')
arrow(-42,0,59,0,q)
page(151,0,1.2,0,white)
let drop=Math.min(1,q*1.3),up=ease((p-.61)*6)
place(151,-116+drop*124-105*up,.85-.28*up,0,()=>{rect(-23,-74,46,71,19,red,ink,5);rect(-71,-15,142,32,9,ink);rect(-65,-13,130,16,6,red)})
if(drop==1)tick(151,21,1.01,kind=='fail');break
case 'lock':case 'open':case 'broken':
page(-177+(kind=='open'?366*ease((p-.52)*2.5):104*q),h,.88,r)
if(kind=='broken'){monitor(184,0,1,'?');line([-41,0,-3,-37,-12,20,34,-27],red,12);break}
for(let j of [-1,1]){rect(j*37-12,-108,24,217,7,'#547e97',ink,5)}
place(-39,84,1,kind=='open'?1.57*q:0,()=>{rect(-15,-184,32,202,7,red,ink,5);for(let j=0;j<4;j++)rect(-12,-167+j*42,26,17,1,white)})
if(kind=='open')tick(-164,0,finish+.001)
else {rect(137,-75,82,116,40,null,ink,17);rect(112,-26,132,100,14,gold,ink,5);oval(178,12,13,13,ink);line([178,13,178,44],ink,12)}break
case 'team':
bot(-179,78,.62,t,'',1,gold,q)
for(let j=0;j<4;j++){let x=j%2*140+53,y=j<2?-6:115;arrow(-104,0,x-55,y-62,q);bot(x,y,.41,t+j,'joy',-1,[green,red,violet,blue][j],q)}break
case 'build':
page(-180+119*q,h,.87,r,white,'code')
gear(-16,-17,1.23,3*t);gear(68,42,.89,-4*t)
page(194,0,.001+show,r,white,'doc',d.length<10?d:'');break
case 'chart':
line([-265,-115,-265,92,267,92]);c.setLineDash([9,12]);line([-261,-45,269,-45],red,5);c.setLineDash([])
for(let j=0;j<8;j++){let hh=([44,63,57,82,58,100,159,190][j])*ease((p-j*.074)*3.8)+2;rect(-239+63*j,90-hh,43,hh,5,hh>135?red:green,ink,4)}
break
case 'write':
page(0,0,1.26,0,white,'doc',d)
place(-59+148*q+sin(t*10)*12,7+h,.98,.68,()=>{rect(-16,-136,32,112,3,gold,ink,4);rect(-16,-146,32,24,4,red,ink,4);path([-16,-24,16,-24,0,3],white,ink,4)})
break
case 'stack':
for(let j=0;j<3;j++){let f=ease((p-.13*j)*2.4);page(-218+190*f+60*j,35-j*30-54*sin(f*PI),1.03,(j-1)*.12,[blue,gold,white][j])}
tick(161,34,finish+.001);break
case 'compare':case 'split':case 'fork':
for(let j of [-1,1]){let x=j*(75+90*u);page(x,h*j,1.13,j*r,j<0?white:'#c8f6e3','doc',j<0?a:d)}
txt(kind=='compare'?'×':'/',0,11,63);if(kind=='compare')glass(-166+332*q,4+h,.9);break
case 'join':
for(let j of [-1,1]){page(226*j-61*j*q,h*j,.88,r*j,j<0?'#bcf2ff':white);arrow(j*114,0,j*57,0,q)}
bot(0,87,.61*finish+.001,t,'joy',1,acc,1);break
case 'loop':
for(let j of [-1,1]){page(j*170,h*j,.89,j*r,white,j==1?'doc':'code');arrow(-97*j,-62*j,95*j,-62*j,j==1?u:v)}
star(-98*cos(p*PI*2),-68*sin(p*PI*2),1.29,gold,t);break
case 'chat':
both(()=>monitor(0,0,.95,'>_'),()=>speech(d,0,-11,241,1));break
default:extra(kind,a,d,t,p,q,u,v,h,r,show,finish,both)
}
if(p>.55&&p<.75)burst(158,-8,(p-.55)*5)
label(a,L,149,white,286,31)
if(p>.27)place(R,149,pop((p-.27)*6),0,()=>label(d,0,0,bad?'#ff9879':acc,286,31))
})
return canvas;
rect(23,17,69,60,15,acc);txt(('0'+ep.n).slice(-2),58,52,39)
txt(ep.title,114,52,47,white,650,'Baloo','left')
txt(partNames[i],1239,31,20,acc,344,'Nunito','right');txt(ep.focus,1239,64,30,white,401,'Baloo','right')
captions(s)
for(let j=0;j<3;j++){rect(22+j*414,699,405,7,3,'#465072');if(j<=b)rect(22+j*414,699,405*(j==b?cl(p):1),7,3,acc)}
return canvas
}



