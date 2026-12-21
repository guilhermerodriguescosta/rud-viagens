function explore(version) {
  const ships=companies.flatMap(co=>co.ships.map(s=>s.name));
  const routes=year===2026?companies.flatMap(co=>co.routes.filter(r=>r.ports[0]==='Santos').map(r=>({...r,co}))):[];
  const places=Object.keys(RUD_CRUISE_PHOTO_DETAILS);
  const country=p=>p==='Buenos Aires'?'Argentina':['Punta del Este','Montevidéu'].includes(p)?'Uruguai':'Brasil';
  const ofShip=s=>routes.filter(r=>r.ship===s);
  const ofPort=p=>routes.filter(r=>r.ports.includes(p));
  const portPhoto=(p,i=0)=>RUD_CRUISE_PHOTOS.destinations[p][i].replace('../',root);
  const lazy=(url,alt='')=>`<img loading="lazy" src="${esc(url)}" alt="${esc(alt)}">`;
  const shipButton=(s,label=s)=>`<button data-ship="${ships.indexOf(s)}">${esc(label)} ↗</button>`;
  const placeButton=p=>`<button data-port="${places.indexOf(p)}">${esc(p)}</button>`;
  const status=r=>r.ship===V&&r.nights===3?'Saída já realizada em dezembro de 2026':r.note?'Especial de Réveillon · confirmar programação':'Consultar saídas com a Rud';
  function routeList(list,showShip){
    if(!list.length)return '<p>Sem saídas confirmadas para esta temporada. Consulte a Rud.</p>';
    return list.map(r=>`<div class="itinerary"><small>${r.nights} noites · ${season}</small>${showShip?shipButton(r.ship):''}
      <p>Santos → ${r.ports.slice(1,-1).map(placeButton).join(' → ')} → Santos</p><span>${status(r)}</span></div>`).join('');
  }
  const tabs=ships.map(s=>shipButton(s)).join('');
  const gallery=(s,i,label='')=>`<button class="snap" data-pic="${ships.indexOf(s)}:${i}" aria-label="Ampliar ${esc(frota[s].fotos[i].t)}">${lazy(photo(s,i))}${label?'<span>'+esc(label)+'</span>':''}</button>`;
  function shipView(s){
    const info=frota[s], co=companies.find(c=>c.ships.some(v=>v.name===s));
    const group=unique(info.fotos.map(f=>f.g));
    return `<small>${esc(co.name)} / ${season}</small><h2>${esc(s)}</h2>
      <div class="mosaic">${[0,...group.slice(1,5).map(g=>info.fotos.find(f=>f.g===g).i)].map((i,n)=>gallery(s,i,n===0?'Ver '+info.fotos.length+' fotos ↗':info.fotos[i].g)).join('')}</div>
      <details class="album"><summary>Explorar os ambientes · ${info.fotos.length} fotos</summary>
      ${group.map(g=>`<h3>${esc(g)}</h3><div class="thumbs">${info.fotos.filter(f=>f.g===g).map(f=>gallery(s,f.i,f.t)).join('')}</div>`).join('')}</details>
      <h3>O que fazer a bordo</h3><div class="perks">${info.destaques.map(d=>`<section><h4>${esc(d.t)}</h4><p>${esc(d.d)}</p></section>`).join('')}</div>
      <p>Algumas atividades podem exigir reserva ou pagamento à parte. <a class="source" href="${esc(info.fonte)}" target="_blank" rel="noopener">Consultar a companhia ↗</a></p>
      <h3>Roteiros de ${esc(s)}</h3>${routeList(ofShip(s),false)}${whatsapp(co)}`;
  }
  function portView(p){
    return `<small>${country(p)} / Escala</small><h2>${esc(p)}</h2>
    <div class="postcards">${RUD_CRUISE_PHOTO_DETAILS[p].map((f,i)=>`<button class="snap" data-land="${places.indexOf(p)}:${i}">${lazy(portPhoto(p,i))}<span>${esc(f.label)}</span></button>`).join('')}</div>
    <p>Inspirações para a parada. Confira o tempo em terra e os passeios disponíveis na sua data.</p>
    <h3>Navios que passam por aqui</h3>${routeList(ofPort(p),true)}${unique(ofPort(p).map(r=>r.co)).map(whatsapp).join(' ')}`;
  }
  const intro=`<small>Santos, SP &nbsp; / &nbsp; ${season}</small>`;
  const atlas=`<section id="atlas">${intro}<h1>${version===5?'Para onde o mar leva você?':'Dias em terra'}</h1>
    <p>Dez escalas no Brasil, Uruguai e Argentina. Escolha um lugar para ver as paradas, os navios e as fotos.</p>
    <div class="atlasGrid">${places.map((p,i)=>`<button data-port="${i}">${lazy(portPhoto(p))}<span><small>${country(p)} · ${unique(ofPort(p).map(r=>r.ship)).length} ${unique(ofPort(p).map(r=>r.ship)).length===1?"navio":"navios"}</small>${esc(p)} ↗</span></button>`).join('')}</div>
    <div id="land" tabindex="-1">${portView(places[0])}</div></section>`;
  const fleet=`<section id="frota">${intro}<h2>Por dentro dos navios</h2><div class="fleetTabs">${tabs}</div>
    <div id="ship" tabindex="-1">${shipView(V)}</div></section>`;
  const moments=[
    ['Manhã','Um mergulho antes do café','No MSC Divina, a Garden Pool fica na popa. Comece por ali para ver o rastro do navio no mar.',D,3],
    ['Tarde','Da piscina à avenida coberta','Explore a Galleria Virtuosa e aproveite a pausa para conhecer as lojas e os restaurantes.',V,7],
    ['Noite','Quando as luzes se apagam','No Costa Diadema, consulte a programação do teatro e escolha um espetáculo para depois do jantar.',C,14]
  ];
  const day=`<section class="day">${intro}<h1>Um dia a bordo</h1><p>Três momentos em navios diferentes para inspirar sua escolha. A programação varia por viagem.</p>
    ${moments.map(([time,t,d,s,i],n)=>`<div class="moment">${gallery(s,i,'Ampliar +')}<div><small>0${n+1} / ${time}</small><h2>${t}</h2><p>${d}</p>${shipButton(s,'Conhecer o '+s)}</div></div>`).join('')}</section>`;
  main.innerHTML=`<header><a href="${root}index.html">${img(root+'assets/logo-rud-instagram.jpg')}RUD <b>VIAGENS</b></a>
    <a href="#guia">Primeiro cruzeiro?</a>${whatsapp()}</header>
    <div class="xwrap"><div class="shortcuts"><a href="#atlas">10 destinos ↓</a><a href="#frota">5 navios ↓</a><a href="#guia">Como escolher ↓</a></div>
    <details id="guia"><summary>Antes de escolher · embarque em Santos</summary><p>Compare as noites e as escalas. Depois, veja as atividades a bordo e peça à Rud para conferir datas, cabines, documentação e o que está incluído.</p>${whatsapp()}</details>
    <p class="notice">${routes.length?'Exemplos do catálogo para consulta em '+season+'. Confirme as escalas e datas com a Rud.':'Sem saídas confirmadas para '+season+'. Explore os destinos e ambientes como inspiração.'}</p>
    ${version===5?atlas+fleet:version===6?fleet+atlas:day+fleet+atlas}
    <footer>${whatsapp()}<a href="#top">Voltar ao início ↑</a></footer></div>
    <dialog aria-label="Galeria de fotos"><button class="close" aria-label="Fechar">×</button><figure></figure>
    <div class="step"><button aria-label="Foto anterior">←</button><span aria-live="polite"></span><button aria-label="Próxima foto">→</button></div></dialog>`;
  const ship=main.querySelector('#ship'),land=main.querySelector('#land'),dialog=main.querySelector('dialog');
  const active=(sel,id)=>main.querySelectorAll(sel).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===id)));
  active('.fleetTabs button',0);
  active('.atlasGrid button',0);
  let images=[],index=0,owner='',startX;
  function show(n){
    index=(n+images.length)%images.length;
    const [url,title]=images[index];
    dialog.querySelector('figure').innerHTML=img(url,title)+'<figcaption>'+esc(owner)+' · '+esc(title)+'</figcaption>';
    dialog.querySelector('.step span').textContent=(index+1)+' / '+images.length;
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
      images=pic?frota[owner].fotos.map(f=>[photo(owner,f.i),f.t]):RUD_CRUISE_PHOTO_DETAILS[owner].map((f,i)=>[portPhoto(owner,i),f.label]);
      show(n);dialog.showModal();
    }
  };
}
