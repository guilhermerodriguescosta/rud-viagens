// Os índices seguem a ordem de RUD_CRUISE_PHOTOS.ships em roteiros/cruzeiros-fotos.js.
// Legendas descrevem o acervo local. Os destaques vêm das páginas das companhias.
const frota = {
  "MSC Virtuosa": {
    fonte: "https://www.msccruzeiros.com.br/nossos-cruzeiros/navios/msc-virtuosa",
    destaques: [
      { t: "Galleria Virtuosa", d: "A galeria interna reúne lojas e restaurantes ao longo do passeio." },
      { t: "Piscinas e parque aquático", d: "São quatro piscinas e um parque aquático para alternar mergulhos e brincadeiras." },
      { t: "MSC Starship Club", d: "Rob, o bartender robô, prepara coquetéis em um bar com tema espacial. Consulte o preço das bebidas." },
    ],
    fotos: [
      { i: 0, t: "Vista externa", g: "Navio" },
      { i: 1, t: "O navio em Southampton", g: "Navio" },
      { i: 2, t: "Atmosphere Pool", g: "Piscinas" },
      { i: 3, t: "Piscina no convés", g: "Piscinas" },
      { i: 4, t: "Tropical Pool", g: "Piscinas" },
      { i: 5, t: "Savannah Aquapark", g: "Piscinas" },
      { i: 6, t: "Pista de caminhada", g: "A bordo" },
      { i: 7, t: "Galleria Virtuosa", g: "A bordo" },
      { i: 8, t: "Escadaria de cristais", g: "A bordo" },
      { i: 9, t: "Lojas da galeria", g: "A bordo" },
      { i: 10, t: "Le Grand Théâtre", g: "Diversão" },
      { i: 11, t: "Virtuosa Bar", g: "Gastronomia" },
      { i: 12, t: "Discoteca Attic", g: "Diversão" },
      { i: 13, t: "Academia", g: "A bordo" },
      { i: 14, t: "Quadra esportiva", g: "Diversão" },
      { i: 15, t: "Simulador de Fórmula 1", g: "Diversão" },
      { i: 16, t: "Área de jogos", g: "Diversão" },
      { i: 17, t: "Clube infantil", g: "Diversão" },
      { i: 18, t: "Cabine com varanda", g: "Cabines" },
      { i: 19, t: "Vista da varanda", g: "Cabines" },
    ],
  },
  "MSC Divina": {
    fonte: "https://www.msccruzeiros.com.br/nossos-cruzeiros/navios/msc-divina",
    destaques: [
      { t: "Piscina Infinity", d: "A borda infinita aproxima a vista da água da linha do horizonte." },
      { t: "Teatro Pantheon", d: "O palco recebe espetáculos inspirados nos musicais da Broadway." },
      { t: "MSC Aurea Spa", d: "Há tratamentos de bem-estar a bordo. Consulte valores e horários para a sua saída." },
    ],
    fotos: [
      { i: 0, t: "Vista aérea no mar", g: "Navio" },
      { i: 1, t: "Vista lateral", g: "Navio" },
      { i: 2, t: "O navio no porto", g: "Navio" },
      { i: 3, t: "Garden Pool", g: "Piscinas" },
      { i: 4, t: "Convés da Garden Pool", g: "Piscinas" },
      { i: 5, t: "Piscina do MSC Yacht Club", g: "Piscinas" },
      { i: 6, t: "Escadaria do átrio", g: "A bordo" },
      { i: 7, t: "Recepção", g: "A bordo" },
      { i: 8, t: "Restaurante Le Muse", g: "Gastronomia" },
      { i: 9, t: "Restaurante Butcher’s Cut", g: "Gastronomia" },
      { i: 10, t: "Teatro Pantheon", g: "Diversão" },
      { i: 11, t: "Discoteca Galaxy", g: "Diversão" },
      { i: 12, t: "Área de jogos", g: "Diversão" },
      { i: 13, t: "Lojas", g: "A bordo" },
      { i: 14, t: "Divina Bar", g: "Gastronomia" },
      { i: 15, t: "Top Sail Lounge", g: "A bordo" },
      { i: 16, t: "Cabine com varanda", g: "Cabines" },
      { i: 17, t: "Grand Suíte Aurea", g: "Cabines" },
      { i: 18, t: "Suíte MSC Yacht Club", g: "Cabines" },
      { i: 19, t: "Suíte Executive Family", g: "Cabines" },
    ],
  },
  "MSC Musica": {
    fonte: "https://www.msccruzeiros.com.br/nossos-cruzeiros/navios/msc-musica",
    destaques: [
      { t: "Piano sobre a água", d: "No saguão, um piano translúcido fica suspenso sobre a água junto à cascata." },
      { t: "Clubes por idade", d: "Crianças e adolescentes têm espaços separados, com atividades em áreas internas e ao ar livre." },
      { t: "Academia panorâmica", d: "O treino tem vista para o oceano. Para combinar com uma sessão no spa, consulte o custo adicional." },
    ],
    fotos: [
      { i: 0, t: "O navio em alto-mar", g: "Navio" },
      { i: 1, t: "Vista lateral", g: "Navio" },
      { i: 2, t: "Vista aérea", g: "Navio" },
      { i: 3, t: "Piscina no convés", g: "Piscinas" },
      { i: 4, t: "Solário", g: "Piscinas" },
      { i: 5, t: "Hidromassagem do spa", g: "A bordo" },
      { i: 6, t: "Sauna do spa", g: "A bordo" },
      { i: 7, t: "Academia", g: "A bordo" },
      { i: 8, t: "Cassino San Remo", g: "Diversão" },
      { i: 9, t: "Restaurante panorâmico", g: "Gastronomia" },
      { i: 10, t: "Kaito Sushi Bar", g: "Gastronomia" },
      { i: 11, t: "Restaurante Le Maxim’s", g: "Gastronomia" },
      { i: 12, t: "Bar e lounge", g: "Gastronomia" },
      { i: 13, t: "Teatro La Scala", g: "Diversão" },
      { i: 14, t: "Discoteca Q32", g: "Diversão" },
      { i: 15, t: "Sala de cartas", g: "A bordo" },
      { i: 16, t: "Biblioteca", g: "A bordo" },
      { i: 17, t: "Lojas", g: "A bordo" },
      { i: 18, t: "Cabine com vista para o mar", g: "Cabines" },
      { i: 19, t: "Suíte Aurea", g: "Cabines" },
    ],
  },
  "MSC Seaview": {
    fonte: "https://www.msccruzeiros.com.br/nossos-cruzeiros/navios/msc-seaview",
    destaques: [
      { t: "Passeio à beira-mar", d: "O caminho externo no 8º andar dá a volta no navio e passa por bares e restaurantes. Consulte os consumos cobrados à parte." },
      { t: "Sunset Beach Pool", d: "Dois elevadores panorâmicos ligam a piscina com vista para a popa ao convés superior." },
      { t: "Átrio de vidro", d: "O espaço ocupa quatro andares e recebe música ao vivo. Confira a programação da viagem." },
    ],
    fotos: [
      { i: 0, t: "O navio no mar", g: "Navio" },
      { i: 1, t: "Vista da popa", g: "Navio" },
      { i: 2, t: "Panorama Pool", g: "Piscinas" },
      { i: 3, t: "Jungle Pool Lounge", g: "Piscinas" },
      { i: 4, t: "Piscina do MSC Yacht Club", g: "Piscinas" },
      { i: 5, t: "Átrio", g: "A bordo" },
      { i: 6, t: "Asian Market Kitchen", g: "Gastronomia" },
      { i: 7, t: "Restaurante Butcher’s Cut", g: "Gastronomia" },
      { i: 8, t: "Restaurante Silver Dolphin", g: "Gastronomia" },
      { i: 9, t: "Champagne Bar", g: "Gastronomia" },
      { i: 10, t: "Wine & Cocktails", g: "Gastronomia" },
      { i: 11, t: "Teatro", g: "Diversão" },
      { i: 12, t: "Garage Club", g: "Diversão" },
      { i: 13, t: "Cassino Platinum", g: "Diversão" },
      { i: 14, t: "Área de jogos", g: "Diversão" },
      { i: 15, t: "Simulador de Fórmula 1", g: "Diversão" },
      { i: 16, t: "Loja a bordo", g: "A bordo" },
      { i: 17, t: "Top Sail Lounge", g: "A bordo" },
      { i: 18, t: "Cabine com varanda", g: "Cabines" },
      { i: 19, t: "Suíte", g: "Cabines" },
    ],
  },
  "Costa Diadema": {
    fonte: "https://www.costacruises.com/fleet/diadema.html",
    destaques: [
      { t: "Castelo e navio pirata", d: "O convés infantil tem um castelo e uma embarcação pirata para as brincadeiras." },
      { t: "Teatro e pub alemão", d: "Depois do espetáculo, uma opção é conhecer o pub de estilo alemão. Confirme o que está incluído no pacote de bebidas." },
      { t: "Solemio Spa", d: "A piscina de talassoterapia fica dentro do spa. Consulte o valor de acesso e das massagens." },
    ],
    fotos: [
      { i: 0, t: "Vista lateral", g: "Navio" },
      { i: 1, t: "O navio no mar", g: "Navio" },
      { i: 2, t: "Convés panorâmico", g: "A bordo" },
      { i: 3, t: "Bar ao ar livre", g: "Gastronomia" },
      { i: 4, t: "Piscina coberta", g: "Piscinas" },
      { i: 5, t: "Hidromassagem do spa", g: "A bordo" },
      { i: 6, t: "Área de descanso do spa", g: "A bordo" },
      { i: 7, t: "Lounge panorâmico", g: "A bordo" },
      { i: 8, t: "Bar e lounge", g: "Gastronomia" },
      { i: 9, t: "Bar de vinhos", g: "Gastronomia" },
      { i: 10, t: "Restaurante de especialidades", g: "Gastronomia" },
      { i: 11, t: "Restaurante Teppanyaki", g: "Gastronomia" },
      { i: 12, t: "Restaurante principal", g: "Gastronomia" },
      { i: 13, t: "Galeria de lojas", g: "A bordo" },
      { i: 14, t: "Teatro", g: "Diversão" },
      { i: 15, t: "Cassino", g: "Diversão" },
      { i: 16, t: "Espetáculo no teatro", g: "Diversão" },
      { i: 17, t: "Cabine com vista para o mar", g: "Cabines" },
      { i: 18, t: "Cabine com varanda", g: "Cabines" },
      { i: 19, t: "Grand Suíte", g: "Cabines" },
    ],
  },
};

function cruiseAtlas(companies, date = new Date()) {
  const year = Number(new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo', year: 'numeric'
  }).format(date));
  const ships = [...new Set(companies.flatMap(co => co.ships.map(s => s.name)).filter(name => Object.hasOwn(frota, name)))];
  const seen = new Set();
  // Só este recorte do catálogo foi revisado para 2026/2027.
  const routes = year !== 2026 ? [] : companies.flatMap(co => co.routes.filter(route => {
    if (route.ports[0] !== 'Santos' || !ships.includes(route.ship)) return false;
    const key = JSON.stringify([route.ship, route.nights, route.ports, route.note || '']);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).map(route => ({...route, co})));
  return {
    ships, routes, season: year + '/' + (year + 1),
    ofShip: name => routes.filter(r => r.ship === name),
    ofPort: name => routes.filter(r => r.ports.includes(name))
  };
}
