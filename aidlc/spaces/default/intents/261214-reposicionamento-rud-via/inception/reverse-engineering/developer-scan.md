## Developer Code Scan Results

### Scan Coverage

- **Analyzed deeply**: `./` para estrutura e código da aplicação estática, incluindo HTML de raiz, `roteiros/`, CSS e JavaScript. Os caminhos, usos e fontes declaradas do acervo foram mapeados com base no código.
- **Skimmed only**: `assets/` quanto ao conteúdo visual, sem inspeção individual de cada binário.
- **Left out**: metadados do Git, arquivos ignorados e a instalação e os registros do AI-DLC.

### Packages Found

- Rud Viagens — aplicação estática — HTML, CSS e JavaScript — divulgação de roteiros, serviços e atendimento.

### Build System

- **Type**: publicação estática, sem compilação identificada.
- **Config Files**: `CNAME` e `.nojekyll`.
- **Build Dependencies**: sem relações de compilação. A ordem dos scripts no HTML governa dados, renderizadores e CTAs.

### APIs Discovered

- Nenhuma API própria. Links externos de contato por WhatsApp e Instagram e de atribuição para fontes e licenças.
- Interfaces de dados locais `RUD_CATALOG`, `RUD_CRUISE_PHOTOS` e `RUD_CRUISE_PHOTO_DETAILS`.

### Frameworks & Libraries

- HTML, CSS e JavaScript nativos, sem manifesto de dependências ou framework versionado.

### Test Coverage

- Diretórios de testes, ferramentas e configuração de cobertura ausentes entre os arquivos de aplicação identificados. Não houve execução.

### Code Quality Indicators

- Sem lint ou CI definidos no código da aplicação identificado. Documentos de fontes em `assets/`. Sem README raiz.

### Technical Debt Signals

- Cabeçalhos secundários reescritos em execução (`script.js:13`).
- Cartões da home dependem das primeiras seis entradas do catálogo (`script.js:10`).
- CTAs de WhatsApp e âncoras das companhias de cruzeiro dependem de JavaScript (`script.js:8`, `roteiros/cruzeiros.js:33`).

## Handoff Summary

- **Intent-relevant finding**: `destinos.html` lista dez cartões de `catalog.js:2–11`. A home tem menu de âncoras, links para o catálogo, Cruzeiros e `roteiros/consultoria-milhas.html`, e usa foto institucional da equipe. As coleções locais cobrem Cruzeiros, Lençóis Maranhenses, Jalapão, Chapada Diamantina e São Sebastião.
- **Risks / follow-up**: manter o retorno da consultoria a `index.html#milhas`, o retorno do catálogo a `index.html#experiencias` e os fragmentos `#msc` e `#costa`, ou atualizar as referências que forem substituídas. Verificar a atribuição das fotos escolhidas e os recortes na proposta visual. A inspeção não valida links remotos nem o layout renderizado.
