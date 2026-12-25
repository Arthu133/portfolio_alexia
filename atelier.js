(()=>{
'use strict'
const el=id=>document.getElementById(id), studio=el('studio'), art=el('fabricPreview'), face=art.getContext('2d'), options=[...studio.querySelectorAll('.options')],tabs=[...studio.querySelectorAll('.steps button')]
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const fonts=['Allura','Great Vibes','Parisienne','Sacramento','Cormorant Garamond','Georgia']
const labels=['Leve','Clássica','Romântica','Manuscrita','Editorial','Tradicional']
const tones=['Verde floresta','Café','Ouro antigo','Vinho','Azul profundo','Rosa antigo','Grafite']
const inks=['#234b35','#714329','#98711e','#85283f','#254767','#a24b58','#393537']
const flowers=['Sem flores','Rosas','Margaridas','Lavandas','Cerejeiras','Jardim misto','Folhagens']
const palettes=['Rosé','Azul-sereno','Lavanda','Terracota','Campestre','Marfim','Rubi','Branco e verde']
const shades=[['#ba586c','#efabb0','#f3cfb5'],['#345e9c','#7fabc6','#f5e7d8'],['#624581','#a58ac0','#d1afd3'],['#ab432e','#d68b51','#f5c491'],['#b43048','#f7bd3a','#548fc1'],['#d6be91','#fff8e5','#f0e0c9'],['#922436','#c83d38','#da6951'],['#fffdf6','#e9e5d7','#fcfcf4']]
const shapes=['Guirlanda','Dois ramos','Arco inferior','Cantos','Topo e base','Laterais','Meia-lua','Diagonal','Ramos de oliveira'],bows=['Sem laço','Laço de cetim'],layouts=['Automática','Uma linha','Duas linhas','Iniciais','Monograma'],motifs=['Sem desenho','Nossa Senhora','Casal de noivos'],dates=['DD.MM.AAAA','DD/MM/AAAA','DD.MM.AA']
const initial={fonts:0,tones:0,blooms:0,palettes:0,shapes:0,bows:0,layouts:0,motifs:0,dates:0,models:0}
let state={...initial},step=0,c=face,seed=1,frame=0
const tau=2*Math.PI,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const circle=(x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=fill;c.fill()}
const path=(d,color,width=1)=>{c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.lineWidth=width;c.stroke(new Path2D(d))}
function at(x,y,ang,scale,fn){c.save();c.translate(x,y);c.rotate(ang);c.scale(scale,scale);fn();c.restore()}
const texture=document.createElement('canvas');texture.width=texture.height=1400
let cloth=-1
function linen(){
 if(cloth===-1){
 cloth=0;c=texture.getContext('2d');seed=377
 circle(700,700,700,'#693c1a')
 let wood=c.createLinearGradient(0,0,1200,1300)
 ;['#a5662e','#f4cc8e','#b67538','#e8b97a','#905127'].forEach((v,i)=>wood.addColorStop(i/4,v))
 circle(700,700,697,wood)
 for(let i=0;i<1450;i++){
  c.beginPath();let a=rand()*tau;c.arc(700,700,657+rand()*39,a,a+rand()*.28);c.strokeStyle=rand()>.44?'#5e32121e':'#ffedbb3d';c.lineWidth=rand()*2;c.stroke()
 }
 circle(700,700,660,'#75401e');circle(700,700,655,'#eee3cd')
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
function vines(){
 const pairs=[[[270,1],[90,1]],[[0,1],[180,1]],[[180,1]],[[230,1],[50,1]],[[135,1],[45,1]]][state.shapes-4]
 const color=shades[state.palettes],a=state.shapes===6?53:state.shapes===8?39:36
 const point=t=>[510*Math.cos(t),510*Math.sin(t)]
 for(const [deg] of pairs){
  let start=(deg-a)*Math.PI/180,end=(deg+a)*Math.PI/180
  c.beginPath();c.arc(0,0,510,start,end);c.lineWidth=4;c.strokeStyle='#596438';c.stroke()
  for(let j=0;j<18;j++){
   let t=start+(end-start)*j/17,dir=j<9?-1:1
   at(...point(t),t+(dir===1?Math.PI:0)+(j%2?.54:-.64),.67+.27*Math.sin(j*.63)**2,()=>{
    satin(74,14,j%3?'#748657':'#536c3b')
    if(j%3===0){path('M0 0L-26 -49','#637141',2);circle(-26,-50,8,'#fdf8df')}
   })
  }
  if(state.blooms!==6){
   let n=state.shapes===6?9:state.shapes===8?4:5
   for(let i=0;i<n;i++){
    let frac=i/(n-1),t=start+(end-start)*(.14+.72*frac)
    at(...point(t),t+1.55,(.69+.53*Math.sin(frac*Math.PI))*(n>6?.84:1),()=>{c.translate(i%2?18:-13,0);bloom(state.blooms,color[i%3])})
   }
  }
 }
}
function central(){
 if(!state.motifs)return
 at(0,-235,0,.95,()=>{
 const thread=d=>{path(d,'#54341936',8);path(d,inks[state.tones],5);c.save();c.setLineDash([5,5]);path(d,'#fff5cd88',1.4);c.restore()}
 if(state.motifs===1){
  thread('M-24 -133L-43 -165L-14 -155L0 -178L14 -155L43 -165L24 -133Z M-23 -133Q-54 -94 0 -66Q54 -94 23 -133 M-28 -131Q-79 -102 -140 119Q-57 110 0 151Q57 110 140 119Q79 -102 28 -131 M-72 -66Q0 14 72 -66 M-75 122Q-26 10 0 -58Q26 10 75 122 M0 -177V-203M-12 -193H12 M-92 51Q-128 11 -88 5Q-65 13 -92 51 M92 51Q128 11 88 5Q65 13 92 51')
  for(let y=12;y<=116;y+=21)circle(0,y,4,inks[state.tones])
 }else{
  thread('M-82 -94C-136 -85 -121 -160 -79 -155C-32 -151 -43 -99 -63 -94L-60 -75Q-23 -65 -17 -25L-4 8L-30 22L-54 -22L-39 -4Q-49 24 -42 37L-12 136Q-81 169 -163 130Q-128 80 -113 19L-115 -31L-138 16L-156 7Q-137 -72 -96 -75Z M-82 -94Q-120 -100 -118 -125Q-159 -72 -164 -6L-137 -42 M-111 19Q-85 25 -45 20 M-99 -75L-79 -49L-59 -75 M-81 26L-104 135 M-69 29L-51 133')
  thread('M64 -103C32 -133 60 -184 89 -171Q134 -163 108 -104L110 -89L149 -71Q160 -58 166 18L147 24L124 -42L131 19L139 144L100 144L82 39L66 144L30 144L38 20L37 -39L19 9L0 5Q9 -62 21 -72L62 -89Z M62 -89L84 -36L110 -89 M82 -36L84 17M39 17L130 17 M61 -103Q82 -92 110 -104 M36 -79L63 -38L51 -34L81 9L116 -39L106 -42L127 -80')
  thread('M0 -56C-37 -84 -12 -96 0 -79C16 -95 33 -80 0 -56Z')
 }
 })
}
function inscription(){
 const t=el('verse').value.trim()
 if(!t)return
 c.save();c.font='italic 39px Georgia';let r=603
 const glyphs=Array.from(t),widths=glyphs.map(x=>c.measureText(x).width+1.4)
 let w=widths.reduce((a,b)=>a+b,0),scale=Math.min(1,2.86*r/w),angle=-w*scale/(2*r)
 glyphs.forEach((ch,i)=>{let arc=widths[i]*scale/r;angle+=arc/2;at(r*Math.sin(angle),-r*Math.cos(angle),angle,scale,()=>{c.fillStyle=inks[state.tones];c.fillText(ch,0,0)});angle+=arc/2})
 c.restore()
}
function garden(){
 if(!state.blooms)return
 if(el('verse').value.trim())c.scale(.89,.89)
 if(state.shapes>=4){vines();return}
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
 if(state.blooms!==6)for(let i=0;i<n;i++)at(0,0,start*Math.PI/180+(i+.5)*d,1,()=>at(i%2?542:520,0,1.57+rand()*.5-.25,i%3===0?1.29:.9,()=>bloom(state.blooms,shades[state.palettes][i%3])))
 }
}
function ribbon(){
 if(!state.bows)return
 at(0,state.motifs?330:270,0,state.motifs?.66:.84,()=>{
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
const date=()=>{let d=el('wedDate').value.split('-').reverse();if(!d[0])return '';if(state.dates===2)d[2]=d[2].slice(-2);return d.join(state.dates===1?'/':'.')}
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
 linen();c.save();c.translate(700,700);c.save();garden();c.restore();c.textAlign='center';central();inscription()
 const initials=state.layouts>=3,mono=state.layouts===4
 const pair=names().map(s=>initials?Array.from(s)[0].toUpperCase():s)
 const and=el('between').value,txt=pair.join(' '+and+' '),font=fonts[state.fonts],fs=state.fonts<4?141:102
 const two=pair.length===2&&(state.layouts===2||(!state.layouts&&txt.length>19))
 const fig=state.motifs>0,verse=el('verse').value.trim()
 const mid=fig?104:(date()?-48:0)-(state.bows?55:0)
 const max=verse?715:810
 if(mono&&txt){
  pair.forEach((s,i)=>at(pair.length===1?0:(i?75:-75),mid+(pair.length===1?0:(i?30:-30)),0,1,()=>stitch(s,0,fig?125:195,font,177)))
 }else if(two){
  const gap=fig?67:95
  stitch(pair[0],mid-gap,fig?86:fs*.88,font,verse?522:604)
  stitch(and,mid,fig?35:47,'Georgia',120)
  stitch(pair[1],mid+gap,fig?86:fs*.88,font,verse?589:680)
 }else if(txt)stitch(txt,mid,initials?158:fs,font,max)
 if(date())stitch(date(),fig?(two?247:222):txt?mid+(two?218:mono?191:150):0,fig?40:47,'Georgia',530)
 ribbon();c.restore()
}
const stage=studio.querySelector('.velvet'),obj=studio.querySelector('.object3d'),wood=studio.querySelector('.bamboo'),sheet=studio.querySelector('.sheet')
for(let i=1;i<=13;i++){const side=document.createElement('i');side.className='edgeRing';side.style.transform='translateZ(-'+i+'px)';wood.prepend(side)}
const originals=[
 [null,'Do zero',{}],
 [35,'Oliveira em diagonal',{fonts:1,tones:1,blooms:6,shapes:7,bows:1}],
 [12,'Iniciais com coração',{fonts:4,tones:1,blooms:4,palettes:1,shapes:8,bows:1,layouts:3},'♡'],
 [10,'Azul e poesia',{fonts:0,tones:2,blooms:1,palettes:1,shapes:4,bows:1},'e'],
 [15,'Meia-lua de rosas',{fonts:2,tones:1,blooms:1,palettes:6,shapes:6,bows:1,layouts:2}],
 [16,'Nossa Senhora',{fonts:0,tones:6,blooms:1,palettes:6,shapes:5,bows:1,layouts:2,motifs:1,dates:1},'♡'],
 [19,'Noivos em traço',{fonts:4,tones:6,blooms:2,palettes:1,shapes:5,bows:1,motifs:2}],
 [18,'Monograma verde',{fonts:4,tones:0,blooms:2,palettes:4,shapes:8,bows:1,layouts:4,dates:2}],
 [29,'Rosas brancas',{fonts:5,tones:0,blooms:1,palettes:7,shapes:4,bows:1}],
 [31,'Jardim pastel',{fonts:2,tones:0,blooms:5,palettes:2,shapes:4,bows:1}],
 [7,'Iniciais douradas',{fonts:4,tones:2,blooms:4,palettes:0,shapes:4,bows:1,layouts:3},'e'],
 [33,'Monograma em branco',{fonts:1,tones:0,blooms:4,palettes:7,shapes:0,layouts:4}]
]
originals.forEach(([id,title,settings,join],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<b>'+(id?'<img alt="" loading="lazy" src="'+id+'.jpg">':'<i>+</i>')+'</b>'+title
 b.onclick=()=>{
 state={...initial,...settings,models:i};el('between').value=join||'&'
 reset();swatches();update()
 if(!reduced&&art.animate)art.animate([{opacity:.48,transform:'translateZ(1px) rotate(-4deg)'},{opacity:1,transform:'translateZ(1px)'}],{duration:380})
 }
 el('models').append(b)
})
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
 if(i!==6)bloom(i,shades[state.palettes][0])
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
 if(k==='palettes'&&state.blooms===6)state.blooms=1
 state[k]=i
 if(k==='palettes')swatches()
 update()
 if(!reduced&&art.animate)art.animate([{filter:'brightness(1.09)'},{filter:'brightness(1)'}],{duration:400})
 }
 el(k).append(b)
 })
}
group('fonts',labels);group('tones',tones);group('blooms',flowers);group('palettes',palettes);group('shapes',shapes);group('motifs',motifs);group('dates',dates);group('bows',bows);group('layouts',layouts)
function message(){
 let data=['Nomes: '+(names().join(' '+el('between').value+' ')||'a definir'),date()?'Data: '+date():'','Letra: '+labels[state.fonts]+' ('+fonts[state.fonts]+')','Linha: '+tones[state.tones],'Tecido: Linho natural',state.models?'Inspiração: '+originals[state.models][1]:'',state.motifs?'Desenho: '+motifs[state.motifs]:'',el('verse').value.trim()?'Frase: '+el('verse').value.trim():'',state.blooms?'Flores: '+[flowers[state.blooms],palettes[state.palettes],shapes[state.shapes]].join(' · '):'Sem flores','Disposição: '+layouts[state.layouts],bows[state.bows]]
 return 'Oi, Aléxia! Montei uma prévia do meu bordado de casamento no site.\n'+data.filter(Boolean).join('\n')+'\nPode me passar um orçamento e o prazo?'
}
function go(n){
 step=n;options.forEach((d,i)=>d.hidden=i!==n);tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 el('prevStep').hidden=!n;el('nextStep').hidden=n===4;el('sendArt').hidden=n!==4
 el('nextStep').textContent=['Personalizar nomes →','Escolher flores →','Ver acabamentos →','Pedir orçamento →'][n]||''
 if(n===4)el('brief').value=message()
 sheet.scrollTop=0;el('studioNotice').textContent=''
 if(!reduced&&sheet.animate)options[n].animate([{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:280})
}
tabs.forEach((b,i)=>b.onclick=()=>go(i))
el('prevStep').onclick=()=>go(step-1)
el('nextStep').onclick=()=>go(step+1)
for(let id of ['bride','groom','between','verse','wedDate'])el(id).oninput=update
el('clearPiece').onclick=()=>{
 if(el('clearPiece').textContent==='Limpar bastidor'){el('clearPiece').textContent='Confirmar limpeza?';return}
 state={...initial};for(let id of ['bride','groom','verse','wedDate'])el(id).value=''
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
