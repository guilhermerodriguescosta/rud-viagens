# Instruções de teste da U4 Aventuras e Catálogo

## Configuração

Reutilizar Chromium e o servidor estático definidos em `playwright.config.mjs`. Confirmar a execução do runner local antes de implementar.

## Execução

Na raiz do checkout:

```bash
npx --no-install playwright test tests/u4-aventuras-catalogo/
```

## Cobertura esperada

| Grupo | Cenários |
| --- | --- |
| Home e navegação | Ordem de seções, sete itens e seus destinos, toque, teclado com Escape e foco, rotas diretas e retornos, identificação dos dois produtos de São Sebastião. |
| Catálogo | Destaques por nome e ordem, catálogo completo e links, retirada de destaque, lista vazia, fonte ausente ou ilegível, entradas inválidas ou duplicadas, texto editorial literal. |
| Atendimento | CTAs de aventura, consultoria e treinamento, companhias de cruzeiro, passagens, São Sebastião, contato geral e tratamento de compositor ausente, com erro ou indisponível. |
| Qualidade | Larguras de 360, 768 e 1280 CSS px, créditos e textos alternativos, imagem indisponível, recursos após rolagem, rede antes da rolagem e títulos e descrições das páginas alteradas. |

Interceptar a navegação externa para verificar host, destinatário, rótulo e mensagem decodificada. Em Chromium a 360 × 800 CSS px e sem cache, comparar a captura da home antes e depois da alteração e registrar as requisições antes da rolagem. Percorrer as páginas em prévia desktop e móvel e executar a regressão com `npx --no-install playwright test`.
