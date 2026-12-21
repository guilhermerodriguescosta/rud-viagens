// Galerias dos navios MSC e Costa com 20 imagens locais por navio.
const cruiseLocalPhotos = (folder, order = [1, 2, 3, 4, 5, 6]) =>
  order.map(number => `../assets/galerias/cruzeiros/${folder}/foto-${number}.jpg`);
const RUD_CRUISE_PHOTOS = {
  ships: {
    'MSC Virtuosa': [
      '../assets/msc-virtuosa-sem-marca/01-msc-virtuosa-vista-externa.jpg',
      '../assets/msc-virtuosa-sem-marca/02-msc-virtuosa-vista-externa-southampton.jpg',
      '../assets/msc-virtuosa-sem-marca/03-msc-virtuosa-atmosphere-pool.jpg',
      '../assets/msc-virtuosa-sem-marca/04-msc-virtuosa-piscina.jpg',
      '../assets/msc-virtuosa-sem-marca/05-msc-virtuosa-tropical-pool.jpg',
      '../assets/msc-virtuosa-sem-marca/06-msc-virtuosa-savannah-aquapark.jpg',
      '../assets/msc-virtuosa-sem-marca/07-msc-virtuosa-pista-caminhada.jpg',
      '../assets/msc-virtuosa-sem-marca/08-msc-virtuosa-galleria-virtuosa.jpg',
      '../assets/msc-virtuosa-sem-marca/09-msc-virtuosa-escadaria-cristais.jpg',
      '../assets/msc-virtuosa-sem-marca/10-msc-virtuosa-lojas-promenade.jpg',
      '../assets/msc-virtuosa-sem-marca/11-msc-virtuosa-le-grand-theatre.jpg',
      '../assets/msc-virtuosa-sem-marca/12-msc-virtuosa-virtuosa-bar.jpg',
      '../assets/msc-virtuosa-sem-marca/13-msc-virtuosa-attic-nightclub.jpg',
      '../assets/msc-virtuosa-sem-marca/14-msc-virtuosa-academia.jpg',
      '../assets/msc-virtuosa-sem-marca/15-msc-virtuosa-quadra-esportiva.jpg',
      '../assets/msc-virtuosa-sem-marca/16-msc-virtuosa-simulador-formula-1.jpg',
      '../assets/msc-virtuosa-sem-marca/17-msc-virtuosa-area-jogos.jpg',
      '../assets/msc-virtuosa-sem-marca/18-msc-virtuosa-clube-infantil.jpg',
      '../assets/msc-virtuosa-sem-marca/19-msc-virtuosa-cabine-varanda.jpg',
      '../assets/msc-virtuosa-sem-marca/20-msc-virtuosa-vista-da-varanda.jpg'
    ],
    'MSC Divina': [
      '../assets/msc-divina-sem-marca/01-msc-divina-vista-aerea-no-mar.webp',
      '../assets/msc-divina-sem-marca/02-msc-divina-vista-externa-lateral.webp',
      '../assets/msc-divina-sem-marca/03-msc-divina-vista-externa-no-porto.webp',
      '../assets/msc-divina-sem-marca/04-msc-divina-garden-pool.webp',
      '../assets/msc-divina-sem-marca/05-msc-divina-garden-pool-deck.webp',
      '../assets/msc-divina-sem-marca/06-msc-divina-piscina-yacht-club.webp',
      '../assets/msc-divina-sem-marca/07-msc-divina-atrio-escadaria.webp',
      '../assets/msc-divina-sem-marca/08-msc-divina-recepcao.webp',
      '../assets/msc-divina-sem-marca/09-msc-divina-restaurante-le-muse.webp',
      '../assets/msc-divina-sem-marca/10-msc-divina-restaurante-butchers-cut.webp',
      '../assets/msc-divina-sem-marca/11-msc-divina-pantheon-theatre.webp',
      '../assets/msc-divina-sem-marca/12-msc-divina-galaxy-disco.webp',
      '../assets/msc-divina-sem-marca/13-msc-divina-area-jogos.webp',
      '../assets/msc-divina-sem-marca/14-msc-divina-boutiques.webp',
      '../assets/msc-divina-sem-marca/15-msc-divina-divina-bar.webp',
      '../assets/msc-divina-sem-marca/16-msc-divina-top-sail-lounge.webp',
      '../assets/msc-divina-sem-marca/17-msc-divina-cabine-varanda.webp',
      '../assets/msc-divina-sem-marca/18-msc-divina-grand-suite-aurea.webp',
      '../assets/msc-divina-sem-marca/19-msc-divina-suite-yacht-club.webp',
      '../assets/msc-divina-sem-marca/20-msc-divina-suite-executive-family.webp'
    ],
    'MSC Musica': [
      '../assets/msc-musica-sem-marca/01-msc-musica-vista-externa-no-mar.webp',
      '../assets/msc-musica-sem-marca/02-msc-musica-vista-externa-lateral.webp',
      '../assets/msc-musica-sem-marca/03-msc-musica-vista-aerea.webp',
      '../assets/msc-musica-sem-marca/04-msc-musica-piscina-deck.webp',
      '../assets/msc-musica-sem-marca/05-msc-musica-solario-deck.webp',
      '../assets/msc-musica-sem-marca/06-msc-musica-spa-hidromassagem.webp',
      '../assets/msc-musica-sem-marca/07-msc-musica-spa-sauna.webp',
      '../assets/msc-musica-sem-marca/08-msc-musica-academia.webp',
      '../assets/msc-musica-sem-marca/09-msc-musica-casino-san-remo.webp',
      '../assets/msc-musica-sem-marca/10-msc-musica-restaurante-panoramico.webp',
      '../assets/msc-musica-sem-marca/11-msc-musica-kaito-sushi-bar.webp',
      '../assets/msc-musica-sem-marca/12-msc-musica-restaurante-le-maxims.webp',
      '../assets/msc-musica-sem-marca/13-msc-musica-lounge-bar.webp',
      '../assets/msc-musica-sem-marca/14-msc-musica-teatro-la-scala.webp',
      '../assets/msc-musica-sem-marca/15-msc-musica-discoteca-q32.webp',
      '../assets/msc-musica-sem-marca/16-msc-musica-sala-cartas.webp',
      '../assets/msc-musica-sem-marca/17-msc-musica-biblioteca.webp',
      '../assets/msc-musica-sem-marca/18-msc-musica-lojas.webp',
      '../assets/msc-musica-sem-marca/19-msc-musica-cabine-vista-mar.webp',
      '../assets/msc-musica-sem-marca/20-msc-musica-suite-aurea.webp'
    ],
    'MSC Seaview': [
      '../assets/msc-seaview-sem-marca/01-msc-seaview-vista-externa-no-mar.webp',
      '../assets/msc-seaview-sem-marca/02-msc-seaview-vista-externa-popa.webp',
      '../assets/msc-seaview-sem-marca/03-msc-seaview-panorama-pool.webp',
      '../assets/msc-seaview-sem-marca/04-msc-seaview-jungle-pool-lounge.webp',
      '../assets/msc-seaview-sem-marca/05-msc-seaview-piscina-yacht-club.webp',
      '../assets/msc-seaview-sem-marca/06-msc-seaview-atrio.webp',
      '../assets/msc-seaview-sem-marca/07-msc-seaview-asian-market-kitchen.webp',
      '../assets/msc-seaview-sem-marca/08-msc-seaview-restaurante-butchers-cut.webp',
      '../assets/msc-seaview-sem-marca/09-msc-seaview-silver-dolphin-restaurant.webp',
      '../assets/msc-seaview-sem-marca/10-msc-seaview-champagne-bar.webp',
      '../assets/msc-seaview-sem-marca/11-msc-seaview-wine-cocktails.webp',
      '../assets/msc-seaview-sem-marca/12-msc-seaview-teatro.webp',
      '../assets/msc-seaview-sem-marca/13-msc-seaview-garage-club.webp',
      '../assets/msc-seaview-sem-marca/14-msc-seaview-platinum-casino.webp',
      '../assets/msc-seaview-sem-marca/15-msc-seaview-area-jogos.webp',
      '../assets/msc-seaview-sem-marca/16-msc-seaview-simulador-formula-1.webp',
      '../assets/msc-seaview-sem-marca/17-msc-seaview-boutique.webp',
      '../assets/msc-seaview-sem-marca/18-msc-seaview-top-sail-lounge.webp',
      '../assets/msc-seaview-sem-marca/19-msc-seaview-cabine-varanda.webp',
      '../assets/msc-seaview-sem-marca/20-msc-seaview-suite.webp'
    ],
    'Costa Diadema': [
      '../assets/costa-diadema-sem-marca/01-costa-diadema-vista-externa-lateral.webp',
      '../assets/costa-diadema-sem-marca/02-costa-diadema-vista-externa-no-mar.webp',
      '../assets/costa-diadema-sem-marca/03-costa-diadema-deck-panoramico.webp',
      '../assets/costa-diadema-sem-marca/04-costa-diadema-bar-deck-externo.webp',
      '../assets/costa-diadema-sem-marca/05-costa-diadema-piscina-coberta.webp',
      '../assets/costa-diadema-sem-marca/06-costa-diadema-spa-hidromassagem.webp',
      '../assets/costa-diadema-sem-marca/07-costa-diadema-spa-relaxamento.webp',
      '../assets/costa-diadema-sem-marca/08-costa-diadema-lounge-panoramico.webp',
      '../assets/costa-diadema-sem-marca/09-costa-diadema-bar-lounge.webp',
      '../assets/costa-diadema-sem-marca/10-costa-diadema-bar-vinhos.webp',
      '../assets/costa-diadema-sem-marca/11-costa-diadema-restaurante-especialidades.webp',
      '../assets/costa-diadema-sem-marca/12-costa-diadema-restaurante-teppanyaki.webp',
      '../assets/costa-diadema-sem-marca/13-costa-diadema-restaurante-principal.webp',
      '../assets/costa-diadema-sem-marca/14-costa-diadema-galeria-lojas.webp',
      '../assets/costa-diadema-sem-marca/15-costa-diadema-teatro.webp',
      '../assets/costa-diadema-sem-marca/16-costa-diadema-casino.webp',
      '../assets/costa-diadema-sem-marca/17-costa-diadema-show-teatro.webp',
      '../assets/costa-diadema-sem-marca/18-costa-diadema-cabine-vista-mar.webp',
      '../assets/costa-diadema-sem-marca/19-costa-diadema-cabine-varanda.webp',
      '../assets/costa-diadema-sem-marca/20-costa-diadema-grand-suite.webp'
    ]
  },
  destinations: {
    "Búzios": [
      "../assets/galerias/cruzeiros-turisticos/buzios/foto-1.webp",
      "../assets/galerias/cruzeiros-turisticos/buzios/foto-2.webp",
      "../assets/galerias/cruzeiros-turisticos/buzios/foto-3.webp",
      "../assets/galerias/cruzeiros-turisticos/buzios/foto-4.webp",
      "../assets/galerias/cruzeiros-turisticos/buzios/foto-5.webp",
      "../assets/galerias/cruzeiros-turisticos/buzios/foto-6.webp"
    ],
    "Punta del Este": [
      "../assets/galerias/cruzeiros-turisticos/punta-del-este/foto-1.webp",
      "../assets/galerias/cruzeiros-turisticos/punta-del-este/foto-2.webp",
      "../assets/galerias/cruzeiros-turisticos/punta-del-este/foto-3.webp",
      "../assets/galerias/cruzeiros-turisticos/punta-del-este/foto-4.webp",
      "../assets/galerias/cruzeiros-turisticos/punta-del-este/foto-5.webp",
      "../assets/galerias/cruzeiros-turisticos/punta-del-este/foto-6.webp"
    ],
    "Ilhabela": [
      "../assets/galerias/cruzeiros-turisticos/ilhabela/foto-1.webp",
      "../assets/galerias/cruzeiros-turisticos/ilhabela/foto-2.webp",
      "../assets/galerias/cruzeiros-turisticos/ilhabela/foto-3.webp",
      "../assets/galerias/cruzeiros-turisticos/ilhabela/foto-4.webp",
      "../assets/galerias/cruzeiros-turisticos/ilhabela/foto-5.webp",
      "../assets/galerias/cruzeiros-turisticos/ilhabela/foto-6.webp"
    ],
    "Buenos Aires": [
      "../assets/galerias/cruzeiros-turisticos/buenos-aires/foto-1.webp",
      "../assets/galerias/cruzeiros-turisticos/buenos-aires/foto-2.webp",
      "../assets/galerias/cruzeiros-turisticos/buenos-aires/foto-3.webp",
      "../assets/galerias/cruzeiros-turisticos/buenos-aires/foto-4.webp",
      "../assets/galerias/cruzeiros-turisticos/buenos-aires/foto-5.webp",
      "../assets/galerias/cruzeiros-turisticos/buenos-aires/foto-6.webp"
    ],
    "Montevidéu": [
      "../assets/galerias/cruzeiros-turisticos/montevideo/foto-1.webp",
      "../assets/galerias/cruzeiros-turisticos/montevideo/foto-2.webp",
      "../assets/galerias/cruzeiros-turisticos/montevideo/foto-3.webp",
      "../assets/galerias/cruzeiros-turisticos/montevideo/foto-4.webp",
      "../assets/galerias/cruzeiros-turisticos/montevideo/foto-5.webp",
      "../assets/galerias/cruzeiros-turisticos/montevideo/foto-6.webp"
    ],
    "Salvador": [
      "../assets/galerias/cruzeiros-turisticos/salvador/foto-1.webp",
      "../assets/galerias/cruzeiros-turisticos/salvador/foto-2.webp",
      "../assets/galerias/cruzeiros-turisticos/salvador/foto-3.webp",
      "../assets/galerias/cruzeiros-turisticos/salvador/foto-4.webp",
      "../assets/galerias/cruzeiros-turisticos/salvador/foto-5.webp",
      "../assets/galerias/cruzeiros-turisticos/salvador/foto-6.webp"
    ],
    "Maceió": [
      "../assets/galerias/cruzeiros-turisticos/maceio/foto-1.webp",
      "../assets/galerias/cruzeiros-turisticos/maceio/foto-2.webp",
      "../assets/galerias/cruzeiros-turisticos/maceio/foto-3.webp",
      "../assets/galerias/cruzeiros-turisticos/maceio/foto-4.webp",
      "../assets/galerias/cruzeiros-turisticos/maceio/foto-5.webp",
      "../assets/galerias/cruzeiros-turisticos/maceio/foto-6.webp"
    ],
    "Ilha Grande": [
      "../assets/galerias/cruzeiros-turisticos/ilha-grande/foto-1.webp",
      "../assets/galerias/cruzeiros-turisticos/ilha-grande/foto-2.webp",
      "../assets/galerias/cruzeiros-turisticos/ilha-grande/foto-3.webp",
      "../assets/galerias/cruzeiros-turisticos/ilha-grande/foto-4.webp",
      "../assets/galerias/cruzeiros-turisticos/ilha-grande/foto-5.webp",
      "../assets/galerias/cruzeiros-turisticos/ilha-grande/foto-6.webp"
    ],
    "Balneário Camboriú": [
      "../assets/galerias/cruzeiros-turisticos/balneario-camboriu/foto-1.webp",
      "../assets/galerias/cruzeiros-turisticos/balneario-camboriu/foto-2.webp",
      "../assets/galerias/cruzeiros-turisticos/balneario-camboriu/foto-3.webp",
      "../assets/galerias/cruzeiros-turisticos/balneario-camboriu/foto-4.webp",
      "../assets/galerias/cruzeiros-turisticos/balneario-camboriu/foto-5.webp",
      "../assets/galerias/cruzeiros-turisticos/balneario-camboriu/foto-6.webp"
    ],
    "Itajaí": [
      "../assets/galerias/cruzeiros-turisticos/itajai/foto-1.webp",
      "../assets/galerias/cruzeiros-turisticos/itajai/foto-2.webp",
      "../assets/galerias/cruzeiros-turisticos/itajai/foto-3.webp",
      "../assets/galerias/cruzeiros-turisticos/itajai/foto-4.webp",
      "../assets/galerias/cruzeiros-turisticos/itajai/foto-5.webp",
      "../assets/galerias/cruzeiros-turisticos/itajai/foto-6.webp"
    ]
  }
};

const RUD_CRUISE_PHOTO_DETAILS = {
  "Búzios": [
    {"label": "Praia da Ferradura com barcos de pesca"},
    {"label": "Praia de João Fernandes"},
    {"label": "Praia da Azeda"},
    {"label": "Orla Bardot"},
    {"label": "Fim de tarde em Geribá"},
    {"label": "Praia da Tartaruga"}
  ],
  "Punta del Este": [
    {"label": "Amanhecer na Playa Brava"},
    {"label": "Passarela da Playa Mansa"},
    {"label": "Porto de Punta del Este"},
    {"label": "Vista aérea da Isla de Lobos"},
    {"label": "Lobos-marinhos no porto"},
    {"label": "Entardecer na escultura Los Dedos"}
  ],
  "Ilhabela": [
    {"label": "Praia do Jabaquara"},
    {"label": "Praia do Bonete"},
    {"label": "Centro histórico de Ilhabela"},
    {"label": "Cachoeira em Ilhabela"},
    {"label": "Praia da Feiticeira"},
    {"label": "Píer do centro histórico"}
  ],
  "Buenos Aires": [
    {"label": "Obelisco de Buenos Aires"},
    {"label": "Vista aérea do Teatro Colón"},
    {"label": "Puente de la Mujer, Puerto Madero"},
    {"label": "Livraria El Ateneo Grand Splendid"},
    {"label": "Parque Lezama, San Telmo"},
    {"label": "Floralis Genérica"}
  ],
  "Montevidéu": [
    {"label": "Colunas do Teatro Solís"},
    {"label": "Vista aérea do Palacio Salvo"},
    {"label": "Mercado del Puerto"},
    {"label": "Playa de Pocitos"},
    {"label": "Rambla de Montevidéu"},
    {"label": "Puerta de la Ciudadela"}
  ],
  "Salvador": [
    {"label": "Elevador Lacerda"},
    {"label": "Vista aérea do Forte de São Marcelo"},
    {"label": "Farol da Barra"},
    {"label": "Largo do Pelourinho"},
    {"label": "Praia de Itapuã"},
    {"label": "Detalhes da Igreja do Bonfim"}
  ],
  "Maceió": [
    {"label": "Praia de Pajuçara"},
    {"label": "Praia de Jatiúca"},
    {"label": "Catedral Metropolitana de Maceió"},
    {"label": "Farol de Ponta Verde"},
    {"label": "Teatro Deodoro"},
    {"label": "Praia de Ponta Verde"}
  ],
  "Ilha Grande": [
    {"label": "Praia do Aventureiro"},
    {"label": "Caminho para a Lagoa Azul"},
    {"label": "Praia de Dois Rios"},
    {"label": "Praia da Feiticeira"},
    {"label": "Trilha em Araçatiba"},
    {"label": "Outro ângulo da Praia da Feiticeira"}
  ],
  "Balneário Camboriú": [
    {"label": "Praia de Taquaras"},
    {"label": "Roda-gigante de Balneário Camboriú"},
    {"label": "Praia Central"},
    {"label": "Tirolesa em Laranjeiras"},
    {"label": "Parque Unipraias"},
    {"label": "Praia do Estaleirinho"}
  ],
  "Itajaí": [
    {"label": "Vista da Praia de Cabeçudas"},
    {"label": "Fim de tarde na Praia de Cabeçudas"},
    {"label": "Mercado Público de Itajaí"},
    {"label": "Igreja Matriz do Santíssimo Sacramento"},
    {"label": "Bico do Papagaio"},
    {"label": "Praia do Atalaia"}
  ]
};
