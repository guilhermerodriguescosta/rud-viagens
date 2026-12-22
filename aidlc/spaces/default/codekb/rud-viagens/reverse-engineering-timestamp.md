# Reverse Engineering Timestamp

## Run Record

- Date: 2026-12-22
- Commit: 63dea8145bae7e264a6b5727bd122177924a94b6

O conteúdo fora do recorte foi preservado como referência da análise anterior de Cruzeiros, de 2026-12-20.

## Scope of Analysis

```yaml
scope_version: 1
kind: partial
intent: simplificacao-home
fingerprint: 3ccf7b07d55dac9cb1719924e726356cad69812d
analyzed:
  paths:
    - index.html
    - styles.css
    - script.js
  components:
    - Página inicial
    - Estilos compartilhados
    - Comportamento compartilhado da home
shallow:
  paths:
    - ./
    - assets/
    - tests/
    - package.json
    - playwright.config.mjs
    - milhas.css
    - catalog.js
    - contato-whatsapp.js
    - destinos.html
    - roteiros/
```
