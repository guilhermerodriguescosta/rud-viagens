## Execução local

Usar Playwright e Chromium existentes com playwright.config.mjs e porta 4173 livre. Conferir disponibilidade com `npx --no-install playwright --version`. Após implementar, escrever os casos e executar da raiz:

`npx --no-install playwright test tests/refinamento-destinos/destinos.spec.mjs`

## Cobertura

Seis casos por grupo. Parametrizar os cenários aplicáveis nas nove URLs e nas cinco prévias a 360 e 1440 px. Usar inventário anterior como referência independente.

1. Contato — testar isoladamente seleção do número, fallback geral, número inválido e codificação com acentos. Integrar clique direto HTTPS e retorno sem envio ou armazenamento. Interceptar saída externa e trocar configuração apenas em memória.
2. Fotos — conferir inventário e descrições, prioridade da capa, dimensões e carregamento tardio, abertura e fechamento por teclado, falha individual e falha total. Bloquear imagens por rota e verificar espaço reservado, texto, navegação e contato.
3. Navegação — testar entrada direta e recarga, conteúdo por destino, retorno ao catálogo, acessibilidade e botão fixo sem sobreposição, desempenho e regressão visual e funcional das três áreas preservadas. Reproduzir especificamente a troca de destino e detectar fotos ou mensagem herdadas do piloto.

Revisar manualmente foco, menu, âncoras, fotos, contato, contraste de texto comum ≥ 4,5:1 e ausência de rolagem lateral. Bloquear rede externa e conferir leitura local. Medir LCP com PerformanceObserver em três cargas sem cache por página e largura, mediana ≤ 2,5 s. Registrar erros e recursos ausentes por cenário, isolando falhas provocadas. Exigir zero erros não tratados ou recursos locais ausentes em uso normal, todos os casos aprovados e suíte existente verde na validação geral.
