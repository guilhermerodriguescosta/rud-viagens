# Resumo da U4 Aventuras e Catálogo

## Entrega

- `index.html` e `styles.css` completam o menu e a seção de aventuras com três destaques, atalho ao catálogo e créditos.
- `destinos.html` e `script.js` usam os mesmos dados validados da home e do catálogo. Preservam a ordem editorial, descartam entradas inválidas ou duplicadas e mostram aviso e contato geral quando a lista está indisponível.
- Oito páginas de aventura em `roteiros/` usam o compositor C6 com mensagem específica. Os CTAs mostram texto de indisponibilidade quando o compositor falha.
- A unidade preserva a oferta sob medida de São Sebastião e o anúncio separado na home. O manifesto discrimina os arquivos alterados.

## Verificação

- Linha de base anterior às alterações: 64 testes Playwright aprovados.
- `npx --no-install playwright test tests/u4-aventuras-catalogo/`: 26 aprovados.
- `npx --no-install playwright test --workers=3 --reporter=dot`: 90 aprovados, incluindo as suítes U1, U2 e U3. Uma rodada anterior com seis workers apresentou uma falha intermitente na entrada direta em `#costa`, que passou nas demais rodadas.
- A prévia Chromium foi percorrida em 360, 768 e 1280 CSS px, incluindo toque, teclado, foco, âncoras, rotas, estados de catálogo, capas e créditos. As ações de WhatsApp foram interceptadas para inspecionar destinatário e conteúdo.
- No topo da home em Chromium, a 360 × 800 CSS px com cache desabilitado, ambas as versões fizeram seis requisições de imagem antes da rolagem. Só o escudo estava visível na primeira tela. A lista de requisições trocou a capa de São Sebastião pela dos Lençóis Maranhenses. A capa do Jalapão carregou após a rolagem e as três capas ficaram disponíveis. Nenhuma requisição local falhou nas duas capturas.

## Ajuste de regressão

A asserção do teste U3 que seguia o catálogo passou a usar o novo rótulo “Conhecer mais destinos” especificado para a U4. O teste mantém a verificação do percurso até São Sebastião.
