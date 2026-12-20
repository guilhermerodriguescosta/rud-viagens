const modal=document.querySelector('dialog'), viewer=modal.querySelector('img'), count=modal.querySelector('output')
const photos=[...document.querySelectorAll('.album img')]
let pos=0
function show(n){
 pos=(n+photos.length)%photos.length
 viewer.src=photos[pos].src
 viewer.alt=photos[pos].alt
 count.textContent=(pos+1)+' / '+photos.length
}
document.querySelectorAll('button.pic').forEach(el=>el.onclick=()=>{
 show(photos.findIndex(p=>p.src===el.firstChild.src))
 modal.showModal()
})
modal.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>i===2?modal.close():show(pos+(i?1:-1)))
modal.onkeydown=e=>{
 if(e.key==='ArrowRight')show(pos+1)
 if(e.key==='ArrowLeft')show(pos-1)
}
document.querySelectorAll('.ct').forEach(el=>{
 const c=window.RUD_CONTATO?.compor({assunto:'aventuras',mensagem:'Olá! Quero saber mais sobre uma viagem personalizada para Lençóis Maranhenses.',rotulo:el.textContent})
 if(c?.href)el.href=c.href
 else {el.textContent='Atendimento indisponível';el.classList.remove('pin')}
})
