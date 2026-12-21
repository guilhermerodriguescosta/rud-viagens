const main=document.querySelector('main'), pick=document.querySelector('select');
const root='../../../../../../../';
const year=Number(new Intl.DateTimeFormat('pt-BR',{year:'numeric',timeZone:'America/Sao_Paulo'}).format(new Date()));
const season=year+'/'+(year+1);
const companies=RUD_CATALOG.cruiseCompanies;
const [V,D,C]=['MSC Virtuosa','MSC Divina','Costa Diadema'];
const onboard={
  [V]:['Galleria Virtuosa, um passeio coberto com lojas e restaurantes.',7],
  [D]:['Garden Pool, uma piscina na popa com vista para o mar.',3],
  [C]:['Bares e restaurantes para explorar entre as escalas.',3]
};
const sample=[
  [V,3,'Búzios','Búzios'],[D,3,'Búzios','Búzios'],
  [V,7,'Búzios|Salvador|Maceió','Costa do Nordeste'],
  [C,7,'Buenos Aires|Montevidéu|Itajaí','Rio da Prata']
];
const trips=year!==2026?[]:companies.flatMap(co=>co.routes.flatMap(r=>{
  const match=sample.find(([s,n,p])=>s===r.ship && n===r.nights && r.ports.join('|')==='Santos|'+p+'|Santos');
  return match?[{...r,co,title:match[3]}]:[];
}));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const photo=(s,i=0)=>RUD_CRUISE_PHOTOS.ships[s][i].replace('../',root);
const img=(src,alt='')=>'<img src="'+esc(src)+'" alt="'+esc(alt)+'">';
function whatsapp(co){
  const rotulo=co?'Orçamento • '+co.name:'Falar com a Rud';
  const mensagem=co?'Olá! Quero um orçamento de cruzeiro da '+co.name+'.':'Olá! Quero orientação sobre cruzeiros.';
  const {href}=RUD_CONTATO.compor({assunto:'cruzeiros',mensagem,rotulo});
  return href?'<a class="wa" target="_blank" rel="noopener" href="'+esc(href)+'">'+esc(rotulo)+' ↗</a>':'Contato indisponível';
}
const unique=a=>[...new Set(a)];
function card(key,list,byRoute){
  const ship=list[0].ship;
  const cover=byRoute && key==='Búzios'?'buzios.jpg':photo(ship);
  const rows=list.map(r=>'<section><small>'+r.nights+' noites · '+esc(r.co.name)+'</small><h4>'+
    esc(byRoute?r.ship:r.title)+'</h4><p>'+esc(r.ports.join(' → '))+'</p>'+
    (r.ship===V&&r.nights===3?'<p>Saída já realizada em dezembro de 2026. Consulte novas datas.</p>':'')+
    (byRoute?board(r.ship):'')+'</section>').join('');
  return '<article>'+img(cover)+'<div><small>Santos · '+season+'</small><h3>'+esc(key)+'</h3>'+rows+
    (byRoute?'':board(ship))+unique(list.map(r=>r.co)).map(whatsapp).join('')+'</div></article>';
}
function board(s){
  const [description,i]=onboard[s];
  return '<details><summary>A bordo do '+esc(s)+'</summary><p>'+description+'</p><img loading="lazy" data-photo="'+esc(photo(s,i))+'" alt="'+esc(description.split(',')[0])+'"></details>';
}
function cards(list,route){
  const field=route?'title':'ship';
  return '<div class="cards">'+unique(list.map(item=>item[field])).map(k=>card(k,list.filter(r=>r[field]===k),route)).join('')+'</div>';
}
const titles=['Qual navio combina com você?','Para onde vamos navegar?','O mar visto de outro jeito.','Três caminhos pelo Atlântico','Escolha sua companhia'];
const sub=['Conheça a vida a bordo e veja onde cada navio pode levar você.','Compare as paradas e descubra quais navios fazem cada viagem.','Escolha seu navio pela experiência que quer viver a bordo.','De uma escapada em Búzios a uma semana entre capitais do Prata.','Explore os navios e as rotas de cada frota.'];
function render(i){
  pick.selectedIndex=i;
  document.body.className='v'+i;
  main.onclick=null;
  document.title=pick.value+' | Rud Viagens';
  if(i>=5){explore(i);return}
  const route=i===1||i===3;
  const kind=i===4?'companhias':route?'roteiros':'navios';
  const cover=['virtuosa.jpg','buzios.jpg',photo(D),'buzios.jpg'][i];
  const empty='<p>Sem saídas confirmadas nesta seleção. Consulte a Rud.</p>';
  const label='Santos, SP  /  '+season;
  const panels=companies.map((co,j)=>'<a class="panel" href="#'+co.id+'">'+img(j?photo(C,1):'virtuosa.jpg')+'<span><small>0'+(j+1)+' / Explorar</small>'+esc(co.name)+' ↘</span></a>').join('');
  const groups=companies.map(co=>{
    const list=trips.filter(r=>r.co===co);
    if(list.length&&i!==4)return '';
    return '<section id="'+co.id+'"><h2>'+esc(co.name)+'</h2>'+(list.length?cards(list,false):empty)+'</section>';
  }).join('');
  main.innerHTML='<header><a href="'+root+'index.html">'+img(root+'assets/logo-rud-instagram.jpg')+'RUD <b>VIAGENS</b></a><a href="#guia">Primeiro cruzeiro?</a>'+whatsapp()+'</header>'+
    '<div class="hero">'+(cover?img(cover):'')+'<div><small>CRUZEIROS &nbsp; / &nbsp; '+label+'</small><h1>'+(!trips.length?'Cruzeiros de Santos':i===3 && unique(trips.map(r=>r.title)).length!==3?'Caminhos pelo Atlântico':titles[i])+'</h1><p>'+(!trips.length?'Consulte a programação da nova temporada.':sub[i])+'</p>'+
    (i===4?'':'<a class="cta" href="#opcoes">Ver '+kind+' ↓</a>')+'</div></div>'+
    (i===4?'<div class="panels">'+panels+'</div>':'')+
    '<div class="wrap"><details id="guia"><summary>Primeiro cruzeiro? Veja como escolher</summary><p>Compare quantas noites cabem nas suas férias e quais portos você quer conhecer. Nos dias de navegação, pense no que prefere fazer a bordo. Pergunte à Rud sobre cabines, documentos e o que a tarifa inclui.</p>'+whatsapp()+'</details>'+
    '<div id="opcoes"><small>Embarque em Santos · '+season+'</small><h2>Explore os '+kind+'</h2><p>Exemplos da temporada. Confirme datas e disponibilidade com a Rud.</p>'+
    (i===4?'':cards(trips,route))+groups+'</div><footer>'+whatsapp()+'<a href="#top">Voltar ao início ↑</a></footer></div>';
  if(i===4) main.querySelector('#opcoes h2').textContent='As companhias';
  document.title=pick.value+' | Rud Viagens';
}
main.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.hidden=true},true);
main.addEventListener('toggle',e=>{
  const im=e.target.querySelector('img[data-photo]');
  if(im&&e.target.open&&!im.src)im.src=im.dataset.photo;
},true);
main.addEventListener('click',e=>{
  if(e.target.closest('a[href="#guia"]'))document.querySelector('#guia').open=true;
});
function change(i){
  location.hash='proposta-'+(i+1);
  render(i);
  scrollTo(0,0);
}
function sync(){
  const m=location.hash.match(/^#proposta-([1-8])$/);
  if(m && pick.selectedIndex!==Number(m[1])-1)render(Number(m[1])-1);
}
pick.onchange=()=>change(pick.selectedIndex);
document.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>change((pick.selectedIndex+(i?1:7))%8));
window.addEventListener('hashchange',sync);
render(0);
sync();
