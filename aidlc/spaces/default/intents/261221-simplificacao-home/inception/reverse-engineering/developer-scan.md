## Developer Code Scan Results

Intent `simplificacao-home`, análise focada de profundidade Minimal. Commit de referência informado pelo snapshot: `63dea8145bae7e264a6b5727bd122177924a94b6`.

### Scan Coverage

- **Analyzed deeply**:
  - `index.html`
  - `styles.css`
  - `script.js`
- **Skimmed only**:
  - `tests/`, pelos nomes e descrições dos casos ligados à home, navegação e atendimento.
  - `package.json` e `playwright.config.mjs`, para identificar dependências e execução dos testes.
  - `milhas.css`, `catalog.js`, `contato-whatsapp.js`, `destinos.html`, `roteiros/` e `assets/`, identificados pelas referências dos arquivos analisados, sem ler seu conteúdo.
- **Left out**:
  - Instalação e registros do AI-DLC, fora da aplicação analisada.
  - Dependências instaladas, saídas de build e de testes, sem leitura.

### Packages Found

- `rud-viagens` — site estático em HTML, CSS e JavaScript nativos para apresentar ofertas e encaminhar visitantes para detalhes, catálogo ou atendimento.

### Build System

- **Type**: arquivos estáticos consumidos diretamente no navegador. A home referencia seus CSS e scripts por caminhos relativos, com parâmetros de versão em parte deles.
- **Config Files**: `package.json` identifica o pacote privado. `playwright.config.mjs` configura Chromium e o servidor estático local em `127.0.0.1:4173`.
- **Build Dependencies**: nenhuma etapa de empacotamento é indicada para a home. Os testes usam Node.js para o servidor e Playwright para execução no navegador.

### APIs Discovered

- No navegador, `window.RUD_CONTATO.compor({ assunto, mensagem, rotulo })` fornece estado, URL e rótulo a `whatsapp()` em `script.js:63–113`. Os links finais apontam para `https://wa.me/` e carregam mensagem codificada. O contato é navegação externa iniciada pelo visitante.
- `RUD_CATALOG.destinations` fornece a lista de aventuras a `readDestinations()`. O script valida os campos e caminhos, descarta entradas inválidas e duplicadas e monta os cartões com a API DOM (`script.js:115–219`).
- A home usa navegação HTML por caminho e fragmento (`index.html:12–27`). O trecho analisado não identifica API HTTP própria, armazenamento persistente nem formulário de envio.

### Frameworks & Libraries

- HTML5, CSS e JavaScript do navegador, sem biblioteca de produção identificada nos arquivos analisados.
- `@playwright/test` 1.66.0 como dependência de desenvolvimento.

### Test Coverage

- **Test Directories**: `tests/u1-home-consultoria/`, `tests/u2-cruzeiros/`, `tests/u3-passagens-experiencia/` e `tests/u4-aventuras-catalogo/` têm casos para ordem das ofertas, alvos únicos, navegação por toque e teclado, Escape e foco, rotas de exploração, atendimento e largura responsiva. A jornada de consultoria intercepta a navegação ao WhatsApp.
- **Test Frameworks**: Playwright/Chromium. A configuração retém o trace em falhas.
- **Coverage Config**: sem configuração de cobertura na configuração lida. Nenhuma suíte executada nesta análise. A amostra de nomes não comprova cobertura específica dos cortes editoriais nas quatro seções.

### Code Quality Indicators

- **Linting**: o manifesto lido tem apenas a dependência de testes e não declara scripts de lint.
- **CI/CD**: nenhum workflow rastreado foi listado em `.github/workflows/`. A configuração de publicação está fora da análise.
- **Documentation**: contratos HTML aparecem como atributos `data-*`, `id` e `aria-*`. Os blocos editoriais mais longos estão agrupados em linhas únicas no HTML.

### Inventário da home

| Bloco ou superfície | Oferta ou função | Saídas existentes |
| --- | --- | --- |
| Cabeçalho (`index.html:12–27`) | Atalho ao conteúdo, marca e navegação | `#conteudo`, `#inicio`, `#milhas`, `#cruzeiros`, `#passagens`, `#experiencia-litoral-norte`, `#experiencias` e `#contato` |
| Milhas (`30–47`) | Consultoria individual e aviso de treinamento futuro | `roteiros/consultoria-milhas.html`, `destinos.html` e WhatsApp temático de interesse no treinamento |
| Cruzeiros (`48–64`) | Comparação e orientação sobre navios, cabines, roteiros e tarifas | WhatsApp temático e `roteiros/cruzeiros.html` |
| Passagens (`65–71`) | Cotação de voos nacionais e internacionais | WhatsApp temático como única ação comercial do bloco |
| Experiência Litoral Norte (`72–83`) | Anúncio de São Sebastião, com status Em breve | Sem ação comercial própria |
| Aventuras e destinos (`84–98`) | Cartões gerados por script para Chapada Diamantina, Lençóis Maranhenses e Jalapão | Roteiro correspondente em cada cartão, catálogo em `destinos.html` e WhatsApp temático de planejamento |
| Diferenciais, Sobre, Serviços, Dúvidas (`99–103`) | Argumentos de planejamento e experiência, história e redes, lista de serviços e perguntas frequentes | Instagram em Sobre, contato genérico em Serviços, páginas de Cruzeiros e Consultoria em Dúvidas |
| Contato e rodapé (`104–112`) | Atendimento geral, identificação da agência e redes | WhatsApp geral em Contato e no rodapé. O script ainda injeta atalhos fixos para WhatsApp e Instagram |

### Technical Debt Signals

- **Conteúdo repetido**. Planejamento conforme perfil e orçamento aparece em Diferenciais, Serviços e em respostas de Dúvidas. Experiência nos mesmos destinos é usada em Diferenciais e Sobre e parcialmente demonstrada nos cartões. Serviços repete a oferta de passagens e a lista reaparece em Dúvidas. A orientação para falar pelo WhatsApp aparece em Diferenciais, Serviços, Dúvidas, Contato, rodapé e no atalho fixo (`index.html:99–112`, `script.js:8–61`). Em contraste, Sobre contém a apresentação de Rudnei e Gessica, Serviços lista seguro, hospedagem e aluguel de carros, e Dúvidas explicita inclusão, condições de planejamento e suporte. Essas informações têm valor próprio na análise dos cortes.
- **Duas convenções de contato**. `data-contato-assunto` usa o compositor e, para vários assuntos, alterna entre link e texto conforme disponibilidade. `data-whatsapp` monta URL direta no script, verificando na home apenas se o compositor existe. Serviços, rodapé e atalho injetado usam a segunda convenção. Tratar ambos os seletores ao conferir quantos convites estão realmente visíveis e em que ponto da jornada.
- **CSS e JS compartilhados**. `styles.css:1–16` reúne layout, regras responsivas e estilos de páginas internas. `script.js:204–231` atende home, catálogo e páginas em `/roteiros/`. Alterar comportamento ou seletores globais para simplificar a home pode afetar páginas internas. O menu usa `.menu-enhanced`, `.open`, ARIA, foco por fragmento e Escape (`script.js:234–262`), com fallback responsivo para navegação sem script (`styles.css:196–207`).
- **Dependência dos dados dos cartões**. `data-featured-experiences` começa vazio em HTML. Mesmo se o catálogo não fornecer entradas válidas, há um link direto para `destinos.html` após a grade. Preservar esse caminho de exploração e diferenciar a experiência anunciada da oferta de São Sebastião no catálogo.

## Handoff Summary

- **Intent-relevant finding**: as quatro seções prioritárias concentram repetições de planejamento, serviços e atendimento (`index.html:99–103`). Preservar a função específica de cada informação é mais preciso que manter cada bloco inteiro. O caminho para explorar ofertas começa nos links existentes em Milhas, Cruzeiros e Aventuras. Passagens tem cotação via WhatsApp e o anúncio do Litoral Norte fica sem ação comercial.
- **Risks / follow-up**: classificar também o contato de Serviços, rodapé e atalho fixo, incluindo o comportamento quando o compositor falha. Preservar os alvos do menu, os pontos de entrada para páginas internas e a diferença entre consulta temática e atendimento geral. A avaliação do tom da redação permanece adiada.
