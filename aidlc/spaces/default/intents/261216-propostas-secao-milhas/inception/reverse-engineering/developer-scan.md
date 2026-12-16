# Análise focada na seção de milhas

## Developer Code Scan Results

### Scan Coverage

- **Analyzed deeply**:
  - `index.html`
  - `styles.css`
  - `script.js`
  - `package.json`
- **Skimmed only**: Nenhum caminho adicional nesta rodada.
- **Left out**: Demais páginas, ativos, código de contato e catálogo referenciados, configuração e diretórios de teste, dependências instaladas e arquivos do AI-DLC.

### Packages Found

- `rud-viagens` — pacote privado npm — site estático em HTML, CSS e JavaScript.

### Build System

- **Type**: Publicação de arquivos estáticos.
- **Config Files**: `package.json` declara uma dependência de desenvolvimento e nenhum script npm.
- **Build Dependencies**: O HTML carrega CSS e JavaScript diretamente por URL. O manifesto declara `@playwright/test` para desenvolvimento.

### APIs Discovered

- `script.js:10–61` usa `window.RUD_CONTATO.compor({ assunto, mensagem, rotulo })` para resolver os elementos `data-contato-assunto`. O treinamento começa sem URL no HTML e a função escreve o rótulo e o destino quando disponíveis.
- `index.html:39` encaminha a consultoria para `roteiros/consultoria-milhas.html` por um link nativo.
- `script.js:181–209` alterna o menu responsivo e transfere o foco para a âncora escolhida em tela estreita.

### Frameworks & Libraries

- HTML, CSS e JavaScript do navegador para apresentação e comportamento.
- `@playwright/test` 1.66.0 para testes em desenvolvimento.

### Test Coverage

- **Test Directories**: Fora da análise focada. A home declara identificadores de teste nas ações da consultoria e do treinamento.
- **Test Frameworks**: Playwright declarado.
- **Coverage Config**: Não avaliada. Nenhum teste executado nesta inspeção.

### Code Quality Indicators

- **Linting**: Nenhum script de lint no manifesto.
- **CI/CD**: Fora da análise focada.
- **Documentation**: A seção tem título associado por `aria-labelledby`, legenda e crédito da foto, com marcação estática dos serviços.

### Technical Debt Signals

- A grade da home reserva uma coluna para a figura (`styles.css:97–101`). Remover só a imagem do mesmo layout deixaria essa área sem uso em tela ampla.
- `script.js:4–9` ativa alterações globais em páginas sem o marcador `data-u1-contact-page`. A combinação de estilos e scripts da página de propostas merece isolamento para evitar comportamento extra.

## Handoff Summary

- **Intent-relevant finding**: A seção fica no início da home em `index.html:29–55`, com âncoras `#inicio` e `#milhas`, título, consultoria, treinamento “Em breve” e figura da Chapada Diamantina. A foto de carregamento antecipado está no HTML e tem regras de proporção próprias em `styles.css:133–152`.
- **Risks / follow-up**: Na rota aninhada da comparação, confirmar URLs relativas, a separação entre variantes e a distinção entre a consultoria disponível e o treinamento anunciado. A marcação da home e suas âncoras são referências para a aplicação posterior da versão escolhida.
