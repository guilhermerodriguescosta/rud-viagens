const escapeCruiseText = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function cruisePhotos(kind, name) {
  const photos = typeof RUD_CRUISE_PHOTOS === 'undefined' ? null : RUD_CRUISE_PHOTOS[kind]?.[name];
  return Array.isArray(photos) ? photos : [];
}

function renderPhotoCard(name, image, kind) {
  const photos = cruisePhotos(kind, name);
  const thumbnail = image || photos[0];
  const picture = thumbnail ? '<img src="' + escapeCruiseText(thumbnail) + '" alt="" loading="lazy">' : '';
  const title = '<span>' + escapeCruiseText(name) + '</span>';
  if (!photos.length) return '<li class="cruise-photo-card cruise-photo-card--static">' + picture + title + '</li>';

  const label = kind === 'ships' ? 'Ver fotos do navio ' + name : 'Ver fotos de ' + name;
  return '<li><button class="cruise-photo-card" type="button" data-photo-kind="' + kind +
    '" data-photo-name="' + escapeCruiseText(name) + '" data-testid="cruise-photo-card" aria-label="' +
    escapeCruiseText(label) + '">' + picture + title + '</button></li>';
}

function distinctRoutes(routes) {
  const seen = new Set();
  return routes.filter(route => {
    const key = JSON.stringify([route.nights, route.ports, route.note || '']);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function renderCruiseContact(section, company, companyName) {
  const contact = window.RUD_CONTATO?.compor({
    assunto: 'cruzeiros',
    mensagem: company.message,
    rotulo: 'Conversar sobre a ' + companyName + ' no WhatsApp'
  });
  const action = document.createElement(contact?.href ? 'a' : 'span');
  action.className = 'button button-primary cruise-contact cruise-company__contact';
  action.dataset.testid = 'contato-cruzeiros-' + section.id;
  action.textContent = contact?.rotulo ?? 'Atendimento indisponível';

  if (contact?.href) {
    action.href = contact.href;
    action.target = '_blank';
    action.rel = 'noopener noreferrer';
  }
  return action;
}

function renderCruiseCompany(section, company) {
  const content = document.createElement('div');
  content.setAttribute('data-cruise-company-content', '');
  const ships = Array.isArray(company?.ships)
    ? company.ships.filter(ship => typeof ship?.name === 'string' && ship.name.trim())
    : [];
  const routes = Array.isArray(company?.routes)
    ? distinctRoutes(company.routes.filter(route => Number.isInteger(route?.nights) && route.nights > 0
      && Array.isArray(route.ports) && route.ports.length > 1
      && route.ports.every(port => typeof port === 'string' && port.trim())))
    : [];
  if (!ships.length && !routes.length) {
    content.innerHTML = '<p>Opções desta companhia indisponíveis no momento.</p>';
    return content;
  }

  const companyName = section.querySelector('h2').textContent;
  const shipList = ships.map(ship => renderPhotoCard(ship.name, ship.image, 'ships')).join('');
  const routeList = routes.map(route =>
    '<li class="cruise-route"><span class="cruise-route__path">' + escapeCruiseText(route.ports.join(' → ')) +
    (route.note ? '<small>' + escapeCruiseText(route.note) + '</small>' : '') +
    '</span><span class="cruise-route__nights">' + route.nights + ' noites</span></li>'
  ).join('');
  const destinationNames = [...new Set(routes.flatMap(route => route.ports.filter(port => port !== 'Santos')))];
  const destinations = destinationNames.map(name => renderPhotoCard(name, null, 'destinations')).join('');

  content.innerHTML =
    '<p class="cruise-company__availability">Exemplos de saídas com embarque em Santos.</p>' +
    '<div class="cruise-subsection"><h3>Navios</h3>' +
      (shipList ? '<ul class="cruise-photo-grid">' + shipList + '</ul>' : '<p>Dados de navios indisponíveis.</p>') +
    '</div><div class="cruise-subsection"><div class="cruise-subsection__heading"><h3>Roteiros</h3>' +
      (routeList ? '<span>' + routes.length + ' percursos distintos</span>' : '') +
    '</div>' +
      (routeList ? '<ul class="cruise-routes" aria-label="Roteiros da ' + escapeCruiseText(companyName) + '">' +
        routeList + '</ul>' : '<p>Dados de roteiros indisponíveis.</p>') +
    '</div>' +
      (destinations ? '<div class="cruise-subsection"><h3>Destinos</h3><ul class="cruise-photo-grid">' +
        destinations + '</ul></div>' : '');
  content.append(renderCruiseContact(section, company, companyName));
  return content;
}

const cruiseRoot = document.querySelector('[data-cruise-companies]');

function renderCruiseCompanies() {
  const companies = typeof RUD_CATALOG === 'undefined' ? null : RUD_CATALOG?.cruiseCompanies;
  for (const section of cruiseRoot.querySelectorAll('.cruise-company')) {
    const company = Array.isArray(companies) ? companies.find(entry => entry?.id === section.id) : null;
    section.querySelector('[data-cruise-company-content]').replaceWith(renderCruiseCompany(section, company));
  }
}

cruiseRoot.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement) event.target.hidden = true;
}, true);
renderCruiseCompanies();

const cruiseDialog = document.createElement('dialog');
cruiseDialog.className = 'cruise-carousel';
cruiseDialog.setAttribute('aria-labelledby', 'cruise-carousel-title');
cruiseDialog.innerHTML = `<div class="cruise-carousel__panel">
  <div class="cruise-carousel__header">
    <div><p class="eyebrow">GALERIA DE FOTOS</p><h2 id="cruise-carousel-title"></h2></div>
    <button type="button" class="cruise-carousel__close" data-testid="galeria-cruzeiros-fechar" aria-label="Fechar galeria">×</button>
  </div>
  <div class="cruise-carousel__stage">
    <button type="button" class="cruise-carousel__prev" data-testid="galeria-cruzeiros-anterior" aria-label="Foto anterior">←</button>
    <img alt="">
    <p class="cruise-carousel__photo-status" role="status" hidden>Foto indisponível.</p>
    <button type="button" class="cruise-carousel__next" data-testid="galeria-cruzeiros-proxima" aria-label="Próxima foto">→</button>
  </div>
  <p class="cruise-carousel__count" aria-live="polite"></p>
  <p class="cruise-carousel__caption" hidden></p>
  <p class="cruise-carousel__credits"><a class="text-link" href="cruzeiros-creditos.html" data-testid="galeria-cruzeiros-creditos">Créditos das fotos</a></p>
</div>`;
document.body.append(cruiseDialog);

let activePhotos = [];
let activePhotoDetails = [];
let activeName = '';
let activeIndex = 0;
let opener = null;
const carouselImage = cruiseDialog.querySelector('.cruise-carousel__stage img');
const carouselCaption = cruiseDialog.querySelector('.cruise-carousel__caption');
const carouselPhotoStatus = cruiseDialog.querySelector('.cruise-carousel__photo-status');
carouselImage.addEventListener('error', () => {
  carouselImage.hidden = true;
  carouselPhotoStatus.hidden = false;
});
function showCruisePhoto() {
  carouselImage.hidden = false;
  carouselPhotoStatus.hidden = true;
  carouselImage.src = activePhotos[activeIndex];
  const detail = activePhotoDetails[activeIndex];
  carouselImage.alt = detail ? `${detail.label}, ${activeName}` : `${activeName}, foto ${activeIndex + 1} de ${activePhotos.length}`;
  carouselCaption.hidden = !detail;
  carouselCaption.textContent = detail ? detail.label : '';
  cruiseDialog.querySelector('.cruise-carousel__count').textContent = `${activeIndex + 1} de ${activePhotos.length}`;
}
function moveCruisePhoto(step) {
  activeIndex = (activeIndex + step + activePhotos.length) % activePhotos.length;
  showCruisePhoto();
}
cruiseRoot.addEventListener('click', event => {
  const card = event.target.closest('[data-photo-kind]');
  if (!card) return;
  const {photoKind, photoName} = card.dataset;
  activePhotos = cruisePhotos(photoKind, photoName);
  if (!activePhotos.length) return;
  activePhotoDetails = photoKind === 'destinations' && typeof RUD_CRUISE_PHOTO_DETAILS !== 'undefined'
    ? RUD_CRUISE_PHOTO_DETAILS[photoName] || []
    : [];
  cruiseDialog.dataset.photoKind = photoKind;
  activeName = photoName;
  activeIndex = 0;
  opener = card;
  cruiseDialog.querySelector('#cruise-carousel-title').textContent = photoName;
  showCruisePhoto();
  cruiseDialog.showModal();
  cruiseDialog.querySelector('.cruise-carousel__close').focus();
});
cruiseDialog.querySelector('.cruise-carousel__close').addEventListener('click', () => cruiseDialog.close());
cruiseDialog.querySelector('.cruise-carousel__prev').addEventListener('click', () => moveCruisePhoto(-1));
cruiseDialog.querySelector('.cruise-carousel__next').addEventListener('click', () => moveCruisePhoto(1));
cruiseDialog.addEventListener('click', event => { if (event.target === cruiseDialog) cruiseDialog.close(); });
cruiseDialog.addEventListener('close', () => opener?.focus());
cruiseDialog.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  moveCruisePhoto(event.key === 'ArrowLeft' ? -1 : 1);
});
let touchStartX = 0;
carouselImage.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].screenX; }, {passive:true});
carouselImage.addEventListener('touchend', event => {
  const distance = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(distance) > 45) moveCruisePhoto(distance < 0 ? 1 : -1);
}, {passive:true});
