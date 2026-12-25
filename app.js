const $=s=>document.querySelector(s), cats=['Todos','Retratos','Casamento','Maternidade','Fé','Flores','Especiais','Pets']
const pieces=[
[36,1,'Três gerações'],[35,2,'Graciela e Bruno'],[43,3,'Aurora'],[34,7,'Jade e Aurora'],[9,5,'Buquê silvestre'],[28,4,'Manto de flores'],
[24,1,'Pedido de casamento'],[0,3,'Olívia'],[18,2,'Laço verde'],[2,1,'A dois'],[5,4,'Miniaturas de santos'],[26,3,'Jardim colorido'],[30,1,'A dois na cachoeira'],[10,2,'Flores azuis'],[32,1,'Retrato em linhas'],[23,6,'Dois cisnes'],[1,4,'Santos no bastidor'],[3,6,'Porta-retrato floral'],[42,1,'Abraço em traços'],[7,2,'Iniciais com rosas'],[4,6,'Miniaturas de Natal'],[19,2,'Silhueta dos noivos'],[11,4,'Nossa Senhora'],[38,1,'Retrato de chapéu'],[29,2,'Brenda e Gustavo'],[40,6,'Paixão pelo Galo'],[13,2,'Gabryella e Brendon'],[20,4,'Santuário'],[33,2,'Monograma em branco'],[37,1,'Retrato em moldura'],[16,4,'Flores e devoção'],[31,2,'Flores em tons pastel'],[8,4,'Pequena devoção'],[41,1,'Retrato em contorno'],[25,2,'Iniciais e folhagens'],[22,4,'Devoção em traços'],[39,2,'Ramos verdes'],[21,4,'Sagrada Família'],[12,2,'Iniciais douradas'],[27,4,'Rosas vermelhas'],[15,2,'Flores de canto'],[17,4,'Bênção em flores'],[6,4,'Alegrem-se na esperança']]
const slides=[[9,126,-17.6,-43.7],[36,204,-58.8,-96.5],[43,180,-39,-62.5],[35,186,-50.5,-81],[34,172,-48,-76]]
let hero=0,filter=0,limit=9,group=[],pos=0
const hoop=$('.hoop'),dlg=$('dialog'),msg=$('textarea')
function slide(d){
hero=(hero+d+slides.length)%slides.length
const [id,w,x,y]=slides[hero],img=$('.fabric img')
img.src=id+'.jpg';img.alt=$('.show em').textContent=pieces.find(a=>a[0]==id)[2]
motion(hoop,[{transform:"rotateY(-34deg) scale(.92)"},{transform:"rotateY(0) scale(1)"}],550);Object.assign(img.style,{width:w+'%',left:x+'%',top:y+'%'})
}
function arrows(sel,fn){document.querySelectorAll(sel+' .controls button').forEach((b,i)=>b.onclick=()=>fn(i?1:-1))}
arrows('.show',slide)
hoop.onclick=()=>openPiece(slides[hero][0],slides.map(s=>pieces.find(p=>p[0]==s[0])))
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
hoop.onpointermove=e=>{const r=$('.scene').getBoundingClientRect();hoop.style.transform='rotateX('+(0.5-(e.clientY-r.y)/r.height)*17+'deg) rotateY('+((e.clientX-r.x)/r.width-.5)*17+'deg)'}
hoop.onpointerleave=hoop.onpointerup=()=>hoop.style.transform=''
}
let branches=''
for(let j of [0,180]){
branches+='<g transform="rotate('+j+' 250 250)" fill="none" stroke="currentColor" stroke-width="1.15"><path d="M345 34 Q480 100 486 250"/>'
for(let k=0;k<10;k++){
let t=k/10,x=345+270*t-129*t*t,y=34+132*t+84*t*t
branches+='<g transform="translate('+x+' '+y+') rotate('+(26+k*6)+') scale('+(0.65+.32*Math.sin(k*.36))+')"><path d="M0 0Q-22 -3 -33 -24Q-5 -20 0 0ZM0 0L-23 -17 M-9 0Q-24 14 -41 10Q-26 -3 -9 0ZM-9 0L-32 8"/>'+(k%3?'':'<circle cx="-12" cy="-23" r="3" fill="currentColor"/>')+'</g>'
}
branches+='</g>'}
$('#sprigs').innerHTML=branches
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);$('#copy').textContent='Mensagem copiada ✓'}catch{msg.select();$('#copy').textContent='Selecione e copie'}}

const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
function motion(el,frames,duration=450,delay=0){
 if(!reduced&&el.animate)el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.18,.75,.25,1)'})
}
const extra={1:[37,34],2:[11,16,17,20,21,22,24,27,37],5:[0,3,7,10,15,16,17,26,27,28,31,35,43],6:[5,8]}
const order=[0,7,2,1,3,4,5,6],covers=[9,36,35,43,28,9,40,34]
const listFor=i=>pieces.filter(([id,c])=>!i||c===i||extra[i]?.includes(id))
const filters=$('#filters'),grid=$('#grid'),lens=$('#lens'),large=$('#lens img'),thumbs=$('#thumbs')
const source=id=>id+'.jpg'
order.forEach(i=>{
 let b=document.createElement('button')
 b.dataset.id=i
 b.innerHTML='<div>'+(i?'<img alt="" src="'+source(covers[i])+'">':'<svg><use href="#fairy"/></svg>')+'</div><strong>'+cats[i]+'</strong>'
 b.onclick=()=>{filter=i;limit=9;render();$('#result').scrollIntoView({block:'start'})}
 filters.append(b)
})
$('#back').onclick=()=>{$('#bordados').scrollIntoView();filters.querySelector('[aria-pressed=true]').focus({preventScroll:true})}
function render(more=false){
 document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.id===filter))
 const list=listFor(filter),start=more?grid.children.length:0
 if(!more)grid.replaceChildren()
 $('#result h3').innerHTML=(filter?cats[filter]:'Todos os bordados')+' <small>'+list.length+(list.length===1?' peça':' peças')+'</small>'
 list.slice(start,limit).forEach(([id,c,name],k)=>{
 let b=document.createElement('button')
 b.innerHTML='<div><img loading="lazy" src="'+source(id)+'" alt="Bordado · '+cats[c]+'"><span>Ver detalhes ＋</span></div>'+name+'<span>↗</span>'
 b.onclick=()=>openPiece(id,list,b.querySelector('img'))
 grid.append(b)
 motion(b,[{opacity:0,transform:'translateY(26px) rotateX(-8deg)'},{opacity:1,transform:'none'}],510,k*45)
 })
 $('#more').hidden=limit>=list.length
 if(more)grid.children[start]?.focus()
}
$('#more').onclick=()=>{limit+=9;render(true)}
function openPiece(id,list,origin=hoop){
 group=list;pos=list.findIndex(p=>p[0]===id)
 const r=origin.getBoundingClientRect()
 thumbs.replaceChildren()
 group.forEach(([n,c,name],i)=>{
 let t=document.createElement('button')
 t.setAttribute('aria-label',name);t.innerHTML='<img loading="lazy" src="'+source(n)+'" alt="">'
 t.onclick=()=>detail(i-pos);thumbs.append(t)
 })
 dlg.showModal();detail(0)
 const end=lens.getBoundingClientRect()
 motion(lens,[{transform:'translate('+(r.x+r.width/2-end.x-end.width/2)+'px,'+(r.y+r.height/2-end.y-end.height/2)+'px) scale('+Math.min(.9,r.width/end.width)+')',clipPath:'circle(35%)',opacity:.45},{transform:'none',clipPath:'circle(80%)',opacity:1}],600)
 motion($('.detail>div:last-child'),[{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],410,140)
}
function detail(d){
 pos=(pos+group.length+d)%group.length
 let [id,c,name]=group[pos]
 zoom(false)
 large.src=source(id);large.alt=$('.detail h2').textContent=name
 $('.detail small').textContent=cats[c];$('.detail em').textContent=(pos+1)+' de '+group.length
 msg.value='Oi, Aléxia! Vi o bordado “'+name+'” no seu portfólio e queria encomendar algo nesse estilo. Pode me contar os valores e prazos?'
 $('#copy').textContent='Copiar mensagem';dlg.scrollTop=0
 for(const b of dlg.querySelectorAll('.controls button'))b.hidden=group.length===1
 thumbs.hidden=group.length===1
 Array.from(thumbs.children).forEach((t,i)=>t.setAttribute('aria-current',i===pos))
 const active=thumbs.children[pos]
 thumbs.scrollLeft=active.offsetLeft+active.offsetWidth/2-thumbs.clientWidth/2
 if(d)motion(large,[{opacity:.4,transform:'translateX('+Math.sign(d)*45+'px) scale(.96)'},{opacity:1,transform:'none'}])
}
function zoom(on){
 lens.classList.toggle('zoom',on);lens.setAttribute('aria-pressed',on)
 lens.setAttribute('aria-label',on?'Reduzir foto':'Ampliar foto')
 $('#lens span').textContent=on?'− Reduzir':'＋ Ampliar'
 large.style.transformOrigin='center'
}
function pan(e){
 let r=lens.getBoundingClientRect()
 large.style.transformOrigin=((e.clientX-r.x)/r.width*100)+'% '+((e.clientY-r.y)/r.height*100)+'%'
}
let touch,swiped=false
lens.onclick=e=>{if(swiped){swiped=false;return}zoom(!lens.classList.contains('zoom'));if(e.detail&&lens.classList.contains('zoom'))pan(e)}
lens.onpointerdown=e=>{touch=e.clientX;swiped=false;lens.setPointerCapture(e.pointerId)}
lens.onpointermove=e=>{if(lens.classList.contains('zoom'))pan(e)}
lens.onpointerup=e=>{if(!lens.classList.contains('zoom')&&Math.abs(e.clientX-touch)>50&&group.length>1){swiped=true;detail(e.clientX<touch?1:-1)}}
$('#close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
arrows('.detail',detail)
dlg.onkeydown=e=>{if(e.target!==msg&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();detail(e.key=='ArrowLeft'?-1:1)}}
render()
if(!reduced){
 for(let i=0;i<22;i++){
 const dot=document.createElement('span'),angle=i*2.4,r=45+Math.random()*11
 dot.style.cssText='left:'+(50+r*Math.cos(angle))+'%;top:'+(50+r*Math.sin(angle))+'%;animation-delay:'+(i*.137-3)+'s'
 $('#dust').append(dot)
 }
 const wait=document.documentElement.classList.contains("magic")?1540:0
 motion(hoop,[{opacity:0,transform:'rotateY(-67deg) rotateZ(-15deg) scale(.67)'},{opacity:1,transform:'rotateY(6deg) rotateZ(3deg) scale(1.03)',offset:.78},{transform:'none'}],1350,wait)
 motion($('.orbit'),[{opacity:0,transform:'rotate(-60deg) scale(.75)'},{opacity:1,transform:'none'}],1550,wait)
 motion($('.thread path'),[{strokeDashoffset:220,opacity:0},{strokeDashoffset:0,opacity:1}],2200,wait)
 document.querySelectorAll('.intro>*').forEach((e,i)=>motion(e,[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],720,wait+70+i*95))
}


;(()=>{
 const root=document.documentElement,overlay=$('#encanto'),page=$('main'),canvas=$('#glitter'),ctx=canvas.getContext('2d')
 const spirit=$('#spirit'),svg=$('#spirit svg'),veil=$('#veil'),arm=$('#cast'),wings=$('#flutter'),flight=$('#fairyFlight'),skip=$('#skip')
 let raf=0,guard,playing=false,particles=[],last,started,returnTo
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)}
 function finish(){
  if(!playing)return
  playing=false
  cancelAnimationFrame(raf);clearTimeout(guard);clearTimeout(window.introGuard)
  root.classList.remove('magic');page.inert=false
  if(document.activeElement===skip)(returnTo||$('.brand')).focus({preventScroll:true})
 }
 function play(replay=false){
  if(playing||reduced||!ctx){root.classList.remove('magic');return}
  overlay.style.pointerEvents="auto";playing=true;returnTo=replay?$('#replay'):null
  root.classList.add('magic');page.inert=true
  guard=setTimeout(finish,4600)
  if(replay)skip.focus({preventScroll:true})
  let W=overlay.clientWidth,H=overlay.clientHeight,d=Math.min(devicePixelRatio||1,2)
  canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0)
  let rect=svg.getBoundingClientRect(),s=rect.width/300
  const glow=ctx.createRadialGradient(0,0,0,0,0,1)
  glow.addColorStop(0,'#fffce7');glow.addColorStop(.17,'#ffedafcc');glow.addColorStop(.5,'#ffcf6c42');glow.addColorStop(1,'#ffbf4600')
  function shine(x,y,r,a,star){
   ctx.save();ctx.translate(x,y);ctx.scale(r,r);ctx.globalAlpha=clamp(a);ctx.fillStyle=glow;ctx.fillRect(-1,-1,2,2)
   if(star){ctx.fillStyle='#fff8cf';ctx.beginPath();ctx.moveTo(0,-.73);ctx.quadraticCurveTo(.04,-.04,.5,0);ctx.quadraticCurveTo(.04,.04,0,.73);ctx.quadraticCurveTo(-.04,.04,-.5,0);ctx.quadraticCurveTo(-.04,-.04,0,-.73);ctx.fill()}
   ctx.restore()
  }
  started=performance.now();particles=[];last=0
  function point(t){
   let angle=-56*ease((t-280)/530)+88*ease((t-810)/550)-13*ease((t-1360)/440)
   let bob=8-15*ease(t/880)+9*ease((t-880)/760)
   let rad=angle*Math.PI/180
   return {x:rect.left+s*(157+78*Math.cos(rad)+60*Math.sin(rad)),y:rect.top+s*(99+bob+78*Math.sin(rad)-60*Math.cos(rad)),angle,bob}
  }
  function frame(now){
   if(!playing)return
   try{
    let t=now-started
    if(t>=3350){finish();return}
    if(W!==overlay.clientWidth||H!==overlay.clientHeight){
     W=overlay.clientWidth;H=overlay.clientHeight
     canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);particles=[]
    }
    rect=svg.getBoundingClientRect();s=rect.width/300
    let p=point(t),fade=1-ease((t-1490)/1220),appear=ease(t/480)
    veil.style.opacity=1-ease((t-1440)/1120)
    spirit.style.opacity=appear*(1-ease((t-1400)/540))
    skip.style.opacity=fade
    if(t>=2520){page.inert=false;overlay.style.pointerEvents="none"}
    arm.setAttribute('transform','rotate('+p.angle+' 157 99)')
    flight.setAttribute('transform','translate(0 '+p.bob+')')
    wings.setAttribute('transform','translate(141 118) scale('+(.84+.16*Math.cos(t*.014))+' 1) translate(-141 -118)')
    ctx.clearRect(0,0,W,H)
    shine(p.x,p.y,25+48*Math.exp(-(((t-1270)/185)**2)),appear*fade,true)
    for(let n=last;n<t;n+=7){
     if(n<550||n>1610)continue
     const q=point(n),burst=n>1090&&n<1390
     for(let i=0;i<(burst?5:1);i++){
      let u=Math.random(),speed=burst?Math.min(800,W*.74):92
      particles.push({t:n,x:q.x,y:q.y,vx:(Math.random()-.62)*speed,vy:Math.random()*150-105,r:2+u*u*11,life:850+Math.random()*1120,phase:Math.random()*6,star:u>.82})
     }
    }
    last=t
    for(const a of particles){
     let age=t-a.t,k=age/1000
     if(age>a.life)continue
     let x=a.x+a.vx*k+Math.sin(k*6+a.phase)*k*18,y=a.y+a.vy*k+H*.31*k*k
     shine(x,y,a.r,(1-ease(age/a.life))*(.73+.27*Math.cos(k*10+a.phase))*(1-ease((t-2770)/570)),a.star)
    }
    raf=requestAnimationFrame(frame)
   }catch(err){finish();console.error(err)}
  }
  frame(started)
 }
 function bypass(){
  if(!playing)return
  finish()
  for(const el of document.querySelectorAll('.intro>*,.hoop,.orbit,.thread path')){
   for(const anim of el.getAnimations())if(anim.playState!=='finished'&&anim.effect.getTiming().iterations===1)anim.finish()
  }
 }
 skip.onclick=bypass
 document.addEventListener('keydown',e=>{if(playing&&e.key==='Escape')bypass()})
 window.addEventListener('pagehide',finish)
 window.addEventListener('orientationchange',finish)
 $('#replay').onclick=()=>play(true)
 if(root.classList.contains('magic'))play()
})()
