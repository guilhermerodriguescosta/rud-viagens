## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply** — ./ (árvore de trabalho completa, incluindo mudanças locais)
  - Raiz com páginas, configuração, estilos, catálogo, comportamento compartilhado e contato
  - roteiros/ com 14 páginas, dois estilos e três scripts
  - proposta/ com a prévia de Milhas
  - tests/ com servidor e 19 arquivos de especificações em seis grupos
- **Skimmed only** — assets/ por acervo, créditos e referências, sem inspeção visual dos binários
- **Left out**
  - node_modules/
  - test-results/
  - .npm-cache/
  - .git/

### Packages Found
- rud-viagens, pacote privado de páginas estáticas HTML, CSS e JavaScript. A página inicial e destinos.html conduzem aos detalhes. O catálogo e as mensagens são compartilhados. A prévia de Milhas alterna painéis sem alterar a home.
- catalog.js reúne nove destinos e duas companhias. MSC tem quatro navios e 17 registros de roteiros. Costa tem o Diadema e quatro registros. São exemplos com saída de Santos, sem estoque ou preços em tempo real.

### Build System
- **Type** — entrega direta dos arquivos. Não há etapa de compilação definida.
- **Config Files** — package.json, package-lock.json, playwright.config.mjs, CNAME e .nojekyll.
- **Build Dependencies** — apenas testes dependem de @playwright/test → playwright → playwright-core.

### APIs Discovered
- A aplicação não expõe endpoints HTTP próprios de negócio. contato-whatsapp.js expõe window.RUD_CONTATO.compor e constrói links wa.me com texto. script.js também mantém links legados. Instagram é navegação externa.
- Catálogo e mapas de fotos são dados locais lidos no navegador. tests/support/serve-static.mjs atende apenas ao ambiente de teste.

### Frameworks & Libraries
- DOM nativo, dialog e URLSearchParams. A cadeia Playwright está fixada em 1.66.0.

### Test Coverage
- **Test Directories** — tests/u1-home-consultoria, u2-cruzeiros, u3-passagens-experiencia, u4-aventuras-catalogo, proposta-milhas e refinamento-destinos.
- **Test Frameworks** — Playwright em Chromium com servidor Node em 127.0.0.1 na porta 4173. Em Cruzeiros há verificações de navegação, teclado, galeria, dados incompletos e contato.
- **Coverage Config** — não identificada. Inspeção estática, sem executar testes.

### Code Quality Indicators
- **Linting** — sem configuração encontrada.
- **CI/CD** — sem fluxo identificado. CNAME aponta para rudviagens.com.
- **Documentation** — sem README na raiz. Há créditos em assets/galerias/CREDITOS.md e contratos descritos pelos testes.

### Technical Debt Signals
- O telefone aparece em script.js e contato-whatsapp.js. Um ajuste isolado pode deixar links divergentes.
- A associação de fotos depende do nome literal. A montagem exige a ordem dos scripts indicada em roteiros/cruzeiros.html, linhas 52–56.
- O servidor de teste limita os caminhos expostos. Uma nova prévia fora de roteiros/ precisa ter sua URL verificada.

## Handoff Summary
- **Intent-relevant finding** — roteiros/cruzeiros.js, linhas 21–29 e 50–90, agrupa percursos por noites, sequência de portos e observação, sem distinguir o navio. A lista resultante perde as associações necessárias para comparar embarcações. Usar os registros originais de catalog.js para preservar os vínculos.
- **Risks / follow-up** — preservar #msc, #costa, os retornos e o contato geral e por companhia. A prévia deve isolar os seletores de raiz e do diálogo. Diferenciar fotos de atividades e dados comprovados de cada navio. Nenhuma licença foi inferida dos nomes das pastas.
