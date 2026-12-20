## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**: ./ — leitura estática integral do projeto em profundidade padrão, com extração de referências, seletores, funções e cenários nos arquivos de código. Cobertura por área abaixo.
  - Raiz — páginas, estilos, catálogo, contato, navegação, configuração e dependências.
  - roteiros/ — nove destinos, consultoria, seguro e cruzeiros.
  - proposta/ — prévia de milhas.
  - tests/ — servidor e cinco conjuntos de testes.
- **Skimmed only**: assets/ — inventário, referências e créditos, sem inspeção visual das mídias.
- **Left out**:
  - node_modules/
  - .npm-cache/
  - test-results/

### Packages Found
- rud-viagens — pacote npm privado, site estático em HTML, CSS e JavaScript.

### Build System
Sem compilação declarada. package.json e package-lock.json controlam o ambiente de testes. playwright.config.mjs inicia o servidor Node local.

### APIs Discovered
Uma operação de contato em contato-whatsapp.js:13, dados de catálogo em catalog.js:1, links para WhatsApp e Instagram. O servidor local trata arquivos, sem API de negócio observada.

### Frameworks & Libraries
JavaScript nativo no navegador. Playwright Test 1.66.0 para Chromium.

### Test Coverage
tests/proposta-milhas e tests/u1 a u4 cobrem prévia, consultoria, cruzeiros, passagens e catálogo. Sem medição de cobertura declarada. Nenhum teste executado nesta análise.

### Code Quality Indicators
Sem linter, esteira de integração ou README visíveis no projeto. Créditos de imagens em assets/galerias/CREDITOS.md e cenários legíveis em tests/.

### Technical Debt Signals
script.js:169 repete identificadores de catalog.js e substitui o cabeçalho. A lógica de galeria das linhas 213 a 215 e o HTML do piloto se concentram em poucas linhas, dificultando revisão.

## Handoff Summary
- **Intent-relevant finding**: roteiros/lencois-maranhenses.html:1 traz capa, fatos, atividades, inclusões condicionais, exclusões e galeria. script.js:169–179 infere retorno e contato pelo endereço e pelo conteúdo da página.
- **Risks / follow-up**: nomes alternativos do piloto podem mudar o retorno para a home. Conferir o destino do botão, a mensagem, as fotos e a navegação nas duas larguras. Preservar a home e a lista que usam o mesmo script. Separar Cruzeiros dos nove roteiros terrestres ao revisar a abrangência da adaptação.
