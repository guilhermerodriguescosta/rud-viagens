# Verificação do Atlas de Cruzeiros

## Configuração
Usar as dependências já fixadas em package-lock.json, Playwright e Chromium local conforme playwright.config.mjs. O servidor de testes usa 127.0.0.1 na porta 4173 livre. Executar na raiz. Antes do primeiro teste, verificar a descoberta.

```bash
npx --no-install playwright test tests/u2-cruzeiros/ --list
```

## Testes após cada implementação
Depois da lógica de catálogo e do arquivo de testes de dados, executar a regressão isolada.

```bash
npx --no-install playwright test tests/u2-cruzeiros/atlas-dados.spec.mjs
```

Após integrar a interface, verificar todos os testes da página, inclusive navegação a partir da home, atalhos e contatos.

```bash
npx --no-install playwright test tests/u2-cruzeiros/
```

## Cobertura e dados
Prever 5 a 8 testes por componente de dados e interface, mais regressão específica e integração. Cobrir FR1 a FR6 e NFR1 a NFR4. Todos devem passar. Não alterar limiares. Usar o catálogo real como base. Duplicar registros, simular texto especial, falta de foto e frota vazia apenas em memória. Fixar o relógio em instantes antes e depois da meia-noite de Santos na virada de 2026. Conferir os dois navios de Búzios e os dois roteiros do Virtuosa pelos nomes, sem depender da posição. Verificar cinco galerias de vinte fotos e dez escalas com seis fotos. Inspecionar a URL e a mensagem do WhatsApp sem enviar nada.

## Conferência manual
Em 360, 768 e 1440 px verificar navios antes dos destinos, navegação nos dois sentidos, foco, retorno, contraste, zoom, imagens, Escape e setas. Verificar que a página oficial não expõe o seletor e que o endereço direto da prévia abre oito alternativas. Na publicação, conferir a versão servida no domínio, as âncoras e a ausência de links quebrados.
