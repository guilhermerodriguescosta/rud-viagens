const phone='5519999287766';
const serviceIconStyle=document.createElement('style');serviceIconStyle.textContent='.service-grid article>span{display:none}';document.head.append(serviceIconStyle);
document.querySelectorAll('.service-grid article>span').forEach((icon)=>icon.remove());
if (!document.body.hasAttribute('data-u1-contact-page')) {
  const mobileSafetyStyle=document.createElement('style');mobileSafetyStyle.textContent='html,body{max-width:100%;overflow-x:hidden}@media(max-width:760px){body{width:100vw}.site-header,#conteudo,footer{width:100%;max-width:100vw}.container{width:calc(100% - 2rem)!important;max-width:calc(100% - 2rem)!important;margin-left:auto;margin-right:auto}.experience-grid,.service-grid,.process ol,.gallery-grid,.cruise-grid,.milhas-steps,.facts,.detail-layout{min-width:0}.experience-card,.service-grid article,.process li,.about>*,.detail-layout>*{min-width:0}.site-header:has(#menu.open)~.quick-contacts{display:none}.hero-content{padding-top:7.5rem}.page-hero h1{overflow-wrap:anywhere}.route-plan{white-space:nowrap}}';document.head.append(mobileSafetyStyle);
}
const aboutEyebrow=document.querySelector('.about .eyebrow');if(aboutEyebrow)aboutEyebrow.textContent='POR TRÁS DA RUD VIAGENS';
if(!location.pathname.includes('/roteiros/') && !document.body.hasAttribute('data-u1-contact-page')){const quickContacts=document.createElement('nav');quickContacts.className='quick-contacts';quickContacts.setAttribute('aria-label','Canais de contato rápido');quickContacts.innerHTML=`<a class="quick-contact" data-whatsapp data-message="Olá! Quero falar com a Rud Viagens." aria-label="Falar no WhatsApp"><img src="assets/icons/whatsapp.svg" alt="">WhatsApp</a><a class="quick-contact" href="https://www.instagram.com/rud.viagens/" target="_blank" rel="noopener noreferrer" aria-label="Abrir Instagram da Rud Viagens"><img src="assets/icons/instagram.svg" alt="">Instagram</a>`;document.body.append(quickContacts);const contactStyle=document.createElement('style');contactStyle.textContent=`.quick-contacts{position:fixed;top:88px;right:20px;z-index:20;display:flex;gap:.15rem;padding:.32rem;background:#ffffffed;border:1px solid #ffffff99;border-radius:999px;box-shadow:0 10px 28px #092a4038;backdrop-filter:blur(10px)}.quick-contact{display:flex;align-items:center;gap:.48rem;padding:.54rem .76rem;border-radius:999px;color:#16384d;font:700 .78rem/1 Arial,sans-serif}.quick-contact:hover{background:#edf5f7}.quick-contact img{width:19px;height:19px}@media(max-width:760px){.quick-contacts{top:74px;right:12px}.quick-contact{width:38px;height:38px;justify-content:center;padding:0;font-size:0}.quick-contact img{width:20px;height:20px}}`;document.head.append(contactStyle);}
if(!location.pathname.includes('/roteiros/') && !document.body.hasAttribute('data-u1-contact-page')){const contactIsolationStyle=document.createElement('style');contactIsolationStyle.textContent='@media(max-width:760px){nav.quick-contacts{position:fixed!important;top:74px!important;right:12px!important;bottom:auto!important;left:auto!important;width:auto!important;height:auto!important;display:flex!important;flex-direction:row!important;align-items:center!important;gap:.1rem!important;padding:.25rem!important}}';document.head.append(contactIsolationStyle);}
function whatsapp(scope = document) {
  const contato = window.RUD_CONTATO;
  const indisponivelNaU1 = document.body.hasAttribute('data-u1-contact-page') && !contato;

  scope.querySelectorAll('[data-whatsapp]').forEach(link => {
    if (indisponivelNaU1) {
      link.removeAttribute('href');
      link.removeAttribute('aria-label');
      link.textContent = 'Atendimento indisponível';
      return;
    }
    link.href = `https://wa.me/${phone}?text=${encodeURIComponent(link.dataset.message || 'Olá! Quero falar com a Rud Viagens.')}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  scope.querySelectorAll('[data-contato-assunto]').forEach(action => {
    const { contatoAssunto: assunto, contatoMensagem: mensagem, contatoRotulo: rotuloDaOferta } = action.dataset;
    const alternaLink = ['cruzeiros', 'passagens', 'aventuras', 'roteiro_sao_sebastiao', 'geral'].includes(assunto);
    if (!contato && !alternaLink) return;
    let resposta;
    try {
      resposta = contato?.compor({ assunto, mensagem, rotulo: rotuloDaOferta });
    } catch (error) {
      console.warn('Não foi possível preparar o atendimento pelo WhatsApp.', error);
    }
    const { href, rotulo } = resposta && resposta.estado !== 'indisponivel'
      ? resposta
      : { href: null, rotulo: 'Atendimento indisponível' };
    let link = action;
    if (alternaLink) {
      const tag = href ? 'a' : 'span';
      if (action.localName !== tag) {
        link = document.createElement(tag);
        for (const name of action.getAttributeNames()) {
          link.setAttribute(name, action.getAttribute(name));
        }
        action.replaceWith(link);
      }
    }
    link.textContent = rotulo;
    if (href) {
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.removeAttribute('href');
      link.removeAttribute('target');
      link.removeAttribute('rel');
    }
  });
}
const featuredDestinations = document.querySelector('[data-featured-experiences]');
const allDestinations = document.querySelector('[data-all-destinations]');
const featuredKeys = ['chapada-diamantina', 'lencois-maranhenses', 'jalapao'];
const coverDimensions = {
  'chapada-diamantina/capa.jpg': [1200, 1600],
  'vale-do-pati/capa.jpg': [1200, 1600],
  'lencois-maranhenses/capa.jpg': [1200, 1600],
  'jalapao/foto-1.jpg': [1200, 1600],
  'costa-diadema/capa.png': [1280, 848],
  'chapada-das-mesas/foto-1.jpg': [1280, 1912],
  'bonito/capa.jpg': [1600, 1067],
  'foz-do-iguacu/capa.jpg': [1600, 1067],
  'morro-de-sao-paulo/capa.jpg': [1200, 900],
  'sao-sebastiao/capa.jpg': [2200, 1236]
};

function hasText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function readDestinations() {
  const destinations = new Map();
  let entries;
  try {
    entries = typeof RUD_CATALOG === 'undefined' ? undefined : RUD_CATALOG?.destinations;
  } catch (error) {
    console.warn('Não foi possível ler o catálogo de destinos.', error);
    return destinations;
  }

  if (!Array.isArray(entries)) {
    console.warn('A lista do catálogo de destinos está indisponível.');
    return destinations;
  }

  for (const [index, item] of entries.entries()) {
    const route = typeof item?.href === 'string'
      ? /^roteiros\/([a-z0-9]+(?:-[a-z0-9]+)*)\.html$/u.exec(item.href.trim())
      : null;
    if (!route || ![item.name, item.category, item.short].every(hasText)) {
      console.warn('Entrada inválida no catálogo de destinos.', index + 1);
      continue;
    }

    const key = route[1];
    if (destinations.has(key)) {
      console.warn('Entrada duplicada no catálogo de destinos.', key);
      continue;
    }
    destinations.set(key, item);
  }
  return destinations;
}

function destinationCard(item, key) {
  const article = document.createElement('article');
  article.className = 'experience-card';
  const path = typeof item.image === 'string'
    ? /^assets\/galerias\/([a-z0-9-]+\/[a-z0-9-]+\.(?:jpg|jpeg|png|webp))$/u.exec(item.image)
    : null;
  if (path) {
    const image = document.createElement('img');
    image.src = item.image;
    image.alt = hasText(item.alt) ? item.alt.trim() : item.name.trim();
    image.loading = 'lazy';
    image.decoding = 'async';
    const dimensions = coverDimensions[path[1]];
    if (dimensions) [image.width, image.height] = dimensions;
    article.append(image);
  }

  const body = document.createElement('div');
  body.className = 'experience-card__body';
  const category = document.createElement('p');
  category.className = 'tag';
  category.textContent = item.category.trim();
  const title = document.createElement('h3');
  title.textContent = item.name.trim();
  const description = document.createElement('p');
  description.textContent = item.short.trim();
  const link = document.createElement('a');
  link.href = item.href.trim();
  link.dataset.testid = `destino-${key}`;
  link.textContent = 'Conhecer experiência →';
  body.append(category, title, description, link);
  article.append(body);
  return article;
}

if (featuredDestinations || allDestinations) {
  const destinations = readDestinations();
  if (featuredDestinations) {
    for (const key of featuredKeys) {
      const item = destinations.get(key);
      if (item) featuredDestinations.append(destinationCard(item, key));
    }
  }

  if (allDestinations) {
    for (const [key, item] of destinations) {
      allDestinations.append(destinationCard(item, key));
    }
    document.querySelector('[data-catalog-empty]').hidden = destinations.size > 0;
    document.querySelector('[data-catalog-contact]').hidden = destinations.size === 0;
  }
}
const isRoutePage=location.pathname.includes('/roteiros/');
if(isRoutePage && !document.body.hasAttribute('data-cruise-page')){const destinationPages=['sao-sebastiao','chapada-diamantina','vale-do-pati','jalapao','lencois-maranhenses','cruzeiros','chapada-das-mesas','bonito','foz-do-iguacu','morro-de-sao-paulo'];const slug=location.pathname.split('/').pop().replace(/\.html$/,'');const isDestination=destinationPages.includes(slug);const backHref=isDestination?'../destinos.html':slug==='consultoria-milhas'?'../index.html#milhas':'../index.html#experiencias';const backLabel=isDestination?'Todos os destinos':slug==='consultoria-milhas'?'Milhas':'Experiências';const header=document.querySelector('header');if(header&&!document.body.classList.contains('consultoria-page')){header.className='route-header';header.innerHTML=`<a class="brand" href="../index.html" aria-label="Voltar para a página inicial da Rud Viagens"><img src="../assets/logo-rud-instagram.jpg" alt="Rud Viagens"><span>RUD <b>VIAGENS</b></span></a><div class="route-actions"><a class="route-back" href="${backHref}">← ${backLabel}</a><a class="route-plan" data-whatsapp data-message="Olá! Quero planejar uma viagem com a Rud Viagens.">Planejar viagem</a></div>`;}const routeStyle=document.createElement('style');routeStyle.textContent=`.route-header{min-height:74px;box-shadow:0 2px 15px #092a4012;background:#fffffff2!important}.route-actions{display:flex;align-items:center;gap:1.2rem}.route-back{font-size:.85rem;font-weight:800;color:#075caa}.route-plan{border-radius:999px;background:#f36c21;padding:.68rem 1rem;color:#fff;font-size:.8rem;font-weight:800}@media(max-width:760px){.route-header{min-height:64px;padding:.55rem 1rem}.route-header .brand img{width:38px;height:38px}.route-header .brand span{font-size:.75rem}.route-actions{gap:.65rem}.route-back{font-size:.75rem}.route-plan{padding:.55rem .7rem;font-size:.72rem}}`;document.head.append(routeStyle);}
const adventureOffer = document.querySelector('main [data-contato-assunto="aventuras"]');
const routePlan = document.querySelector('.route-plan[data-whatsapp]');
if (adventureOffer && routePlan) {
  routePlan.removeAttribute('data-whatsapp');
  routePlan.removeAttribute('data-message');
  routePlan.dataset.contatoAssunto = 'aventuras';
  routePlan.dataset.contatoMensagem = adventureOffer.dataset.contatoMensagem;
  routePlan.dataset.contatoRotulo = 'Planejar viagem';
  routePlan.dataset.testid = 'contato-aventura-cabecalho';
}

const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');
if (menuButton && menu) {
  menu.closest('.site-header')?.classList.add('menu-enhanced');

  function setMenuOpen(open) {
    menu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menuButton.textContent = open ? '×' : '☰';
  }

  menuButton.addEventListener('click', () => setMenuOpen(!menu.classList.contains('open')));
  menu.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !menu.classList.contains('open')) return;
    setMenuOpen(false);

    const fragment = link.getAttribute('href');
    if (fragment?.startsWith('#')) {
      document.getElementById(fragment.slice(1))?.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.classList.contains('open')) return;
    setMenuOpen(false);
    menuButton.focus();
  });
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
whatsapp();
const galleryStyle=document.createElement('style');galleryStyle.textContent='.gallery-grid img{cursor:zoom-in}.gallery-lightbox{width:min(100vw - 2rem,1100px);max-width:none;max-height:calc(100vh - 2rem);margin:auto;padding:0;border:0;background:transparent;color:#fff}.gallery-lightbox::backdrop{background:#061a2be8}.gallery-lightbox__image{display:block;max-width:100%;max-height:calc(100vh - 7rem);margin:auto;object-fit:contain}.gallery-lightbox__close,.gallery-lightbox__prev,.gallery-lightbox__next{position:absolute;border:0;border-radius:999px;background:#062d51dd;color:#fff;cursor:pointer;font:700 1.5rem/1 Arial,sans-serif}.gallery-lightbox__close{top:.7rem;right:.7rem;width:2.5rem;height:2.5rem}.gallery-lightbox__prev,.gallery-lightbox__next{top:50%;width:3rem;height:3rem;transform:translateY(-50%)}.gallery-lightbox__prev{left:.7rem}.gallery-lightbox__next{right:.7rem}.gallery-lightbox__count{display:block;margin:.65rem auto 0;text-align:center;font:700 .82rem Arial,sans-serif}@media(max-width:760px){.gallery-lightbox__prev,.gallery-lightbox__next{width:2.5rem;height:2.5rem}.gallery-lightbox__image{max-height:calc(100vh - 6rem)}}';document.head.append(galleryStyle);
const galleryLightbox=document.createElement('dialog');galleryLightbox.className='gallery-lightbox';galleryLightbox.innerHTML='<button class="gallery-lightbox__close" type="button" aria-label="Fechar foto">×</button><button class="gallery-lightbox__prev" type="button" aria-label="Foto anterior">‹</button><img class="gallery-lightbox__image" alt=""><button class="gallery-lightbox__next" type="button" aria-label="Próxima foto">›</button><span class="gallery-lightbox__count" aria-live="polite"></span>';document.body.append(galleryLightbox);
let galleryPhotos=[],galleryIndex=0;const lightboxImage=galleryLightbox.querySelector('.gallery-lightbox__image'),lightboxCount=galleryLightbox.querySelector('.gallery-lightbox__count');function renderLightbox(){const photo=galleryPhotos[galleryIndex];lightboxImage.src=photo.src;lightboxImage.alt=photo.alt;lightboxCount.textContent=(galleryIndex+1)+' de '+galleryPhotos.length;}function openLightbox(photos,index){galleryPhotos=photos;galleryIndex=index;renderLightbox();galleryLightbox.showModal();galleryLightbox.querySelector('.gallery-lightbox__close').focus();}function moveLightbox(step){galleryIndex=(galleryIndex+step+galleryPhotos.length)%galleryPhotos.length;renderLightbox();}galleryLightbox.querySelector('.gallery-lightbox__close').addEventListener('click',()=>galleryLightbox.close());galleryLightbox.querySelector('.gallery-lightbox__prev').addEventListener('click',()=>moveLightbox(-1));galleryLightbox.querySelector('.gallery-lightbox__next').addEventListener('click',()=>moveLightbox(1));galleryLightbox.addEventListener('click',event=>{if(event.target===galleryLightbox)galleryLightbox.close();});document.addEventListener('keydown',event=>{if(!galleryLightbox.open)return;if(event.key==='ArrowLeft')moveLightbox(-1);if(event.key==='ArrowRight')moveLightbox(1);});document.querySelectorAll('[data-gallery]').forEach(gallery=>{const photos=Array.from(gallery.querySelectorAll('img'));photos.forEach((photo,index)=>{photo.tabIndex=0;photo.setAttribute('role','button');photo.setAttribute('aria-label','Abrir '+photo.alt);const open=()=>openLightbox(photos,index);photo.addEventListener('click',open);photo.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open();}});});});
