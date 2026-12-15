# Instruções de teste — U3 Passagens e Experiência

## Configuração

Usar Playwright e Chromium definidos em `playwright.config.mjs`, com a prévia estática de `tests/support/serve-static.mjs`. Usar o lockfile existente. Antes da implementação, conferir a disponibilidade do runner local.

## Execução da U3

Da raiz do checkout, após escrever os testes:

```bash
npx --no-install playwright test tests/u3-passagens-experiencia/
```

## Cobertura esperada

| Arquivo em `tests/u3-passagens-experiencia/` | Seis casos previstos |
| --- | --- |
| `home.spec.mjs` | Ordem e unicidade das seções, destinos novos do menu, acionamento por toque, operação e foco por teclado incluindo Escape, conteúdo de Passagens, conteúdo e ausência de ação comercial em “Em breve”. |
| `catalogo-roteiro.spec.mjs` | Cartão e nome no catálogo com JS, abertura pelo cartão, rota direta com JS desabilitado, retorno estático ao catálogo sem JS, três âncoras da home sem JS, identidade e metadados do detalhe com galeria preservada. |
| `contato.spec.mjs` | Cotação com destino e texto específicos, dois CTAs de proposta do detalhe, fallback geral com rótulo próprio, indisponível sem link, carregamento ausente, falha do compositor. |
| `qualidade.spec.mjs` | Layout sem rolagem horizontal em 360 px, 768 px e 1280 px, ausência de imagem nova redundante na primeira tela a 360 × 800, recursos carregados no percurso após rolagem, texto e link acessíveis com imagem bloqueada. |

Interceptar o destino `wa.me` antes da navegação. Conferir host, número oficial e texto editorial decodificado. Simular indisponibilidade e exceção por contexto isolado. Para imagens, abortar apenas a requisição do ativo escolhido e validar a leitura e o link do item. Na medição da home, desabilitar cache durante a captura e registrar janela, página, falhas e resultado. Os testes usam apenas dados editoriais do repositório. A estratégia padrão cobre seis cenários por grupo e as fronteiras de integração. O escopo classic exige regressão sem falhas, sem meta percentual adicional.

## Verificação manual

Em desktop e celular, verificar os destinos dos links internos mapeados, navegação por teclado com foco visível, toque nos itens e CTAs, leitura das duas seções, diferença entre as duas ofertas em São Sebastião e reset de menu e foco após fechar. Registrar a evidência junto do resumo da unidade.
