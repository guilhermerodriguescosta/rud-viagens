const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const unique = list => [...new Set(list)];
const photo = (name,index) => RUD_CRUISE_PHOTOS.ships[name]?.[index] || '';
const img = (url,title) => '<img src="'+esc(url)+'" alt="'+esc(title)+'">';

function cruiseContactLink(co, primary=false) {
  const contact = window.RUD_CONTATO?.compor({
    assunto: 'cruzeiros',
    mensagem: co.message ? 'Olá! Quero um orçamento de cruzeiro da '+co.name+'.' : '',
    rotulo: 'Conversar sobre a '+co.name+' no WhatsApp'
  });
  const test = primary ? ' data-testid="contato-cruzeiros-'+esc(co.id)+'"' : '';
  if (!contact?.href) return '<span'+test+'>Atendimento indisponível</span>';
  return '<a class="wa" target="_blank" rel="noopener"'+test+' href="'+esc(contact.href)+'">'+esc(contact.rotulo)+'</a>';
}

function renderCruiseCompanies() {
  if(typeof RUD_CATALOG==='undefined' || typeof RUD_CRUISE_PHOTOS==='undefined' ||
     typeof RUD_CRUISE_PHOTO_DETAILS==='undefined' || typeof cruiseAtlas==='undefined') return;
  const main=document.querySelector('#conteudo');
  const companies=RUD_CATALOG.cruiseCompanies || [];
  const {ships, routes, season, ofShip, ofPort}=cruiseAtlas(companies);
  const places=Object.keys(RUD_CRUISE_PHOTO_DETAILS);
  const hasCredits=places.some(p=>RUD_CRUISE_PHOTO_DETAILS[p].some(f=>f.author));
  const credits=hasCredits?'<a data-testid="galeria-cruzeiros-creditos" href="cruzeiros-creditos.html">Créditos das fotos</a>':'';
  const country=p=>p==='Buenos Aires'?'Argentina':['Punta del Este','Montevidéu'].includes(p)?'Uruguai':'Brasil';
  const portPhoto=(p,i=0)=>RUD_CRUISE_PHOTOS.destinations[p]?.[i] || '';
  const lazy=(url,alt='')=>`<img loading="lazy" src="${esc(url)}" alt="${esc(alt)}">`;
  const shipButton=(s,label=s)=>`<button data-ship="${ships.indexOf(s)}">${esc(label)} ↗</button>`;
  const placeButton=p=>!places.includes(p)?esc(p):`<button data-port="${places.indexOf(p)}">${esc(p)}</button>`;
  const status=r=>r.ship==='MSC Virtuosa'&&r.nights===3?'Saída já realizada em dezembro de 2026':r.note?'Especial de Réveillon · confirmar programação':'Consultar saídas com a Rud';
  function routeList(list,showShip){
    if(!list.length)return '<p>Sem saídas confirmadas para esta temporada. Consulte a Rud.</p>';
    return list.map(r=>`<div class="itinerary cruise-route"><small>${esc(r.nights)} noites · ${season}</small>${showShip?shipButton(r.ship):''}
      <p>Santos → ${r.ports.slice(1,-1).map(placeButton).join(' → ')} → Santos</p><span>${status(r)}</span></div>`).join('');
  }
  const tabs=ships.map(s=>shipButton(s)).join('');
  const gallery=(s,i,label='')=>`<button class="snap" data-testid="cruise-photo-card" data-pic="${ships.indexOf(s)}:${i}" aria-label="Ampliar ${esc(frota[s].fotos[i].t)}">${lazy(photo(s,i))}${label?'<span>'+esc(label)+'</span>':''}</button>`;
  function shipView(s){
    const info=frota[s], co=companies.find(c=>c.ships.some(v=>v.name===s));
    const group=unique(info.fotos.map(f=>f.g));
    return `<small>${esc(co.name)} / ${season}</small><h2>${esc(s)}</h2>
      <div class="mosaic">${[0,...group.slice(1,5).map(g=>info.fotos.find(f=>f.g===g).i)].map((i,n)=>gallery(s,i,n===0?'Ver '+info.fotos.length+' fotos ↗':info.fotos[i].g)).join('')}</div>
      <details class="album"><summary>Explorar os ambientes · ${info.fotos.length} fotos</summary>
      ${group.map(g=>`<h3>${esc(g)}</h3><div class="thumbs">${info.fotos.filter(f=>f.g===g).map(f=>gallery(s,f.i,f.t)).join('')}</div>`).join('')}</details>
      <h3>O que fazer a bordo</h3><div class="perks">${info.destaques.map(d=>`<section><h4>${esc(d.t)}</h4><p>${esc(d.d)}</p></section>`).join('')}</div>
      <p>Algumas atividades podem exigir reserva ou pagamento à parte. <a class="source" href="${esc(info.fonte)}" target="_blank" rel="noopener">Consultar a companhia ↗</a></p>
      <h3>Roteiros de ${esc(s)}</h3>${routeList(ofShip(s),false)}${cruiseContactLink(co)}`;
  }
  function portView(p){
    return `<small>${country(p)} / Escala</small><h2>${esc(p)}</h2>
    <div class="postcards">${RUD_CRUISE_PHOTO_DETAILS[p].map((f,i)=>`<button class="snap" data-land="${places.indexOf(p)}:${i}">${lazy(portPhoto(p,i))}<span>${esc(f.label)}</span></button>`).join('')}</div>
    <p>Inspirações para a parada. Confira o tempo em terra e os passeios disponíveis na sua data.</p>
    <h3>Navios que passam por aqui</h3>${routeList(ofPort(p),true)}${unique(ofPort(p).map(r=>r.co)).map(co=>cruiseContactLink(co)).join(' ')}`;
  }
  const intro=`<small>Santos, SP &nbsp; / &nbsp; ${season}</small>`;
  const atlas=`<section id="atlas">${intro}<h2>Para onde o mar leva você?</h2>
    <p>Dez escalas no Brasil, Uruguai e Argentina. Escolha um lugar para ver as paradas, os navios e as fotos.</p>
    <div class="atlasGrid">${places.map((p,i)=>`<button data-port="${i}">${lazy(portPhoto(p))}<span><small>${country(p)} · ${unique(ofPort(p).map(r=>r.ship)).length} ${unique(ofPort(p).map(r=>r.ship)).length===1?"navio":"navios"}</small>${esc(p)} ↗</span></button>`).join('')}</div>
    <div id="land" tabindex="-1">${portView(places[0])}</div></section>`;

  main.querySelector('#season').textContent='Santos, SP / Temporada '+season;
  if (!routes.length) main.querySelector('#availability').textContent='Sem saídas confirmadas para '+season+'. Consulte a Rud.';
  main.querySelector('.fleetTabs').innerHTML=tabs;
  main.querySelector('#ship').innerHTML=ships.length ? shipView(ships[0]) : '';
  main.querySelector('#destinations').innerHTML=atlas;
  for(const co of companies){
    const slot=document.getElementById(co.id)?.querySelector('[data-cruise-company-content]');
    const names=ships.filter(s=>co.ships.some(v=>v.name===s));
    if(!slot || !names.length) continue;
    const box=document.createElement('div');
    box.setAttribute('data-cruise-company-content','');
    box.innerHTML='<div class="byCompany">'+names.map(s=>shipButton(s)).join('')+'</div>'+cruiseContactLink(co,true);
    slot.replaceWith(box);
  }
  const ship=main.querySelector('#ship'),land=main.querySelector('#land'),dialog=main.querySelector('dialog');
  const active=(sel,id)=>main.querySelectorAll(sel).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===id)));
  active('.fleetTabs button',0);
  active('.atlasGrid button',0);
  let images=[],index=0,owner='',startX;
  function show(n){
    index=(n+images.length)%images.length;
    const [url,title,credit]=images[index];
    const byline = credit?.author && /^https?:/.test(credit.source) && /^https?:/.test(credit.licenseUrl)
      ? ' · <a href="'+esc(credit.source)+'">'+esc(credit.author)+'</a> / <a href="'+esc(credit.licenseUrl)+'">'+esc(credit.license)+'</a>' : '';
    dialog.querySelector('figure').innerHTML=img(url,title)+'<figcaption>'+esc(owner)+' · '+esc(title)+byline+' '+credits+'</figcaption>';
    dialog.querySelector('.step span').textContent=(index+1)+' de '+images.length;
  }
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.querySelectorAll('.step button').forEach((b,i)=>b.onclick=()=>show(index+(i?1:-1)));
  dialog.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))show(index+(e.key==='ArrowLeft'?-1:1))};
  dialog.ontouchstart=e=>startX=e.touches[0].clientX;
  dialog.ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>60)show(index+(dx<0?1:-1))};
  main.onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const {port,ship:id,pic,land:scene}=b.dataset;
    if(id!==undefined||port!==undefined){
      const target=port===undefined?ship:land;
      target.innerHTML=port===undefined?shipView(ships[id]):portView(places[port]);
      active(port===undefined?'.fleetTabs button':'.atlasGrid button',Number(id??port));
      target.focus({preventScroll:true});target.scrollIntoView();
    }else if(pic||scene){
      const [k,n]=(pic||scene).split(':').map(Number);
      owner=pic?ships[k]:places[k];
      images=pic?frota[owner].fotos.map(f=>[photo(owner,f.i),f.t]):RUD_CRUISE_PHOTO_DETAILS[owner].map((f,i)=>[portPhoto(owner,i),f.label,f]);
      show(n);dialog.showModal();
    }
  };
}

document.querySelector('#conteudo').addEventListener('error',event=>{
  if(event.target.tagName!=='IMG')return;
  const warning=document.createElement('span');
  warning.setAttribute('role','status');
  warning.textContent='Foto indisponível.';
  event.target.replaceWith(warning);
},true);
renderCruiseCompanies();
