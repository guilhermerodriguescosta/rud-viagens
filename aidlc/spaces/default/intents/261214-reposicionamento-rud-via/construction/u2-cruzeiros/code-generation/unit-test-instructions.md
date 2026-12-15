# Instruções de teste — U2 Cruzeiros

## Test framework setup and configuration

Reusar Playwright e Chromium com `playwright.config.mjs` e `tests/support/serve-static.mjs`. O runner inicia a prévia local do checkout. Em um checkout novo, preparar as dependências pelo lockfile e instalar o Chromium correspondente antes de rodar. Usar perfis de celular com toque, tablet e desktop, conforme o cenário. A metodologia é implementar os fluxos e depois escrever e executar seus testes.

## Unit test command

Executar da raiz do checkout depois de adicionar os testes da U2.

```sh
npx --no-install playwright test tests/u2-cruzeiros/
```

## Expected coverage targets

| Arquivo | Cenários previstos |
| --- | --- |
| `home-cruzeiros.spec.mjs` | Seis. Ordem e destino do menu, destaque e conteúdo, navegação por toque, estado do menu e Escape, mídia do destaque, metadados e largura em três perfis. |
| `pagina-cruzeiros.spec.mjs` | Seis. Título e descrição, âncoras e retornos, conteúdo MSC e Costa, galeria por teclado com foco restaurado, galeria por toque com créditos e imagem indisponível, catálogo ausente ou parcial. |
| `contato-cruzeiros.spec.mjs` | Seis. Endereço HTTPS, número oficial, mensagem e rótulo na home, MSC e Costa. Contato geral com rótulo próprio. Número ou texto geral inválido e compositor bloqueado com ação inerte. Ação resolvida na inserção e na nova renderização. |
| `jornada-cruzeiros.spec.mjs` | Dois. Percurso nominal pelas rotas e ativos locais até o WhatsApp interceptado. Falha externa simulada com zero tentativas espontâneas e uma por clique, preservando a navegação local. |

O escopo Classic exige que a suíte existente permaneça verde. A verificação móvel final da home integrada ocorre na U4.

## Mocking and test data

Usar catálogo, rotas e imagens locais. Simular falha com rotas interceptadas, estado controlado do catálogo ou configuração do compositor, exercitando os pontos que o usuário realmente aciona. Para a home e a página, interceptar a abertura do WhatsApp antes de clicar, comparar protocolo, host, destinatário com a configuração compartilhada e mensagem decodificada, e conferir os rótulos dos três CTAs. Testar os estados geral e indisponível também na home. Nas falhas de catálogo, conferir as duas âncoras e os retornos. Observar os cartões quando entram no documento e quando são renderizados novamente. Em execução nominal, registrar também falhas em recursos locais necessários, incluindo os que carregam ao abrir a galeria.

## Revisão manual

Abrir a home e a página interna em desktop e celular. Conferir menu, escudo, largura, foco, toque, links, âncoras, imagens, créditos, texto comercial e os caminhos de contato na prévia.
