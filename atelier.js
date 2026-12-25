(()=>{
'use strict'
const el=id=>document.getElementById(id), studio=el('studio'), art=el('fabricPreview'), face=art.getContext('2d'), options=[...studio.querySelectorAll('.options')],tabs=[...studio.querySelectorAll('.steps button')]
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const fonts=['Allura','Great Vibes','Parisienne','Sacramento','Cormorant Garamond','Georgia']
const labels=['Leve','Clássica','Romântica','Manuscrita','Editorial','Tradicional']
const tones=['Verde floresta','Café','Ouro antigo','Vinho','Azul profundo','Rosa antigo','Grafite']
const inks=['#234b35','#714329','#98711e','#85283f','#254767','#a24b58','#393537']
const flowers=['Sem flores','Rosas','Margaridas','Lavandas','Cerejeiras','Jardim misto']
const palettes=['Rosé','Azul-sereno','Lavanda','Terracota','Campestre','Marfim']
const shades=[['#ba586c','#efabb0','#f3cfb5'],['#345e9c','#7fabc6','#f5e7d8'],['#624581','#a58ac0','#d1afd3'],['#ab432e','#d68b51','#f5c491'],['#b43048','#f7bd3a','#548fc1'],['#d6be91','#fff8e5','#f0e0c9']]
const shapes=['Guirlanda','Dois ramos','Arco inferior','Cantos'],cloths=['Linho natural','Marfim','Rosé'],bows=['Sem laço','Laço de cetim','Laço e alianças'],layouts=['Automática','Uma linha','Duas linhas']
const initial={fonts:0,tones:0,blooms:0,palettes:0,shapes:0,cloths:0,bows:0,layouts:0}
let state={...initial},step=0,c=face,seed=1,frame=0
const tau=2*Math.PI,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const circle=(x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=fill;c.fill()}
const path=(d,color,width=1)=>{c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.lineWidth=width;c.stroke(new Path2D(d))}
function at(x,y,ang,scale,fn){c.save();c.translate(x,y);c.rotate(ang);c.scale(scale,scale);fn();c.restore()}
const texture=document.createElement('canvas');texture.width=texture.height=1400
let cloth=-1
function linen(){
 if(cloth!==state.cloths){
 cloth=state.cloths;c=texture.getContext('2d');seed=377
 circle(700,700,700,'#693c1a')
 let wood=c.createLinearGradient(0,0,1200,1300)
 ;['#a5662e','#f4cc8e','#b67538','#e8b97a','#905127'].forEach((v,i)=>wood.addColorStop(i/4,v))
 circle(700,700,697,wood)
 for(let i=0;i<1450;i++){
  c.beginPath();let a=rand()*tau;c.arc(700,700,657+rand()*39,a,a+rand()*.28);c.strokeStyle=rand()>.44?'#5e32121e':'#ffedbb3d';c.lineWidth=rand()*2;c.stroke()
 }
 circle(700,700,660,'#75401e');circle(700,700,655,['#eee3cd','#fff9ea','#fae2de'][cloth])
 c.save();c.clip()
 for(let j=0;j<1400;j+=4){
 c.fillStyle='rgba(111,78,46,'+(.035+rand()*.08)+')';c.fillRect(0,j,1400,1.6);c.fillRect(j,0,1.6,1400)
 c.fillStyle='#ffffff55';c.fillRect(j+2,0,1,1400);c.fillRect(0,j+2,1400,1)
 }
 for(let i=0;i<54000;i++){c.fillStyle=i%2?'#ffffff45':'#79654414';c.fillRect(rand()*1400,rand()*1400,rand()*5,1.8)}
 let shade=c.createRadialGradient(635,600,120,700,700,655)
 shade.addColorStop(0,'#ffffff22');shade.addColorStop(.93,'#69450f08');shade.addColorStop(.98,'#63391916');shade.addColorStop(1,'#391c0766');c.fillStyle=shade;c.fillRect(0,0,1400,1400);c.restore()
 }
 c=face;c.clearRect(0,0,1400,1400);c.drawImage(texture,0,0)
}
function satin(len,w,color){
 let g=c.createLinearGradient(-w,0,w,0)
 g.addColorStop(0,'#5f321b');g.addColorStop(.25,color);g.addColorStop(.8,color);g.addColorStop(1,'#6a4933')
 let d=new Path2D('M0 0 C'+(-w*1.28)+' '+(-len*.36)+' '+(-w)+' '+(-len)+' 0 '+(-len)+' C'+w+' '+(-len)+' '+(w*1.28)+' '+(-len*.36)+' 0 0')
 c.fillStyle=g;c.fill(d);c.save();c.clip(d)
 for(let i=-w;i<=w;i+=1.7)path('M'+i+' '+(-len)+' Q'+(i*.6)+' '+(-len*.35)+' 0 0',rand()>.48?'#fff6cc69':'#461a2238',1.3)
 c.restore()
}
function stem(len){
 path('M0 0 Q-8 '+(-len*.5)+' 0 '+(-len),'#49552b',4)
 for(let i=0;i<5;i++)at(-3,-len*(.12+i*.17),i%2?.88:-.88,.78+rand()*.22,()=>satin(49,13,i%2?'#628052':'#87944e'))
}
function bloom(type,col){
 if(type===5)type=1+Math.floor(rand()*4)
 if(type===3){
 path('M0 25L0 -54','#606a37',3)
 for(let i=0;i<9;i++)at(0,15-i*8,(i%2?1:-1)*.53,1,()=>satin(24,8,i%3?col:'#9675af'))
 return
 }
 if(type===1){
 circle(0,0,45,col)
 for(let j=0;j<4;j++)for(let k=0;k<6-j;k++)at(0,0,tau*k/(6-j)+j,1-j*.23,()=>{
 for(let n=0;n<13;n++){c.beginPath();c.arc(0,-14,23+n*.85,-2.41,-.74);c.lineWidth=3.4;c.strokeStyle=col;c.stroke();c.lineWidth=1.5;c.strokeStyle=n<4?'#58192860':'#ffefc787';c.stroke()}
 })
 circle(0,0,5,'#934936');return
 }
 let m=type===2?13:5
 for(let i=0;i<m;i++)at(0,0,i*tau/m,.92+rand()*.14,()=>satin(type===2?47:39,type===2?9:20,col))
 circle(0,0,12,'#955522')
 for(let i=0;i<21;i++){let a=rand()*tau,r=rand()*12;circle(Math.cos(a)*r,Math.sin(a)*r,2.6,i%2?'#ffd567':'#d6932b')}
}
function garden(){
 if(!state.blooms)return
 const arcs=[[[0,360]],[[40,140],[220,320]],[[18,162]],[[110,183],[290,363]]][state.shapes]
 seed=934
 for(const [start,end] of arcs){
 const n=Math.round((end-start)/13),d=(end-start)*Math.PI/180/n
 c.beginPath();c.arc(0,0,532,start*Math.PI/180,end*Math.PI/180);c.strokeStyle='#4a622f';c.lineWidth=5;c.stroke()
 for(let i=0;i<n;i++)at(0,0,start*Math.PI/180+i*d,1,()=>{
  at(530,0,Math.PI-.12,.97,()=>stem(127))
  at(532,35,1.15,.67,()=>stem(100))
  for(let k=0;k<3;k++){circle(477+rand()*20,rand()*76,6,'#ca8e44');circle(572+rand()*22,rand()*74,5,'#fffbe4')}
 })
 for(let i=0;i<n;i++)at(0,0,start*Math.PI/180+(i+.5)*d,1,()=>at(i%2?542:520,0,1.57+rand()*.5-.25,i%3===0?1.29:.9,()=>bloom(state.blooms,shades[state.palettes][i%3])))
 }
}
function ribbon(){
 if(!state.bows)return
 at(0,282,0,.95,()=>{
 if(state.bows===2)for(let x of [-49,49]){
  for(let [r,color] of [[84,'#895326'],[81,'#d49d43'],[77,'#fff1a0']]){c.beginPath();c.arc(x,18,r,0,tau);c.strokeStyle=color;c.lineWidth=6;c.stroke()}
 }
 for(let dir of [-1,1]){
 c.save();c.scale(dir,1)
 for(let d of ['M0 0 C72 -96 215 -91 158 -22 Q113 28 0 0','M0 0 Q38 27 65 124']){
 path(d,'#65401b42',21);path(d,'#d4bfa4',19);path(d,'#fffdf1',15);path(d,'#e8ddd0',5);path(d,'white',2)
 }
 c.restore()
 }
 circle(0,0,20,'#ddd0b2');circle(-3,-4,17,'#fffbea')
 })
}
const names=()=>[el('bride').value.trim(),el('groom').value.trim()].filter(Boolean)
const date=()=>el('wedDate').value.split('-').reverse().join('.')
function stitch(txt,y,size,font,max){
 c.font=size+'px "'+font+'", Georgia, serif'
 const m=c.measureText(txt),width=Math.max(m.width,m.actualBoundingBoxRight+m.actualBoundingBoxLeft)
 if(width>max)c.font=(size*max/width)+'px "'+font+'", Georgia, serif'
 const a=c.measureText(txt);y+=(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2
 c.save();c.shadowColor='#38211066';c.shadowOffsetY=3;c.shadowBlur=3;c.fillStyle=inks[state.tones];c.fillText(txt,0,y)
 c.shadowColor='transparent';c.lineWidth=1.5;c.strokeStyle=inks[state.tones];c.strokeText(txt,0,y)
 c.strokeStyle='#fff8d75c';c.setLineDash([3,4]);c.lineWidth=1.2;c.strokeText(txt,0,y-1)
 c.restore()
}
function draw(){
 linen();c.save();c.translate(700,700);garden();ribbon();c.textAlign='center'
 const pair=names(),and=el('between').value,txt=pair.join(' '+and+' '),font=fonts[state.fonts],fs=state.fonts<4?141:102
 const two=pair.length===2&&(state.layouts===2||(!state.layouts&&txt.length>19))
 let mid=(date()?-55:0)-(state.bows?70:0)
 if(two){stitch(pair[0],mid-105,fs,font,655);stitch(and,mid,60,'Georgia',150);stitch(pair[1],mid+105,fs,font,735)}
 else if(txt)stitch(txt,mid,fs,font,815)
 if(date())stitch(date(),txt?mid+(two?236:142):0,47,'Georgia',560)
 c.restore()
}
const stage=studio.querySelector('.velvet'),obj=studio.querySelector('.object3d'),wood=studio.querySelector('.bamboo'),sheet=studio.querySelector('.sheet')
for(let i=1;i<=13;i++){const side=document.createElement('i');side.className='edgeRing';side.style.transform='translateZ(-'+i+'px)';wood.prepend(side)}
function update(){
 cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)
 el('toneName').textContent=tones[state.tones]
 el('paletteName').textContent=palettes[state.palettes]
 el('studioNotice').textContent=''
 el('clearPiece').textContent='Limpar bastidor'
 for(const k in state)Array.from(el(k).children).forEach((b,i)=>b.setAttribute('aria-pressed',state[k]===i))
}
function sample(canvas,i){
 c=canvas.getContext('2d');c.clearRect(0,0,200,122);seed=14
 if(i===0){path('M76 80L124 42','#7d865c',3)}
 else at(100,66,0,.88,()=>{
 at(-12,12,-1.15,.78,()=>stem(83))
 at(8,17,1.1,.75,()=>stem(94))
 bloom(i,shades[state.palettes][0])
 if(i===5)at(35,3,0,.66,()=>bloom(2,shades[state.palettes][1]))
 })
 c=face
}
function swatches(){
 Array.from(el('blooms').children).forEach((b,i)=>sample(b.firstChild,i))
}
function group(k,items){
 items.forEach((name,i)=>{
 const b=document.createElement('button');b.type='button';b.title=name;b.setAttribute('aria-label',name)
 if(k==='fonts'){b.textContent=name;b.style.fontFamily='"'+fonts[i]+'",Georgia,serif';if(i>=4)b.style.fontSize='20px'}
 else if(k==='tones')b.style.background=inks[i]
 else if(k==='palettes'){const [a,d,e]=shades[i];b.style.background='linear-gradient(125deg,'+a+' 34%,'+d+' 34% 66%,'+e+' 66%)'}
 else if(k==='blooms'){let icon=document.createElement('canvas');icon.width=200;icon.height=122;b.append(icon,name)}
 else b.textContent=name
 b.onclick=()=>{
 if((k==='shapes'||k==='palettes')&&!state.blooms)state.blooms=1
 state[k]=i
 if(k==='palettes')swatches()
 update()
 if(!reduced&&art.animate)art.animate([{filter:'brightness(1.09)'},{filter:'brightness(1)'}],{duration:400})
 }
 el(k).append(b)
 })
}
group('fonts',labels);group('tones',tones);group('blooms',flowers);group('palettes',palettes);group('shapes',shapes);group('cloths',cloths);group('bows',bows);group('layouts',layouts)
function message(){
 let data=['Nomes: '+(names().join(' '+el('between').value+' ')||'a definir'),date()?'Data: '+date():'','Letra: '+labels[state.fonts]+' ('+fonts[state.fonts]+')','Linha: '+tones[state.tones],'Tecido: '+cloths[state.cloths],state.blooms?'Flores: '+[flowers[state.blooms],palettes[state.palettes],shapes[state.shapes]].join(' · '):'Sem flores','Disposição: '+layouts[state.layouts],bows[state.bows]]
 return 'Oi, Aléxia! Montei uma prévia do meu bordado de casamento no site.\n'+data.filter(Boolean).join('\n')+'\nPode me passar um orçamento e o prazo?'
}
function go(n){
 step=n;options.forEach((d,i)=>d.hidden=i!==n);tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 el('prevStep').hidden=!n;el('nextStep').hidden=n===3;el('sendArt').hidden=n!==3
 el('nextStep').textContent=['Escolher flores →','Ver acabamentos →','Pedir orçamento →'][n]||''
 if(n===3)el('brief').value=message()
 sheet.scrollTop=0;el('studioNotice').textContent=''
 if(!reduced&&sheet.animate)options[n].animate([{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:280})
}
tabs.forEach((b,i)=>b.onclick=()=>go(i))
el('prevStep').onclick=()=>go(step-1)
el('nextStep').onclick=()=>go(step+1)
for(let id of ['bride','groom','between','wedDate'])el(id).oninput=update
el('clearPiece').onclick=()=>{
 if(el('clearPiece').textContent==='Limpar bastidor'){el('clearPiece').textContent='Confirmar limpeza?';return}
 state={...initial};for(let id of ['bride','groom','wedDate'])el(id).value=''
 el('between').selectedIndex=0;swatches();reset();go(0);update()
}
function notice(txt){el('studioNotice').textContent=txt;sheet.scrollTop=sheet.scrollHeight}
function save(){
 draw()
 const png=art.toDataURL('image/png')
 el('artImage').src=png
 el('downloadPNG').href=png
 el('portrait').showModal()
}
el('closePortrait').onclick=()=>el('portrait').close()
el('portrait').onclick=e=>{if(e.target===el('portrait'))el('portrait').close()}
el('saveArt').onclick=el('saveAgain').onclick=save
el('copyArt').onclick=async()=>{try{await navigator.clipboard.writeText(el('brief').value);notice('Mensagem copiada. Cole no Direct e anexe a prévia.')}catch{el('brief').select();notice('Copie o texto selecionado e cole no Direct.')}}
let tilted=false,big=false,drag=null
function turn(x=0,y=0){wood.style.setProperty('--x',x+'deg');wood.style.setProperty('--y',y+'deg')}
function reset(){
 tilted=false;big=false;turn();stage.classList.remove('big');obj.style.translate='0px 0px'
 el('tilt').setAttribute('aria-pressed',false);el('magnify').setAttribute('aria-pressed',false);el('magnify').textContent='＋ Ampliar'
}
el('tilt').onclick=()=>{const t=!tilted;reset();tilted=t;el('tilt').setAttribute('aria-pressed',t);if(t)turn(13,-28)}
el('magnify').onclick=()=>{const z=!big;reset();big=z;stage.classList.toggle('big',z);el('magnify').setAttribute('aria-pressed',z);el('magnify').textContent=z?'− Reduzir':'＋ Ampliar'}
obj.onpointerdown=e=>{obj.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,...obj.style.translate.split(' ').map(parseFloat)]}
obj.onpointermove=e=>{
 if(!drag)return
 const clamp=(n,m)=>Math.max(-m,Math.min(m,n))
 let dx=e.clientX-drag[0],dy=e.clientY-drag[1]
 if(big){let m=obj.clientWidth*.39;obj.style.translate=clamp(dx+(drag[2]||0),m)+'px '+clamp(dy+(drag[3]||0),m)+'px'}
 else turn(clamp(-dy*.2,30),clamp(dx*.25,37))
}
obj.onlostpointercapture=()=>{drag=null;if(!big)turn(tilted?13:0,tilted?-28:0)}
el('leave').onclick=()=>studio.close()
function enter(){
 if(studio.open)return
 studio.showModal();reset();go(step);update();swatches();draw()
 if(document.fonts)Promise.allSettled(fonts.map(f=>document.fonts.load('48px "'+f+'"'))).then(draw)
 if(!reduced&&obj.animate){
 obj.animate([{transform:'rotateY(-67deg) rotateZ(-16deg) scale(.35)',opacity:0},{transform:'rotateY(9deg) rotateZ(3deg) scale(1.03)',opacity:1,offset:.75},{transform:'none'}],{duration:1120,easing:'cubic-bezier(.2,.75,.22,1)'})
 studio.querySelector('.halo').animate([{transform:'scale(.45) rotate(-90deg)',opacity:0},{transform:'scale(1.12)',opacity:1}],{duration:1250})
 for(let i=0;i<28;i++){
 const sp=document.createElement('i'),a=i*2.4
 sp.textContent=i%3?'·':'✦';sp.style.cssText='position:absolute;pointer-events:none;color:#ffe5a0;font-size:18px;text-shadow:0 0 10px #f4c466'
 stage.append(sp)
 const radius=obj.clientWidth*(.52+Math.random()*.18)
 sp.animate([{opacity:0,transform:'translate(0,0)'},{opacity:1,offset:.53},{opacity:0,transform:'translate('+radius*Math.cos(a)+'px,'+radius*Math.sin(a)+'px)'}],{duration:1000+i*18,easing:'ease-out'}).onfinish=()=>sp.remove()
 }
 }
}
el('startStudio').onclick=enter
})()
